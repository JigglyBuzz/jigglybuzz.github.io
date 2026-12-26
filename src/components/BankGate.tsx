import { useEffect, useState, type ReactNode } from 'react';
import { applyStats, freshLinks, getCode, loadBank, setCode, type BankState } from '../bank';
import { pullPlayed, pullStats } from '../cloud';
import { INTEGRE } from '../integre/etat';
import { Mascotte } from './Mascotte';

/** Pages de l'animateur : on attend la banque ; sur le site en ligne, elle demande le code JigglyBuzz la première fois. */
export function BankGate({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BankState | null>(null);
  const [code, setCodeInput] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { void freshLinks().then(() => loadBank()).then(setState); }, []);
  // banque ouverte : on récupère les musiques déjà jouées sur les autres ordinateurs (une fois par chargement de page)
  useEffect(() => {
    if (!state || state.locked) return;
    void pullPlayed();
    void pullStats().then((ok) => { if (ok) void applyStats(); });
  }, [state]);

  if (!state) return <Center><p className="muted">Chargement de la banque…</p></Center>;
  if (!state.locked) return <>{children}</>;

  const unlock = async () => {
    setBusy(true);
    setCode(code.trim());
    const s = await loadBank(true);
    setBusy(false);
    setState(s);
  };
  return (
    <Center>
      <Mascotte humeur={state.locked === 'bad' ? 'boude' : 'chante'} noeud className="loula-page" />
      <h2 className="center">Code JigglyBuzz</h2>
      <p className="muted center">
        Les musiques et les jeux sont dans un espace privé. Tape le code une fois sur cet appareil : il s'en souviendra.
      </p>
      {state.locked === 'changed' && <p className="center" style={{ color: 'var(--gold)' }}>Le code JigglyBuzz a changé : tape le nouveau.</p>}
      {state.locked === 'bad' && <p className="center" style={{ color: 'var(--bad)' }}>Code refusé, vérifie l'orthographe.</p>}
      {state.locked === 'error' && <p className="center" style={{ color: 'var(--gold)' }}>Impossible de joindre le serveur (connexion Internet ?).</p>}
      <form className="col" onSubmit={(e) => { e.preventDefault(); if (code.trim()) void unlock(); }}>
        <input className="input" autoFocus placeholder="Code" value={code} onChange={(e) => setCodeInput(e.target.value)}
          autoComplete="off" autoCapitalize="none" spellCheck={false} />
        <button className="btn btn-primary btn-big" disabled={!code.trim() || busy}>{busy ? 'Vérification…' : 'Déverrouiller'}</button>
        {state.locked === 'error' && getCode() && <button type="button" className="btn" onClick={() => { setState(null); void loadBank(true).then(setState); }}>Réessayer</button>}
      </form>
      {!INTEGRE && <a className="small muted center" href="#/">← Je suis un joueur</a>}
    </Center>
  );
}

function Center({ children }: { children: ReactNode }) {
  return <div className="app phone"><div className="phone-join col">{children}</div></div>;
}
