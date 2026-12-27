// BacBuzz : le petit bac. Une lettre, des catégories, chacun remplit sa feuille sur son téléphone, puis on corrige ensemble.
import { useEffect, useState } from 'react';
import { garderVus, lireVus } from '../apero/store';
import { ids, useQuestion, useTel } from '../apero/tel';
import { sfx } from '../audio';
import { useLatest, useNow } from '../components/common';
import { room } from '../room';
import { grouper, LETTRES, lireGrille, lirePerso, NOMS_STYLE, pointsBac, refusee, tirerCategories, tirerLettre, type CatBac, type Grille, type StyleBac } from './bacRegles';
import { Chrono, finChacun, Manche, nomDe, Rangs, Reaction, Segments, Suite, useEtat, useQuand, type JeuDef, type PartieProps } from './commun';
import { ajouter, type Scores } from './logic';

interface O { manches: number; nombre: number; temps: number; style: StyleBac; stop: boolean; dures: boolean; perso: string }
interface S {
  m: number; lettres: string[]; cats: CatBac[];
  /** tirage de la lettre, feuilles à remplir, correction d'une catégorie, points de la manche */
  phase: 't' | 'q' | 'v' | 'r';
  fin: number; stop?: string; ramasse?: boolean;
  /** ce que les téléphones ont envoyé en cours de route, puis les feuilles définitives */
  brouillon: Grille; grille: Grille;
  cat: number; contre: Record<string, string[]>; force: Record<string, boolean>;
  gains: Scores; scores: Scores;
}
/** secondes laissées aux autres quand quelqu'un a fini */
const STOP_S = 10;
const TIRAGE_MS = 3800;

