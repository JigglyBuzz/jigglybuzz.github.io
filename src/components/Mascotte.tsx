// Loula, la mascotte de JigglyBuzz : un petit loir mauve, diva qui chante, endort tout le monde et boude.
// Tout son dessin est ici. Décorative : cachée aux lecteurs d'écran, elle ne reçoit aucun clic.
export type Humeur = 'chante' | 'surprise' | 'boude' | 'dort' | 'bulle';

const NUIT = '#2d1b4e', MAUVE = '#b39af0', VIOLET = '#7a5cc9', CREME = '#fff4dc', PECHE = '#ff9d8a', BOUCHE = '#5b1838', MASQUE = '#3f9fd4', FILET = '#e6f8ff';
const trait = { fill: 'none', strokeLinecap: 'round' as const };

function Oeil({ x, h }: { x: number; h: number }) {
  return <><ellipse cx={x} cy={156} rx={16} ry={h} fill="#ffb52e" /><ellipse cx={x} cy={157} rx={9} ry={h * .72} fill={NUIT} /><circle cx={x + 5} cy={150} r={4.5} fill="#fff" /></>;
}

function Visage({ humeur }: { humeur: Humeur }) {
  switch (humeur) {
    case 'chante': return <>
      <path d="M90 158q17-17 34 0M176 158q17-17 34 0" stroke={CREME} strokeWidth={7} {...trait} />
      <path d="M128 191q22-7 44 0q-3 34-22 34t-22-34z" fill={BOUCHE} /><path d="M141 191h18v9h-18z" fill="#fff" /><path d="M137 214q13-9 26 0q-5 11-13 11t-13-11z" fill="#ff7d92" />
    </>;
    case 'dort': return <>
      <path d="M90 154q17 13 34 0M176 154q17 13 34 0" stroke={CREME} strokeWidth={7} {...trait} /><ellipse cx={150} cy={196} rx={8} ry={6} fill={BOUCHE} />
    </>;
    case 'boude': return <>
      <Oeil x={107} h={13} /><Oeil x={193} h={13} /><path d="M84 136l42 14M216 136l-42 14" stroke={NUIT} strokeWidth={9} {...trait} />
      <path d="M134 202q16-13 32 0" stroke={NUIT} strokeWidth={7} {...trait} />
    </>;
    case 'surprise': return <><Oeil x={107} h={19} /><Oeil x={193} h={19} /><circle cx={150} cy={200} r={11} fill={BOUCHE} /></>;
    case 'bulle': return <><Oeil x={107} h={19} /><Oeil x={193} h={19} /><circle cx={150} cy={220} r={46} fill="#ff7fb2" /><path d="M124 206q6-16 22-19" stroke="#fff" strokeWidth={8} {...trait} /></>;
  }
}

export function Mascotte({ humeur = 'chante', noeud = false, className = '' }: { humeur?: Humeur; /** nœud papillon */ noeud?: boolean; className?: string }) {
  const queue = 'M186 236C300 262 304 178 278 116';
  return (
    <svg className={`mascotte m-${humeur} ${className}`} viewBox="0 0 325 300" aria-hidden focusable="false">
      <path d={queue} fill="none" stroke={CREME} strokeWidth={48} strokeLinecap="round" />
      <path d={queue} fill="none" stroke={MAUVE} strokeWidth={48} strokeDasharray="172 90" />
      <path d={queue} fill="none" stroke={VIOLET} strokeWidth={48} strokeDasharray="17 24 17 24 17 24 17 24 17 300" />
      <ellipse cx={108} cy={272} rx={31} ry={15} fill={VIOLET} /><ellipse cx={192} cy={272} rx={31} ry={15} fill={VIOLET} />
      {[82, 218].map((x) => <g key={x}><circle cx={x} cy={96} r={29} fill={MAUVE} /><circle cx={x} cy={97} r={15} fill={PECHE} /></g>)}
      <ellipse cx={150} cy={180} rx={101} ry={91} fill={MAUVE} /><ellipse cx={150} cy={216} rx={70} ry={48} fill={CREME} />
      <ellipse cx={107} cy={156} rx={31} ry={25} fill="#5d409f" /><ellipse cx={193} cy={156} rx={31} ry={25} fill="#5d409f" />
      {/* masque de nuit relevé sur le front */}
      <path d="M66 128Q150 92 234 128" fill="none" stroke={MASQUE} strokeWidth={8} />
      <path d="M100 104q50-17 100 0q9 27-15 30q-23 1-35-13q-12 14-35 13q-24-3-15-30z" fill={MASQUE} stroke={FILET} strokeWidth={4} strokeLinejoin="round" />
      <path d="M112 112q11 9 22 0M166 112q11 9 22 0" stroke={FILET} strokeWidth={4} {...trait} />
      <path d="M92 188l-30-5M92 199l-28 5M208 188l30-5M208 199l28 5" stroke={NUIT} strokeWidth={3.5} {...trait} />
      <ellipse cx={94} cy={206} rx={13} ry={8} fill={PECHE} /><ellipse cx={206} cy={206} rx={13} ry={8} fill={PECHE} />
      <path d="M141 174h18l-9 9z" fill={NUIT} stroke={NUIT} strokeWidth={4} strokeLinejoin="round" />
      <Visage humeur={humeur} />
      <ellipse cx={56} cy={222} rx={14} ry={25} transform="rotate(32 56 222)" fill="#9a7fe0" /><ellipse cx={244} cy={222} rx={14} ry={25} transform="rotate(-32 244 222)" fill="#9a7fe0" />
      {noeud && <><path d="M150 248l-30-14v28zM150 248l30-14v28z" fill="#e02b78" /><circle cx={150} cy={248} r={8} fill="#bfeafc" /></>}
    </svg>
  );
}
