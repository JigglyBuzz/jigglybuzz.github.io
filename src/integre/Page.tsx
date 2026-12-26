// JigglyBuzz dans un cadre d'Ouizz : #/integre/choix, #/integre/partie, #/integre/tel (contrat : protocole.ts)
import { Mascotte } from '../components/Mascotte';
import { lazy, Suspense, useState, type ReactNode } from 'react';
import { couperSon } from '../audio';
import { Controller } from '../pages/Player';
import { usePont } from './pont';

const Choix = lazy(() => import('./Choix'));
const Partie = lazy(() => import('./Partie'));

export default function PageIntegre({ role }: { role: string }) {
  if (role === 'choix') return <PageChoix />;
  if (role === 'partie') return <Partie0 />;
  if (role === 'tel') return <PageTel />;
  return <Seul />;
}

const Message = ({ children }: { children: ReactNode }) => <div className="app phone"><div className="phone-join col center">{children}</div></div>;
const Attente = () => <Message><Mascotte humeur="chante" noeud className="loula-page balance" /><p className="muted">Le jeu arrive…</p></Message>;
const Seul = () => <Message><Mascotte humeur="surprise" className="loula-page" /><h2>Cette page s'ouvre depuis Ouizz</h2><p className="muted">Ajoute une diapo « Jeu JigglyBuzz » dans un quiz.</p><a className="btn" href="./">Aller sur JigglyBuzz</a></Message>;

function PageChoix() {
  const { init, seul } = usePont('choix');
  return seul ? <Seul /> : !init ? <Attente /> : <Suspense fallback={<Attente />}><Choix depart={init.config} /></Suspense>;
}

function Partie0() {
  const [joueurs, setJoueurs] = useState<import('./protocole').JoueurIntegre[] | null>(null);
  const { init, seul } = usePont('partie', (m) => {
    if (m.t === 'joueurs' && Array.isArray(m.joueurs)) setJoueurs(m.joueurs);
    if (m.t === 'son') couperSon(!!m.coupe);
  });
  return seul ? <Seul /> : !init ? <Attente /> : <Suspense fallback={<Attente />}><Partie init={init} joueurs={joueurs ?? init.joueurs} /></Suspense>;
}

/** Le téléphone : même écran qu'une soirée JigglyBuzz, sans pseudo à taper ni code */
function PageTel() {
  const { init, seul } = usePont('tel');
  const [sorti, setSorti] = useState(false);
  if (seul) return <Seul />;
  if (!init) return <Attente />;
  if (sorti) return <Message><Mascotte humeur="chante" noeud className="loula-page" /><h2>Regarde le grand écran</h2><p className="muted">Le quiz continue bientôt.</p></Message>;
  const moi = { pid: init.moi.pid, name: init.moi.name, emoji: init.moi.emoji };
  return <Controller pin={init.pin} local={init.local} me={moi} onMe={() => {}} onKicked={() => setSorti(true)} onFini={() => setSorti(true)} onQuitter={() => setSorti(true)} />;
}
