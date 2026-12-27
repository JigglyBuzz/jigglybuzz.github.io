import { describe, expect, it } from 'vitest';
import { bonneLettre, CATEGORIES_BAC, cleBac, grouper, LETTRES, LETTRES_DURES, lireGrille, lirePerso, pointsBac, refusee, tirerCategories, tirerLettre } from './bacRegles';

describe('BacBuzz', () => {
  it('lettres : jamais deux fois la même, les difficiles seulement si on les veut', () => {
    const s: string[] = [];
    for (let i = 0; i < LETTRES.length; i++) s.push(tirerLettre(s, false));
    expect(new Set(s).size).toBe(LETTRES.length);
    expect(s.some((x) => LETTRES_DURES.includes(x))).toBe(false);
    expect(tirerLettre(s, false)).toMatch(/[A-Z]/);
    expect(LETTRES_DURES).toContain(tirerLettre(s, true));
    expect([...LETTRES, ...LETTRES_DURES].sort().join('')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  });

  it('première lettre : accents, articles, personnes', () => {
    expect(bonneLettre('Éléphant', 'E')).toBe(true);
    expect(bonneLettre('Le lion', 'L')).toBe(true);
    expect(bonneLettre('La Reine des neiges', 'R')).toBe(true);
    expect(bonneLettre('La Reine des neiges', 'L')).toBe(true);
    expect(bonneLettre("L'Étrange Noël de monsieur Jack", 'E')).toBe(true);
    expect(bonneLettre('Mon réveil', 'R')).toBe(true);
    expect(bonneLettre('œuf', 'O')).toBe(true);
    expect(bonneLettre('Chat', 'T')).toBe(false);
    expect(bonneLettre('Céline Dion', 'D')).toBe(false);
    expect(bonneLettre('Céline Dion', 'D', true)).toBe(true);
    expect(bonneLettre('m', 'M')).toBe(false);
    expect(bonneLettre('', 'M')).toBe(false);
    expect(bonneLettre('Le', 'L')).toBe(true);
  });

  it('réponses identiques regroupées, mais pas Paul et Paule', () => {
    expect(cleBac('Les Girafes')).toBe(cleBac('giraffe'));
    expect(cleBac('un âne')).toBe(cleBac('Ane'));
    expect(cleBac('Paul')).not.toBe(cleBac('Paule'));
    expect(cleBac('Os')).toBe('os');
    const g = grouper({ a: ['Lion'], b: ['le LION'], c: ['Loup'], d: [''], e: ['Chat'], f: [] }, 0, 'L');
    expect(g.map((x) => [x.t, x.pids.length, x.lettre])).toEqual([['Lion', 2, true], ['Loup', 1, true], ['Chat', 1, false]]);
  });

  it('refus : majorité stricte des autres, et le grand écran a le dernier mot', () => {
    const x = { cle: 'lune', t: 'Lune', pids: ['a'], lettre: true }, tous = ['a', 'b', 'c', 'd', 'e'];
    expect(refusee(x, ['b', 'c'], tous)).toBe(false);
    expect(refusee(x, ['b', 'c', 'd'], tous)).toBe(true);
    expect(refusee(x, ['a', 'b', 'c'], tous)).toBe(false); // on ne vote pas sur sa propre réponse
    expect(refusee(x, ['b', 'c', 'd'], tous, true)).toBe(false);
    expect(refusee(x, [], tous, false)).toBe(true);
    expect(refusee({ ...x, lettre: false }, [], tous)).toBe(true);
    expect(refusee({ ...x, lettre: false }, [], tous, true)).toBe(false);
    expect(refusee({ ...x, pids: tous }, [], tous)).toBe(false);
  });

  it('points : 3 seul à trouver, 2 unique, 1 partagée', () => {
    expect(pointsBac([{ pids: ['a'] }])).toEqual({ a: 3 });
    expect(pointsBac([{ pids: ['a', 'b'] }, { pids: ['c'] }])).toEqual({ a: 1, b: 1, c: 2 });
    expect(pointsBac([{ pids: ['a', 'b'] }])).toEqual({ a: 1, b: 1 });
    expect(pointsBac([])).toEqual({});
  });

  it('catégories : le bon nombre, sans doublon, celles des joueurs d’abord, les déjà vues en dernier', () => {
    for (const style of ['classique', 'pop', 'soiree', 'melange'] as const) for (const n of [5, 6, 8]) {
      const l = tirerCategories(style, n, [], []);
      expect(l).toHaveLength(n);
      expect(new Set(l.map((x) => x.t)).size).toBe(n);
    }
    const m = tirerCategories('melange', 6, [], []).map((x) => x.t);
    expect(CATEGORIES_BAC.classique.filter((x) => m.includes(x.t)).length).toBe(2);
    const p = tirerCategories('classique', 5, ['Prof du collège', 'pays'], []).map((x) => x.t);
    expect(p.slice(0, 2).sort()).toEqual(['Prof du collège', 'pays']);
    expect(p).not.toContain('Pays');
    const vues = CATEGORIES_BAC.classique.slice(0, 18).map((x) => x.t);
    expect(tirerCategories('classique', 6, [], vues).some((x) => vues.includes(x.t))).toBe(false);
    const toutes = Object.values(CATEGORIES_BAC).flat().map((x) => x.t);
    expect(new Set(toutes).size).toBe(toutes.length);
    expect(Math.max(...toutes.map((x) => x.length))).toBeLessThan(50);
  });

  it('textes venus des téléphones', () => {
    expect(lirePerso('Prof ,  Prof;  Copain de la fac\n\n')).toEqual(['Prof', 'Copain de la fac']);
    expect(lireGrille('["  Lion  roi ",3]', 3)).toEqual(['Lion roi', '', '']);
    expect(lireGrille('{"a":1}', 2)).toBeNull();
    expect(lireGrille('zut', 2)).toBeNull();
    expect(lireGrille(JSON.stringify(['a'.repeat(200)]), 1)![0]).toHaveLength(40);
  });
});
