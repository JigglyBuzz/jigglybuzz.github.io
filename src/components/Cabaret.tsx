// Le décor du cabaret : rideaux, feston, projecteur, et les icônes au trait des jeux. Styles : src/cabaret.css.
import type { ReactNode } from 'react';
import { Mascotte } from './Mascotte';

/** Les rideaux s'ouvrent quand ils apparaissent (`lever`), sinon ils sont déjà ouverts. Changer leur `key` les rejoue. */
export function Rideaux({ lever = false }: { lever?: boolean }) {
  return <div className={`rideaux ${lever ? 'lever' : ''}`} aria-hidden><i className="rideau g" /><i className="rideau d" /><i className="feston" /></div>;
}

let dejaOuvert = false;
/** La scène de l'accueil : un titre, les boutons pour jouer, et Loula sous le projecteur */
export function Scene({ titre, children }: { titre: ReactNode; children: ReactNode }) {
  const lever = !dejaOuvert; // une seule fois par ouverture du site
  return (
    <section className="scene" ref={() => { dejaOuvert = true; }}>
      <div className="scene-lumieres" aria-hidden />
      <div className="scene-texte"><h1>{titre}</h1>{children}</div>
      <div className="scene-artiste" aria-hidden><i className="faisceau" /><i className="rond" /><Mascotte humeur="chante" noeud /></div>
      <Rideaux lever={lever} />
    </section>
  );
}

const TRACES: Record<string, ReactNode> = {
  blind: <><path d="M12 27V8l15-3v18" /><circle cx="8" cy="27" r="4" /><circle cx="23" cy="24" r="4" /></>,
  time: <><circle cx="16" cy="18" r="11" /><path d="M16 12v6l5 3M12 3h8" /></>,
  quizz: <path d="M10 11q0-7 6-7t6 6q0 4-6 7v4M16 27v1" />,
  pop: <><rect x="4" y="6" width="24" height="20" rx="3" /><path d="M5 23l8-8 6 6 4-4 5 5" /></>,
  bluff: <path d="M5 8q11-5 22 0 0 18-11 20Q5 26 5 8zM10 14h4M18 14h4M12 21q4-3 8 0" />,
  draw: <path d="M5 27l3-9L22 4l6 6-14 14z" />,
  mime: <><circle cx="16" cy="7" r="4" /><path d="M16 11v9M5 11l11 4 11-4M10 29l6-9 6 9" /></>,
  geo: <><path d="M16 29Q6 18 6 12a10 10 0 0120 0q0 6-10 17z" /><circle cx="16" cy="12" r="3" /></>,
  apero: <path d="M6 5h20l-10 12zM16 17v11M10 28h12" />,
};
export function IconeJeu({ id }: { id: string }) {
  return <svg className="icone-jeu" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{TRACES[id]}</svg>;
}
