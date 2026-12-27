// Le décor du cabaret : rideaux, feston, projecteur, et les icônes au trait des jeux. Styles : src/cabaret.css.
import { useEffect, useState, type ReactNode } from 'react';
import { Mascotte, type Humeur, type Objet } from './Mascotte';

/** Les rideaux s'ouvrent quand ils apparaissent (`lever`), sinon ils sont déjà ouverts. Changer leur `key` les rejoue. */
export function Rideaux({ lever = false, salut }: { lever?: boolean; salut?: string }) {
  return <div className={`rideaux ${lever ? 'lever' : ''}`} aria-hidden>{salut && <Salut id={salut} />}<i className="rideau g" /><i className="rideau d" /><i className="feston" /></div>;
}

/** L'accessoire de chaque jeu (les autres jeux gardent le micro). Un nouvel objet se dessine dans Mascotte.tsx. */
export const OBJETS: Record<string, Objet> = { time: 'reveil', avant: 'sablier', quizz: 'ampoule', bluff: 'masque', draw: 'crayon', mime: 'mime', geo: 'globe', bac: 'crayon', apero: 'verre' };
/** Le jeu d'une partie de Blind / Time / QuizzBuzz, d'après ce qu'on cherche */
export const jeuDe = (target?: string) => (target === 'annee' ? 'time' : target === 'culture' ? 'quizz' : 'blind');

/** Au lancement d'une partie : la mascotte entre avec l'accessoire du jeu, salue, et repart (3 s, puis elle disparaît de la page) */
export function Salut({ id }: { id: string }) {
  const [la, setLa] = useState(true);
  useEffect(() => { const t = window.setTimeout(() => setLa(false), 3000); return () => clearTimeout(t); }, []);
  return la ? <Mascotte className="salut" humeur={HUMEURS[id] ?? 'chante'} objet={OBJETS[id]} noeud /> : null;
}

let dejaOuvert = false;
/** La scène de l'accueil : un titre, les boutons pour jouer, et la mascotte sous le projecteur */
export function Scene({ titre, children }: { titre: ReactNode; children: ReactNode }) {
  const [lever] = useState(() => !dejaOuvert); // une seule fois par ouverture du site
  return (
    <section className={`scene ${lever ? 'ouvre' : ''}`} ref={() => { dejaOuvert = true; }}>
      <div className="scene-lumieres" aria-hidden />
      <div className="scene-texte"><h1>{titre}</h1>{children}</div>
      <div className="scene-artiste" aria-hidden><i className="faisceau" /><i className="rond" /><Mascotte humeur="chante" noeud /></div>
      <Rideaux lever={lever} />
    </section>
  );
}

/** L'affiche en haut de la page d'un jeu : son nom, une phrase, et la mascotte sous l'enseigne du jeu. L'humeur de chaque jeu : HUMEURS. */
export function Affiche({ id, titre, children }: { id: string; titre: ReactNode; children?: ReactNode }) {
  return (
    <section className="affiche" data-affiche={id}>
      <div className="affiche-texte"><h1>{titre}</h1>{children}</div>
      <div className="affiche-artiste" aria-hidden><i className="faisceau" /><i className="rond" /><Mascotte key={id} humeur={HUMEURS[id] ?? 'chante'} objet={OBJETS[id]} noeud /><span className="enseigne"><IconeJeu id={id} /></span></div>
      <Rideaux />
    </section>
  );
}
const HUMEURS: Record<string, Humeur> = { pop: 'bulle' };

