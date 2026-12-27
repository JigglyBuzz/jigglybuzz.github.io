// BacBuzz : les règles du Petit bac (pures, testées dans bac.test.ts). Aucun affichage ici.
import { normalize } from '../bank';
import type { Scores } from './logic';

export type StyleBac = 'classique' | 'pop' | 'soiree' | 'melange';
/** `nom` = une personne ou un personnage : l'initiale du prénom ou du nom compte */
export interface CatBac { t: string; nom?: boolean }

const c = (l: string): CatBac[] => l.split('|').map((x) => { const nom = x.startsWith('*'); return { t: nom ? x.slice(1) : x, ...(nom ? { nom } : {}) }; });
/** Les catégories. En ajouter une = l'écrire ici, séparée par « | » (« * » devant : prénom ou nom acceptés). */
export const CATEGORIES_BAC: Record<Exclude<StyleBac, 'melange'>, CatBac[]> = {
  classique: c('Prénom|Pays|Ville|Animal|Métier|Fruit ou légume|Objet de la maison|*Célébrité|Marque|Sport|Plat ou dessert|Boisson|Vêtement ou accessoire|Partie du corps|Fleur, arbre ou plante|Instrument de musique|Moyen de transport|Monument ou lieu célèbre|Outil|Ingrédient de cuisine|Chose qu\'on trouve à l\'école|Mot en anglais|Loisir|Chose qui se mange en vacances'),
  pop: c('Film|Série|Chanson|*Chanteur, chanteuse ou groupe|Jeu vidéo|*Acteur ou actrice|*Personnage de film ou de série|Dessin animé ou animé|Émission de télé|*Méchant de fiction|Livre ou BD|*Personne connue sur Internet|Application ou site|*Sportif ou sportive|Jeu de société|*Personnage historique|Marque de vêtements|Magasin'),
  soiree: c('Excuse pour arriver en retard|Mauvaise idée de cadeau|Raison de quitter quelqu\'un|Chose à ne jamais dire à un premier rendez-vous|Surnom ridicule pour son amoureux|Chose qui sent mauvais|Chose qu\'on fait en cachette|Talent inutile|Mauvais ingrédient sur une pizza|Chose à emporter sur une île déserte|Nom de cocktail inventé|Peur bizarre|Chose qu\'on trouve au fond d\'un sac|Mauvais prénom pour un chien|Raison d\'appeler la police|Insulte du temps de nos grands-parents|Chose à éviter de faire à un mariage|Bruit agaçant|Chose qu\'on regrette le lendemain|Titre de film raté|Mot qui fait sérieux|Chose plus grande qu\'un éléphant'),
};
export const NOMS_STYLE: Record<StyleBac, string> = { classique: 'Classique', pop: 'Pop culture', soiree: 'Soirée', melange: 'Mélange' };

/** Lettres pour lesquelles on trouve presque toujours quelque chose, puis les autres */
export const LETTRES = 'ABCDEFGHILMNOPRSTV';
export const LETTRES_DURES = 'JKQUWXYZ';