function Partie({ n, joueurs, o, fin }: PartieProps<O>) {
  const manche = (lettres: string[]): Pick<S, 'lettres' | 'cats' | 'phase' | 'fin' | 'stop' | 'ramasse' | 'brouillon' | 'grille' | 'cat' | 'contre' | 'force' | 'gains'> => {
    const vus = lireVus('bac'), cats = tirerCategories(o.style, o.nombre, lirePerso(o.perso), [...vus]);
    for (const c of cats) { vus.delete(c.t); vus.add(c.t); }
    garderVus('bac', vus);
    return { lettres: [...lettres, tirerLettre(lettres, o.dures)], cats, phase: 't', fin: 0, stop: undefined, ramasse: undefined, brouillon: {}, grille: {}, cat: 0, contre: {}, force: {}, gains: {} };
  };
  const [s, maj] = useEtat<S>(n, () => ({ m: 0, scores: {}, ...manche([]) }));
  const tel = useTel(joueurs), J = ids(joueurs), presents = J.filter(tel.on);
  const lettre = s.lettres[s.m], derniere = s.m >= o.manches - 1, cat = s.cats[s.cat];

  const groupes = s.phase === 'v' ? grouper(s.grille, s.cat, lettre, cat.nom) : [];
  const contre = (cle: string) => Object.keys(s.contre).filter((p) => s.contre[p].includes(cle));
  const votes = groupes.map((x) => ({ ...x, non: refusee(x, contre(x.cle), presents, s.force[x.cle]), contre: contre(x.cle).filter((p) => !x.pids.includes(p)) }));
  const points = pointsBac(votes.filter((x) => !x.non));

  // ---------- d'une étape à l'autre ----------
  const partir = useLatest(() => maj((e) => (e.phase === 't' ? { ...e, phase: 'q', fin: Date.now() + o.temps * 1000 } : e)));
  useEffect(() => {
    if (s.phase !== 't') return;
    sfx.drum();
    const t = window.setTimeout(() => { sfx.thud(); partir.current(); }, TIRAGE_MS);
    return () => clearTimeout(t);
  }, [s.phase, s.m, partir]);
  const ramasser = () => maj((e) => (e.phase === 'q' && !e.ramasse ? { ...e, ramasse: true } : e));
  const corriger = () => maj((e) => {
    if (e.phase !== 'q') return e;
    const recues = Object.fromEntries(q.reps.flatMap((r) => { const l = lireGrille(r.v, e.cats.length); return l ? [[r.pid, l]] : []; }));
    return { ...e, phase: 'v', cat: 0, contre: {}, force: {}, grille: { ...e.brouillon, ...recues } };
  });
  const categorieSuivante = () => maj((e) => {
    if (e.phase !== 'v' || e.cat !== s.cat) return e;
    const gains = ajouter(e.gains, points);
    if (e.cat < e.cats.length - 1) return { ...e, gains, cat: e.cat + 1, contre: {}, force: {} };
    if (Object.values(gains).some(Boolean)) sfx.good(); else sfx.bad();
    return { ...e, phase: 'r', gains, scores: ajouter(e.scores, gains) };
  });
  const suite = () => {
    if (s.phase !== 'r') return;
    if (derniere) { fin(finChacun(joueurs, s.scores)); return; }
    maj((e) => (e.phase === 'r' ? { ...e, m: e.m + 1, ...manche(e.lettres) } : e));
  };

  // ---------- les téléphones ----------
  const meilleur = Math.max(0, ...Object.values(s.gains));
  const mot = (id: string) => { const g = s.gains[id] ?? 0; return { titre: `Lettre ${lettre}`, texte: `+${g}`, sous: g && g === meilleur ? 'La meilleure feuille de la manche !' : `Ton total : ${s.scores[id] ?? 0}`, humeur: g ? 'victoire' as const : 'decu' as const }; };
  const q = useQuestion(`${n}:${s.m}:${s.phase}${s.phase === 'v' ? s.cat : ''}`,
    s.phase === 't' ? { k: 'info', titre: 'La lettre arrive…', sous: 'Prépare tes doigts et regarde le grand écran.', joueurs: J }
      : s.phase === 'q' ? { k: 'bac', titre: `Lettre ${lettre}`, joueurs: J, pour: J, bac: { lettre, feuille: { cle: `${n}:${s.m}`, cats: s.cats, duree: o.temps, stop: s.stop ? { pid: s.stop, s: STOP_S } : undefined, ramasse: s.ramasse } } }
        : s.phase === 'v' ? { k: 'bac', titre: cat.t, joueurs: J, pour: J, bac: { lettre, vote: { l: votes.map((x) => ({ cle: x.cle, t: x.t, pids: x.pids, ok: !x.non, pts: points[x.pids[0]] ?? 0 })), contre: s.contre } } }
          : { k: 'info', titre: 'Fin de la manche', joueurs: J, prive: Object.fromEntries(J.map((id) => [id, mot(id)])), suite: derniere ? 'Voir le podium' : 'Lettre suivante' }, suite);

  const recevoir = useLatest((pid: string, k: 'brouillon' | 'contre', l: unknown) => {
    if (!Array.isArray(l)) return;
    if (k === 'brouillon') { const g = lireGrille(JSON.stringify(l), s.cats.length); if (g) maj((e) => (e.phase === 'q' ? { ...e, brouillon: { ...e.brouillon, [pid]: g } } : e)); return; }
    const cles = groupes.filter((x) => !x.pids.includes(pid) && l.includes(x.cle)).map((x) => x.cle);
    maj((e) => (e.phase === 'v' && (e.contre[pid] ?? []).join('|') !== cles.join('|') ? { ...e, contre: { ...e.contre, [pid]: cles } } : e));
  });
  useEffect(() => {
    room.surFlux((pid, x) => { if (x.k === 'brouillon' || x.k === 'contre') recevoir.current(pid, x.k, x.l); });
    return () => room.surFlux(null);
  }, [recevoir]);

  // la première feuille complète lance les dernières secondes
  const premier = s.phase === 'q' && !s.ramasse ? q.reps[0]?.pid : undefined;
  useEffect(() => {
    if (!premier || !o.stop) return;
    maj((e) => { if (e.phase !== 'q' || e.stop) return e; sfx.buzz(); return { ...e, stop: premier, fin: Math.min(e.fin, Date.now() + STOP_S * 1000) }; });
  }, [premier, o.stop, maj]);
  useQuand(s.phase === 'q' && q.fini, corriger);
  // un téléphone ne répond plus : on prend ce qu'il avait envoyé en cours de route
  useQuand(s.phase === 'q' && !!s.ramasse, corriger, 3500);
  useQuand(s.phase === 'v' && q.fini, categorieSuivante);

  const emoji = (id: string) => joueurs.find((j) => j.id === id)?.emoji ?? '🙂';
  if (s.phase === 't') return <>
    <Manche k={s.m + 1} sur={o.manches} />
    <h1 className="jx-question">Les catégories de cette manche</h1>
    <Categories cats={s.cats} />
    <div className="jx-bac-lettre tire" aria-label="La lettre arrive"><Roulette /></div>
  </>;
  if (s.phase === 'q') return <>
    <Manche k={s.m + 1} sur={o.manches} />
    <div className="jx-bac-tete"><div className="jx-bac-lettre pop">{lettre}</div>{s.ramasse ? <p className="jx-verdict-texte">On ramasse les feuilles…</p> : <Chrono key={s.fin} fin={s.fin} total={s.stop ? STOP_S : o.temps} onFin={ramasser} taille={112} />}</div>
    <Categories cats={s.cats} />
    <p className="jx-verdict-texte" aria-live="polite">{s.stop ? `🛑 ${nomDe(joueurs, s.stop)} a fini, dépêchez-vous !` : 'Remplissez votre feuille sur votre téléphone.'}</p>
    <div className="chips jx-bac-etat">{joueurs.map((j) => {
      const fini = q.reps.some((r) => r.pid === j.id), nb = (s.brouillon[j.id] ?? []).filter(Boolean).length;
      return <span key={j.id} className={`ap-att ${fini ? 'ok' : ''} ${tel.on(j.id) ? '' : 'off'}`}>{j.emoji} {j.name} {fini ? '✅' : tel.on(j.id) ? `${nb}/${s.cats.length}` : '💤'}</span>;
    })}</div>
    {!s.ramasse && <button className="btn btn-sm btn-ghost" onClick={ramasser}>Ramasser les feuilles</button>}
  </>;
  if (s.phase === 'v') return <>
    <div className="jx-manche">Lettre <b>{lettre}</b> · catégorie <b>{s.cat + 1}</b> / {s.cats.length}</div>
    <h1 className="jx-question"><b className="pop" key={s.cat}>{cat.t}</b></h1>
    <div className={`jx-bac-mots ${votes.length > 9 ? 'serre' : ''}`}>{votes.map((x) => (
      <button key={x.cle} className={x.non ? 'non' : ''} title={x.non ? 'Accepter cette réponse' : 'Refuser cette réponse'} onClick={() => maj((e) => (e.phase === 'v' ? { ...e, force: { ...e.force, [x.cle]: x.non } } : e))}>
        <b>{x.t}</b>
        <span>{x.pids.map((p) => `${emoji(p)} ${nomDe(joueurs, p)}`).join(', ')}</span>
        <em>{x.non ? (x.lettre || s.force[x.cle] !== undefined ? 'Refusé' : `Pas en ${lettre}`) : `+${points[x.pids[0]]}`}</em>
        {x.contre.length > 0 && <small>✋ {x.contre.length}</small>}
      </button>))}{!votes.length && <p className="jx-verdict-texte">Personne n'a rien trouvé…</p>}</div>
    <div className="jx-bas"><p className="muted">{votes.length ? 'Une réponse abusée ? Contestez-la sur vos téléphones, ou touchez-la ici pour la refuser ou l\'accepter.' : 'On passe à la suite.'}</p>
      <Suite key={`${s.m}:${s.cat}:${JSON.stringify([s.contre, s.force])}`} auto={votes.length ? 25 : 5} onClick={categorieSuivante}>{s.cat < s.cats.length - 1 ? 'Catégorie suivante' : 'Compter les points'}</Suite></div>
  </>;
  const tetes = J.filter((id) => meilleur > 0 && (s.gains[id] ?? 0) === meilleur);
  return <>
    <Manche k={s.m + 1} sur={o.manches} />
    <h1 className="jx-question">{tetes.length ? <><b className="pop">{tetes.map((id) => `${emoji(id)} ${nomDe(joueurs, id)}`).join(' et ')}</b> : meilleure feuille en {lettre}</> : <>Personne n'a marqué en {lettre}</>}</h1>
    <Rangs joueurs={joueurs} scores={s.scores} gains={s.gains} />
    <Reaction ok={tetes.length > 0}><Suite key={s.m} auto={12} onClick={suite}>{derniere ? '🏆 Voir le podium' : 'Lettre suivante'}</Suite></Reaction>
  </>;
}

const Categories = ({ cats }: { cats: CatBac[] }) => <ol className="jx-bac-cats">{cats.map((c) => <li key={c.t}>{c.t}</li>)}</ol>;
/** Les lettres défilent avant le tirage (immobile si le navigateur demande moins d'animations) */
function Roulette() {
  const [calme] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const now = useNow(calme ? 60_000 : 90);
  return <>{calme ? '?' : LETTRES[Math.floor(now / 90) * 7 % LETTRES.length]}</>;
}

export const BAC: JeuDef<O> = {
  id: 'bac', nom: 'BacBuzz', logo: ['Bac', 'Buzz'], emoji: '📝', min: 2, rejoint: true,
  accroche: 'Le petit bac : une lettre est tirée, trouve un mot pour chaque catégorie avant tout le monde.',
  regles: (o) => [
    'Une lettre sort : écris sur ton téléphone un mot qui commence par cette lettre pour chaque catégorie.',
    o.stop ? `Le premier qui a tout rempli touche « J'ai fini ! » : les autres n'ont plus que ${STOP_S} secondes.` : 'Tout le monde a le temps prévu pour remplir sa feuille.',
    'Ensuite on corrige ensemble : si plus de la moitié des autres contestent une réponse, elle ne compte pas.',
    'Points : 3 si personne d\'autre n\'a trouvé, 2 pour une réponse unique, 1 si quelqu\'un a écrit la même.',
    'Le, la, les ne comptent pas. Pour une personne, la première lettre du prénom ou du nom va.',
  ],
  defaut: { manches: 4, nombre: 6, temps: 90, style: 'melange', stop: true, dures: false, perso: '' },
  Options: ({ o, set }) => <>
    <Segments titre="Catégories" choix={(Object.keys(NOMS_STYLE) as StyleBac[]).map((k) => [k, NOMS_STYLE[k]] as const)} v={o.style} set={(style) => set({ ...o, style })} />
    <Segments titre="Par manche" choix={[[5, '5 catégories'], [6, '6'], [8, '8']]} v={o.nombre} set={(nombre) => set({ ...o, nombre })} />
    <Segments titre="Manches" choix={[[2, '2'], [4, '4'], [6, '6'], [8, '8']]} v={o.manches} set={(manches) => set({ ...o, manches })} />
    <Segments titre="Temps" choix={[[60, '1 min'], [90, '1 min 30'], [120, '2 min'], [180, '3 min']]} v={o.temps} set={(temps) => set({ ...o, temps })} />
    <Segments titre="Quand quelqu'un a fini" choix={[['stop', `${STOP_S} s pour les autres`], ['non', 'On garde tout le temps']]} v={o.stop ? 'stop' : 'non'} set={(v) => set({ ...o, stop: v === 'stop' })} />
    <Segments titre="Lettres J, K, Q, U, W…" choix={[['non', 'Sans'], ['oui', 'Avec']]} v={o.dures ? 'oui' : 'non'} set={(v) => set({ ...o, dures: v === 'oui' })} />
    <label className="jx-bac-perso"><h3>Vos catégories, à chaque manche (facultatif, séparées par des virgules)</h3><input className="input" value={o.perso} maxLength={300} placeholder="Prof du lycée, chose dans le frigo de Léa…" onChange={(e) => set({ ...o, perso: e.target.value })} /></label>
  </>,
  Partie,
};