/** Les icônes au trait : les jeux du site, puis les mini-jeux d'ApéroBuzz, puis les épreuves de QuizzBuzz (cadre de 32 sur 32) */
const TRACES: Record<string, ReactNode> = {
  blind: <><path d="M12 27V8l15-3v18" /><circle cx="8" cy="27" r="4" /><circle cx="23" cy="24" r="4" /></>,
  time: <><circle cx="16" cy="18" r="11" /><path d="M16 12v6l5 3M12 3h8" /></>,
  quizz: <path d="M10 11q0-7 6-7t6 6q0 4-6 7v4M16 27v1" />,
  pop: <><rect x="4" y="6" width="24" height="20" rx="3" /><path d="M5 23l8-8 6 6 4-4 5 5" /></>,
  bluff: <path d="M5 8q11-5 22 0 0 18-11 20Q5 26 5 8zM10 14h4M18 14h4M12 21q4-3 8 0" />,
  draw: <path d="M5 27l3-9L22 4l6 6-14 14z" />,
  mime: <><circle cx="16" cy="7" r="4" /><path d="M16 11v9M5 11l11 4 11-4M10 29l6-9 6 9" /></>,
  geo: <><path d="M16 29Q6 18 6 12a10 10 0 0120 0q0 6-10 17z" /><circle cx="16" cy="12" r="3" /></>,
  bac: <><path d="M6 3h15l5 5v21H6zM21 3v5h5" /><path d="M10 17l3-8 3 8M11 14.5h4M10 21h12M10 25h8" /></>,
  apero: <path d="M6 5h20l-10 12zM16 17v11M10 28h12" />,
  avant: <path d="M8 4h16M8 28h16M10 4q0 8 6 12 6-4 6-12M10 28q0-8 6-12 6 4 6 12" />,

  tournee: <path d="M4 11h9l-1.5 16h-6zM19 11h9l-1.5 16h-6zM5 17h7M20 17h7M16 3v5M10 5l2 3M22 5l-2 3" />,
  debout: <path d="M6 23L4 10l7 5 5-10 5 10 7-5-2 13zM7 28h18" />,
  roue: <><circle cx="16" cy="18" r="11" /><path d="M16 7v22M5 18h22M8 10l16 16M24 10L8 26M13 2h6l-3 4z" /></>,
  jamais: <><path d="M3 16q13-17 26 0-13 17-26 0zM6 28L26 4" /><circle cx="16" cy="16" r="4" /></>,
  qui: <><circle cx="24" cy="10" r="4" /><path d="M17 27q7-13 13 0M2 16h12M9 11l5 5-5 5" /></>,
  preferes: <path d="M16 4v24M10 28h12M6 9h20M6 9l-4 10h8zM26 9l-4 10h8z" />,
  verite: <path d="M17 3q8 8 8 16a9 9 0 01-18 0q0-5 4-9 1 4 3 5 4-5 3-12z" />,
  tribunal: <path d="M11 11l8-8 8 8-8 8zM15 15L4 26M15 28h13" />,
  bombe: <><circle cx="13" cy="20" r="9" /><path d="M19 13l4-4q3-5 6-3" /></>,
  trois: <path d="M18 3L7 18h8l-2 11 12-16h-8z" />,
  encheres: <path d="M4 12v8h5l13 7V5L9 12zM27 12q3 4 0 8M9 20l2 8h4" />,
  motinterdit: <path d="M4 5h24v17H15l-6 6v-6H4zM11 9l10 9M21 9l-10 9" />,
  chrono: <><circle cx="9" cy="19" r="6" /><circle cx="23" cy="19" r="6" /><path d="M15 18q1-2 2 0M3 18l3-9M29 18l-3-9" /></>,
  intrus: <path d="M3 11q13-5 26 0 0 12-7 12-4 0-6-4-2 4-6 4-7 0-7-12zM8 15h4M20 15h4" />,
  curseur: <><path d="M4 9h24M4 23h24" /><g fill="currentColor"><circle cx="11" cy="9" r="3" /><circle cx="21" cy="23" r="3" /></g></>,
  jumeaux: <><circle cx="9" cy="10" r="4" /><circle cx="23" cy="10" r="4" /><path d="M3 27q6-15 12 0M17 27q6-15 12 0" /></>,
  films: <path d="M4 13h24v14H4zM4 13l2-8h20l2 8M12 5l-2 8M20 5l-2 8" />,
  cercle: <path d="M4 9h13v19H4zM10.5 14L8 18.5l2.5 4.5 2.5-4.5zM13 5l13 2q2 0 2 2l-3 17-4 0" />,
  plusmoins: <path d="M10 26V6M5 11l5-5 5 5M22 6v20M17 21l5 5 5-5" />,
  derby: <path d="M10 28H4V14a12 12 0 0124 0v14h-6V15a6 6 0 00-12 0zM16 5v.1M7 14v.1M25 14v.1M7 21v.1M25 21v.1" />,

  buzz: <path d="M4 27h24M7 27v-4h18v4M9 23a7 7 0 0114 0M16 4v6M6 8l3 5M26 8l-3 5" />,
  suite: <path d="M4 27v-6h6v-6h6V9h6V4h6v23z" />,
  duel: <path d="M5 5l17 17M27 5L10 22M18 26l8-8M14 26l-8-8M23 23l4 4M9 23l-4 4" />,
};
export function IconeJeu({ id }: { id?: string }) {
  if (!id || !TRACES[id]) return null;
  return <svg className="icone-jeu" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{TRACES[id]}</svg>;
}
