// BacBuzz sur le téléphone : la feuille à remplir, puis les réponses des autres à contester.
import { useEffect, useRef, useState } from 'react';
import { useLatest, useNow } from '../components/common';
import { cleGardee } from '../integre/etat';
import type { PubRoom, QuestionTel } from '../net/protocol';
import { bonneLettre, TAILLE_BAC } from './bacRegles';

type Bac = NonNullable<QuestionTel['bac']>;
type Joueurs = PubRoom['players'];
/** une feuille par joueur : en mode test, plusieurs téléphones partagent le même navigateur */
const cleDe = (me: string) => cleGardee(`buzzik.bac.${me}`);
/** Ce que le téléphone garde de la manche en cours : une page rechargée ou une coupure ne fait rien perdre */
interface Garde { cle: string; l: string[]; at: number; stop?: number; fini?: boolean }
const lire = (me: string, cle: string, n: number): Garde => {
  try { const g = JSON.parse(localStorage.getItem(cleDe(me)) || 'null') as Garde | null; if (g?.cle === cle && Array.isArray(g.l)) return g; } catch { /* rien */ }
  return { cle, l: Array<string>(n).fill(''), at: Date.now() };
};
const temps = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function BacFeuille({ lettre, f, me, joueurs, onSend, brouillon }: { lettre: string; f: NonNullable<Bac['feuille']>; me: string; joueurs: Joueurs; onSend: (v: string) => void; brouillon: (l: string[]) => void }) {
  const [g, setG] = useState(() => lire(me, f.cle, f.cats.length));
  const garder = (x: Garde) => { setG(x); try { localStorage.setItem(cleDe(me), JSON.stringify(x)); } catch { /* plein */ } };
  const champs = useRef<(HTMLInputElement | null)[]>([]);
  const now = useNow(250);
  const envoyer = useLatest(() => onSend(JSON.stringify(g.l)));
  const env = useLatest(brouillon);

  useEffect(() => { if (f.ramasse || g.fini) envoyer.current(); }, [f.ramasse, g.fini, envoyer]);
  // quelqu'un a fini : le téléphone compte lui-même les dernières secondes (les horloges ne sont pas toutes à l'heure)
  const stop = !!f.stop;
  useEffect(() => { if (!stop || g.stop) return; navigator.vibrate?.([80, 60, 80]); garder({ ...g, stop: Date.now() }); }, [stop]); // eslint-disable-line react-hooks/exhaustive-deps
  // secours : la feuille part de temps en temps, 2 s après la dernière lettre tapée (chaque message va à tous les téléphones)
  const texte = JSON.stringify(g.l);
  useEffect(() => {
    if (!g.l.some(Boolean)) return;
    const t = window.setTimeout(() => env.current(JSON.parse(texte) as string[]), 2000);
    return () => clearTimeout(t);
  }, [texte]); // eslint-disable-line react-hooks/exhaustive-deps

  const bon = f.cats.map((c, i) => bonneLettre(g.l[i] ?? '', lettre, c.nom)), nb = bon.filter(Boolean).length, plein = nb === f.cats.length;
  const fin = Math.min(g.at + f.duree * 1000, f.stop && g.stop ? g.stop + f.stop.s * 1000 : Infinity);
  const reste = Math.max(0, Math.ceil((fin - now) / 1000));
  const presse = f.stop && f.stop.pid !== me ? joueurs.find((p) => p.pid === f.stop!.pid) : undefined;
  return (
    <form className="tel-bac" onSubmit={(e) => { e.preventDefault(); }}>
      <div className={`tel-bac-haut ${reste <= 10 ? 'vite' : ''}`}>
        <b className="tel-bac-lettre">{lettre}</b>
        <span>{presse ? <>🛑 {presse.emoji} {presse.name} a fini !</> : `${nb} sur ${f.cats.length}`}</span>
        <b className="tel-bac-temps">{temps(reste)}</b>
      </div>
      {f.cats.map((c, i) => {
        const v = g.l[i] ?? '', faux = !bon[i] && v.trim().length > 1;
        return (
          <label key={c.t} className={bon[i] ? 'bon' : faux ? 'faux' : ''}>
            <span>{c.t}{faux && <em>pas un mot en {lettre}</em>}</span>
            <input ref={(e) => { champs.current[i] = e; }} className="input" value={v} maxLength={TAILLE_BAC} autoFocus={i === 0} placeholder={`${lettre}…`}
              autoComplete="off" autoCorrect="off" autoCapitalize="sentences" spellCheck={false} enterKeyHint={i < f.cats.length - 1 ? 'next' : 'done'}
              onChange={(e) => { const l = f.cats.map((_, k) => g.l[k] ?? ''); l[i] = e.target.value; garder({ ...g, l }); }}
              onKeyDown={(e) => { if (e.key !== 'Enter') return; e.preventDefault(); const s = champs.current[i + 1]; if (s) s.focus(); else e.currentTarget.blur(); }} />
          </label>);
      })}
      <button type="button" className="btn btn-primary btn-big" disabled={!plein} onClick={() => garder({ ...g, fini: true })}>{plein ? '✋ J\'ai fini !' : `Encore ${f.cats.length - nb} à trouver`}</button>
      {!plein && <small className="muted">Rien trouvé ? Laisse vide : tout part tout seul à la fin du temps.</small>}
    </form>
  );
}

export function BacVote({ v, me, joueurs, pret, onPret, contester }: { v: NonNullable<Bac['vote']>; me: string; joueurs: Joueurs; pret: boolean; onPret: () => void; contester: (l: string[]) => void }) {
  const recu = v.contre[me] ?? [], cleRecu = [...recu].sort().join('|');
  const [mes, setMes] = useState(recu);
  const env = useLatest(() => contester(mes));
  // le grand écran n'a pas (encore) ma contestation : on la renvoie
  const attente = [...mes].sort().join('|') !== cleRecu;
  useEffect(() => {
    if (!attente) return;
    env.current();
    const t = window.setInterval(() => env.current(), 2000);
    return () => clearInterval(t);
  }, [mes, attente, env]);
  const nom = (id: string) => { const p = joueurs.find((x) => x.pid === id); return p ? `${p.emoji} ${p.name}` : '…'; };
  const basculer = (cle: string) => { navigator.vibrate?.(30); setMes((l) => (l.includes(cle) ? l.filter((x) => x !== cle) : [...l, cle])); };
  return (
    <div className="tel-bac-vote">
      {v.l.map((x) => {
        const moi = x.pids.includes(me), non = mes.includes(x.cle);
        return (
          <div key={x.cle} className={`${x.ok ? '' : 'refus'} ${moi ? 'moi' : ''}`}>
            <span><b>{x.t}</b><small>{moi ? x.pids.length > 1 ? `Toi et ${x.pids.filter((p) => p !== me).map(nom).join(', ')}` : 'Toi' : x.pids.map(nom).join(', ')}</small></span>
            {moi || (!x.ok && !non) ? <em>{x.ok ? `+${x.pts}` : 'Refusé'}</em> : <button className={`btn btn-sm ${non ? 'btn-bad' : ''}`} aria-pressed={non} onClick={() => basculer(x.cle)}>{non ? 'Contesté' : 'Contester'}</button>}
          </div>);
      })}
      {!v.l.length && <p className="muted">Personne n'a rien trouvé.</p>}
      <button className="btn btn-primary btn-big" disabled={pret} onClick={onPret}>{pret ? '✅ On attend les autres' : '👍 C\'est bon pour moi'}</button>
    </div>
  );
}