export const melanger = <T>(l: readonly T[], alea = Math.random): T[] => {
  const x = [...l];
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(alea() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
};
/** Une lettre qui n'est pas encore sortie dans la partie (toutes sorties : on recommence) */
export function tirerLettre(sorties: readonly string[], dures: boolean, alea = Math.random): string {
  const toutes = [...LETTRES, ...(dures ? LETTRES_DURES : '')], l = toutes.filter((x) => !sorties.includes(x));
  return melanger(l.length ? l : toutes, alea)[0];
}

/** Les catégories écrites par les joueurs : une par virgule ou par ligne, 40 lettres au plus, sans doublon */
export function lirePerso(texte: string): string[] {
  const vus = new Set<string>();
  return texte.split(/[,;\n]/).map((x) => x.replace(/\s+/g, ' ').trim().slice(0, 40)).filter((x) => { const k = normalize(x); if (!k || vus.has(k)) return false; vus.add(k); return true; });
}
/**
 * Les catégories d'une manche : d'abord celles des joueurs, puis celles du style, en évitant celles déjà vues (`vues`, les plus anciennes reviennent en premier).
 * « Mélange » garde toujours un tiers de classiques : il faut des colonnes faciles.
 */
export function tirerCategories(style: StyleBac, nombre: number, perso: readonly string[], vues: readonly string[], alea = Math.random): CatBac[] {
  const miennes = melanger(perso, alea).slice(0, nombre).map((t): CatBac => ({ t, nom: true }));
  const prises = new Set(miennes.map((x) => normalize(x.t)));
  const prendre = (pool: readonly CatBac[], n: number) => {
    const l = melanger(pool.filter((x) => !prises.has(normalize(x.t))), alea).sort((a, b) => vues.lastIndexOf(a.t) - vues.lastIndexOf(b.t)).slice(0, Math.max(0, n));
    l.forEach((x) => prises.add(normalize(x.t)));
    return l;
  };
  const reste = nombre - miennes.length;
  if (style !== 'melange') return [...miennes, ...prendre(CATEGORIES_BAC[style], reste)];
  const cl = prendre(CATEGORIES_BAC.classique, Math.ceil(reste / 3)), pop = prendre(CATEGORIES_BAC.pop, Math.ceil((reste - cl.length) / 2));
  return [...miennes, ...cl, ...pop, ...prendre(CATEGORIES_BAC.soiree, reste - cl.length - pop.length)];
}

const PETITS = /^(le|la|les|l|un|une|des|du|de|d|au|aux|mon|ma|mes|ton|ta|tes|son|sa|ses|the|a|an)\s+/;
// `normalize` de la banque enlève déjà un article : ici il faut garder le texte entier pour regarder ses deux débuts possibles
const plat = (s: string) => normalize(`x ${s}`).slice(2);
const sansPetits = (s: string) => { let x = s; while (PETITS.test(x)) x = x.replace(PETITS, ''); return x; };

/** « Le Lion » va pour L (Lion, ou Le) ; « Céline Dion » va pour C et D quand la catégorie est une personne */
export function bonneLettre(texte: string, lettre: string, nom = false): boolean {
  const p = plat(texte), l = lettre.toLowerCase();
  if (p.replace(/ /g, '').length < 2) return false;
  return p[0] === l || sansPetits(p)[0] === l || (nom && p.split(' ').some((m) => m[0] === l));
}

/** Deux réponses de même clé sont la même : accents, articles, pluriel et lettres doublées ne comptent pas */
export const cleBac = (texte: string) => sansPetits(plat(texte)).split(' ').map((m) => m.replace(/(.)\1+/g, '$1').replace(/(?<=..)[sx]$/, '')).join(' ');

export type Grille = Record<string, string[]>;
export interface GroupeBac { cle: string; t: string; pids: string[]; lettre: boolean }
/** Les réponses d'une catégorie, les identiques ensemble. L'ordre ne dépend pas de qui a répondu : bonnes lettres d'abord, puis alphabétique. */
export function grouper(g: Grille, cat: number, lettre: string, nom = false): GroupeBac[] {
  const m = new Map<string, GroupeBac>();
  for (const [pid, l] of Object.entries(g)) {
    const t = (l[cat] ?? '').trim(), cle = cleBac(t);
    if (!cle) continue;
    const x = m.get(cle);
    if (x) x.pids.push(pid); else m.set(cle, { cle, t, pids: [pid], lettre: bonneLettre(t, lettre, nom) });
  }
  return [...m.values()].sort((a, b) => Number(b.lettre) - Number(a.lettre) || a.cle.localeCompare(b.cle));
}

/** Refusée : décision du grand écran, sinon mauvaise lettre, sinon plus de la moitié des autres joueurs la contestent */
export function refusee(x: GroupeBac, contre: readonly string[], votants: readonly string[], force?: boolean): boolean {
  if (force !== undefined) return !force;
  if (!x.lettre) return true;
  const autres = votants.filter((p) => !x.pids.includes(p));
  return contre.filter((p) => autres.includes(p)).length * 2 > autres.length;
}

/** 3 points si personne d'autre n'a de bonne réponse, 2 si elle est unique, 1 si quelqu'un a la même */
export function pointsBac(acceptes: readonly { pids: string[] }[]): Scores {
  const s: Scores = {};
  for (const x of acceptes) for (const p of x.pids) s[p] = x.pids.length > 1 ? 1 : acceptes.length === 1 ? 3 : 2;
  return s;
}

export const TAILLE_BAC = 40;
/** Les réponses d'un téléphone (liste en JSON), remises à la bonne forme ; null = illisible */
export function lireGrille(v: string, nombre: number): string[] | null {
  try {
    const l: unknown = JSON.parse(v);
    if (!Array.isArray(l)) return null;
    return Array.from({ length: nombre }, (_, i) => (typeof l[i] === 'string' ? (l[i] as string).replace(/\s+/g, ' ').trim().slice(0, TAILLE_BAC) : ''));
  } catch { return null; }
}
