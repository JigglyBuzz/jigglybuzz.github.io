// La mascotte de JigglyBuzz (style Rondoudou « Nuit & Cabaret ») :
// contours violet nuit, reflet de projecteur, grands yeux bleu-cyan et nœud papillon framboise & cyan.
import { useEffect, useId, useRef, type ReactNode } from 'react';

export type Humeur = 'chante' | 'dort' | 'boude' | 'surprise' | 'bulle' | 'victoire' | 'stress' | 'decu';
/** Ce qu'elle tient à la place du micro (humeurs « chante » et « victoire »). « mime » = béret et gants blancs. */
export type Objet = 'crayon' | 'globe' | 'verre' | 'reveil' | 'sablier' | 'ampoule' | 'masque' | 'mime';

const CONTOUR = '#331a5c';
const OREILLE_INT = '#341a5e';
const PIED = '#e579ac';
const JOUE = '#f5699e';
const BOUCHE = '#6a1e43';
const LANGUE = '#ff73a1';
const NOEUD = '#e13b7b';
const CYAN = '#86e3fa';
const ROSE_NOTE = '#ff8dc0';
const trait = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

/** Les accessoires des jeux, dessinés au-dessus de la main (la main est au point 0, 0) */
function Accessoire({ id }: { id: Objet }) {
  const bord = { stroke: CONTOUR, strokeWidth: 3.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (id) {
    case 'crayon': return (
      <g transform="rotate(14)" {...bord}>
        <path d="M-9 14V-46L0 -68L9 -46V14Z" fill="#ffd35c" />
        <path d="M-9 -46L0 -68L9 -46Q4 -41 0 -46Q-4 -41 -9 -46Z" fill="#ffe9c9" />
        <path d="M-3.4 -59.6L0 -68L3.4 -59.6Z" fill={NOEUD} />
        <path d="M-9 14V7H9V14Q9 23 0 23Q-9 23 -9 14Z" fill={ROSE_NOTE} />
        <path d="M0 -36V2" stroke="#e6a92e" fill="none" />
      </g>);
    case 'globe': return (
      <g {...bord}>
        <path d="M-15 4H15" strokeWidth={8} /><path d="M0 2V-8" />
        <circle cx={0} cy={-36} r={26} fill="#58b9ec" />
        <path d="M-20 -52Q-8 -62 2 -56Q4 -48 -6 -46Q-6 -38 -14 -38Q-22 -42 -20 -52ZM8 -42Q20 -48 24 -38Q22 -24 12 -20Q4 -30 8 -42ZM-12 -26Q-4 -28 -4 -20Q-8 -14 -14 -19Z" fill="#7fd98a" strokeWidth={2} />
        <path d="M-17 -10A31 31 0 0 0 26 -53" fill="none" stroke="#ffd35c" strokeWidth={4.4} />
        <path d="M-15 -46Q-10 -54 -2 -56" fill="none" stroke="#fff" strokeWidth={3.4} opacity={0.7} />
      </g>);
    case 'verre': return (
      <g {...bord}>
        <path d="M-14 6H14M0 6V-28" fill="none" strokeWidth={5} />
        <path d="M-29 -64H29L0 -28Z" fill="#e8fbff" fillOpacity={0.55} />
        <path d="M-20.500 -54H20.500L0 -28Z" fill={ROSE_NOTE} strokeWidth={2.4} />
        <path d="M6 -40L22 -78" fill="none" stroke={CYAN} strokeWidth={4.4} />
        <circle cx={-14} cy={-63} r={7} fill={NOEUD} strokeWidth={3} />
      </g>);
    case 'reveil': return (
      <g transform="translate(0, -6)" {...bord}>
        <path d="M-15 -8L-20 0M15 -8L20 0" fill="none" strokeWidth={5} />
        <path d="M-25 -48A12 12 0 0 1 -8 -60ZM25 -48A12 12 0 0 0 8 -60Z" fill="#ffd35c" />
        <circle cx={0} cy={-30} r={25} fill={CYAN} /><circle cx={0} cy={-30} r={17.5} fill="#fff" strokeWidth={2.6} />
        <path d="M0 -42V-30L9 -24" fill="none" />
      </g>);
    case 'sablier': return (
      <g {...bord}>
        <path d="M-15 -66Q-15 -46 -3 -34Q-15 -22 -15 -2H15Q15 -22 3 -34Q15 -46 15 -66Z" fill="#e8fbff" />
        <path d="M-11 -52H11Q8 -42 0 -36Q-8 -42 -11 -52ZM-12 -4Q-10 -15 0 -18Q10 -15 12 -4Z" fill="#ffd35c" strokeWidth={2} />
        <path d="M-19 -67H19M-19 0H19" fill="none" stroke={CONTOUR} strokeWidth={10} /><path d="M-19 -67H19M-19 0H19" fill="none" stroke={NOEUD} strokeWidth={5} />
      </g>);
    case 'ampoule': return (
      <g {...bord}>
        <path className="m-lueur" d="M-36 -44H-44M36 -44H44M-27 -70L-32 -76M27 -70L32 -76M0 -82V-90" fill="none" stroke="#ffe08a" strokeWidth={4.6} />
        <path d="M-10 -14Q-10 -24 -17 -31A24 24 0 1 1 17 -31Q10 -24 10 -14Z" fill="#ffe08a" />
        <path d="M-6 -16V-34L0 -28L6 -34V-16" fill="none" stroke="#c9861c" strokeWidth={2.6} />
        <path d="M-10 -14H10V-1Q10 6 0 6Q-10 6 -10 -1ZM-10 -7H10" fill="#cfd6ea" />
        <path d="M-14 -52Q-10 -61 -2 -63" fill="none" stroke="#fff" strokeWidth={4} />
      </g>);
    case 'masque': return (
      <g transform="translate(-14, 0)" {...bord}>
        <path d="M22 12L22 -36" fill="none" strokeWidth={7} /><path d="M22 12L22 -36" fill="none" stroke="#ffd35c" strokeWidth={3} />
        <path d="M-32 -60Q-16 -68 0 -58Q16 -68 32 -60Q34 -32 16 -30Q6 -30 0 -40Q-6 -30 -16 -30Q-34 -32 -32 -60Z" fill="#8d5be0" />
        <path d="M-23 -49Q-15 -55 -7 -47Q-15 -40 -23 -49ZM23 -49Q15 -55 7 -47Q15 -40 23 -49Z" fill="#1d1440" strokeWidth={2.4} />
        <path d="M0 -62L6 -78L0 -72L-6 -78Z" fill={CYAN} strokeWidth={2.6} />
      </g>);
    default: return null;
  }
}

/** Une petite goutte (sueur, larme) dont la pointe est en haut */
const Goutte = ({ x, y, t = 1, c }: { x: number; y: number; t?: number; c: string }) => (
  <g transform={`translate(${x}, ${y}) scale(${t})`}><path className={c} d="M0 -11Q8 1 8 6A8 8 0 0 1 -8 6Q-8 1 0 -11Z" fill={CYAN} stroke={CONTOUR} strokeWidth={3.2} strokeLinejoin="round" /></g>
);

function Oeil({
  cx,
  cy = 166,
  irisId,
  grand = false,
  etoile = false,
  petit = false,
}: {
  cx: number;
  cy?: number;
  irisId: string;
  grand?: boolean;
  etoile?: boolean;
  /** pupille rétrécie par la peur */
  petit?: boolean;
}) {
  const r = grand ? 30.5 : 28.5;
  const rIris = petit ? 14 : grand ? 22.5 : 21;
  const rPupille = petit ? 6 : grand ? 9.5 : 9;
  return (
    <g className="m-oeil" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <circle cx={cx} cy={cy} r={r} fill="#fff" stroke={CONTOUR} strokeWidth={4.4} />
      <g className="m-iris">
        <circle cx={cx} cy={cy} r={rIris} fill={`url(#${irisId})`} />
        <circle cx={cx} cy={cy} r={rPupille} fill="#083b4a" />
        {!petit && <path
          d={`M${cx - 13} ${cy + 9}Q${cx} ${cy + 20} ${cx + 13} ${cy + 9}`}
          stroke="#a2f0ff"
          strokeWidth={4.2}
          opacity={0.9}
          {...trait}
        />}
        {petit ? <circle cx={cx - 5} cy={cy - 6} r={4} fill="#fff" /> : etoile ? (
          <>
            <path
              className="m-eclat"
              style={{ transformOrigin: `${cx - 8}px ${cy - 9}px` }}
              d={`M${cx - 8} ${cy - 17}L${cx - 5.5} ${cy - 11.5}L${cx} ${cy - 9}L${cx - 5.5} ${cy - 6.5}L${cx - 8} ${cy - 1}L${cx - 10.5} ${cy - 6.5}L${cx - 16} ${cy - 9}L${cx - 10.5} ${cy - 11.5}Z`}
              fill="#fff9db"
            />
            <circle cx={cx + 9.5} cy={cy + 8} r={3.4} fill="#fff" opacity={0.9} />
          </>
        ) : (
          <>
            <circle cx={cx - 8.5} cy={cy - 9.5} r={6.8} fill="#fff" />
            <circle cx={cx + 9.5} cy={cy + 7.5} r={3.2} fill="#fff" opacity={0.88} />
          </>
        )}
      </g>
    </g>
  );
}

/** Le chrono et, dans ses 5 dernières secondes, la mascotte qui s'inquiète juste à côté (jamais par-dessus) */
export function ChronoLoula({ left, actif = true, className = '', children }: { left: number; actif?: boolean; className?: string; children: ReactNode }) {
  return <div className={`chrono-loula ${className}`}>{children}{actif && left > 0 && left <= STRESS_MS && <Mascotte humeur="stress" />}</div>;
}
export const STRESS_MS = 5000;

export function Mascotte({
  humeur = 'chante',
  noeud = false,
  objet,
  className = '',
}: {
  humeur?: Humeur;
  /** nœud papillon */
  noeud?: boolean;
  /** l'accessoire du jeu, à la place du micro */
  objet?: Objet;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef<SVGSVGElement>(null);

  // Le regard suit la souris (grand écran) : on ne change que deux variables CSS, sans redessiner la mascotte.
  // Pas de suivi si elle dort, si elle fait une bulle, ou si les mouvements sont réduits.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.style.setProperty('--rx', '0px');
    svg.style.setProperty('--ry', humeur === 'bulle' ? '3.5px' : humeur === 'decu' ? '5px' : '0px');
    if (humeur !== 'chante' && humeur !== 'boude' && humeur !== 'surprise' || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = svg.getBoundingClientRect();
        if (!r.width) return;
        const dx = e.clientX - (r.left + r.width * 0.47), dy = e.clientY - (r.top + r.height * 0.55);
        const angle = Math.atan2(dy, dx), dist = Math.min(Math.hypot(dx, dy) / 36, 4.6);
        svg.style.setProperty('--rx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
        svg.style.setProperty('--ry', `${(Math.sin(angle) * dist).toFixed(1)}px`);
      });
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => { removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, [humeur]);

  const corpsId = `m-corps-${uid}`;
  const irisId = `m-iris-${uid}`;
  const microId = `m-micro-${uid}`;
  const bulleId = `m-bulle-${uid}`;

  const boude = humeur === 'boude';
  const chante = humeur === 'chante';
  const dort = humeur === 'dort';
  const surprise = humeur === 'surprise';
  const bulle = humeur === 'bulle';
  const victoire = humeur === 'victoire';
  const stress = humeur === 'stress';
  const decu = humeur === 'decu';
  const mime = objet === 'mime' && (chante || victoire);
  const tient = chante && !!objet && !mime; // un accessoire à la place du micro

  return (
    <svg
      ref={svgRef}
      className={`mascotte m-${humeur} ${objet && (chante || victoire) ? 'm-tient' : ''} ${className}`}
      viewBox="0 0 325 300"
      aria-hidden
      focusable="false"
    >
      <defs>
        <radialGradient id={corpsId} cx="42%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffe0f0" />
          <stop offset="65%" stopColor="#ffa8cf" />
          <stop offset="100%" stopColor="#eb7eb3" />
        </radialGradient>
        <radialGradient id={irisId} cx="42%" cy="36%" r="62%">
          <stop offset="0%" stopColor="#7ee8fa" />
          <stop offset="56%" stopColor="#19b5be" />
          <stop offset="100%" stopColor="#0f5c73" />
        </radialGradient>
        <linearGradient id={microId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c4f2ff" />
          <stop offset="55%" stopColor="#5ccae8" />
          <stop offset="100%" stopColor="#2678a8" />
        </linearGradient>
        <radialGradient id={bulleId} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffd1e8" stopOpacity="0.95" />
          <stop offset="58%" stopColor="#ff7fb2" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#e13b7b" stopOpacity="0.82" />
        </radialGradient>
      </defs>

      {/* Tout le personnage : c'est ce groupe qui saute de joie */}
      <g className="m-saut">
      {/* Petits pieds ovales posés sur le rond de scène */}
      <ellipse cx={112} cy={267} rx={27} ry={13.5} transform="rotate(-8 112 267)" fill={PIED} stroke={CONTOUR} strokeWidth={4.8} />
      <ellipse cx={196} cy={267} rx={27} ry={13.5} transform="rotate(8 196 267)" fill={PIED} stroke={CONTOUR} strokeWidth={4.8} />

      {/* Corps + oreilles + visage regroupés pour les micro-animations d'humeur */}
      <g className="m-corps">
        {/* Oreille gauche : sa base descend loin derrière le corps, sinon un coin dépasse dès qu'elle pivote */}
        <g className="m-oreille-g" transform={decu ? 'rotate(-30 104 134)' : stress ? 'rotate(-12 104 134)' : boude ? 'rotate(-7 88 94)' : surprise ? 'rotate(6 88 94)' : undefined}>
          <path
            d="M84 160C62 118 59 62 72 58C83 54 113 70 146 104Z"
            fill="#ffa8cf"
            stroke={CONTOUR}
            strokeWidth={4.8}
            strokeLinejoin="round"
          />
          <path d="M92 146C74 108 71 75 81 71C88 69 107 79 132 104Z" fill={OREILLE_INT} />
        </g>

        {/* Oreille droite */}
        <g className="m-oreille-d" transform={decu ? 'rotate(30 204 134)' : stress ? 'rotate(12 204 134)' : boude ? 'rotate(7 220 94)' : surprise ? 'rotate(-6 220 94)' : undefined}>
          <path
            d="M224 160C246 118 249 62 236 58C225 54 195 70 162 104Z"
            fill="#ffa8cf"
            stroke={CONTOUR}
            strokeWidth={4.8}
            strokeLinejoin="round"
          />
          <path d="M216 146C234 108 237 75 227 71C220 69 201 79 176 104Z" fill={OREILLE_INT} />
        </g>

        {/* Corps sphérique rose lumineux (se gonfle quand il boude) */}
        <ellipse
          cx={154}
          cy={175}
          rx={boude ? 102 : 92}
          ry={boude ? 93 : 89}
          fill={`url(#${corpsId})`}
          stroke={CONTOUR}
          strokeWidth={5}
        />

        {/* Reflet lumineux du projecteur sur le sommet */}
        <path
          d="M87 123C111 89 197 89 221 123"
          stroke="#fff4fa"
          strokeWidth={6}
          opacity={0.5}
          {...trait}
        />

        {/* Mèche frontale en spirale */}
        <g className="m-meche">
          <path
            d="M124 89C121 59 164 51 181 74C196 94 184 124 159 127C138 130 127 116 132 101C137 89 155 88 163 98C168 105 159 115 150 111"
            fill="#ffe0f0"
            stroke={CONTOUR}
            strokeWidth={4.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M135 78C146 68 165 69 174 80"
            stroke="#fff"
            strokeWidth={3.8}
            opacity={0.62}
            {...trait}
          />
        </g>

        {/* Béret de mime, à la place de la mèche qui dépasse */}
        {mime && (
          <g className="m-beret">
            <path d="M92 104C84 66 128 44 168 52C212 60 228 88 214 104C186 88 122 88 92 104Z" fill="#2b2147" stroke={CONTOUR} strokeWidth={4.8} strokeLinejoin="round" />
            <path d="M156 51Q156 40 164 36" stroke={CONTOUR} strokeWidth={6.5} {...trait} />
            <path d="M112 78Q126 64 150 62" stroke="#7d6bb4" strokeWidth={4.4} {...trait} />
          </g>
        )}

        {/* Joues roses */}
        <ellipse
          cx={boude ? 78 : 85}
          cy={197}
          rx={boude ? 17 : 13.5}
          ry={boude ? 11 : 8}
          fill={JOUE}
          opacity={boude ? 0.58 : 0.38}
        />
        <ellipse
          cx={boude ? 230 : 223}
          cy={197}
          rx={boude ? 17 : 13.5}
          ry={boude ? 11 : 8}
          fill={JOUE}
          opacity={boude ? 0.58 : 0.38}
        />

        {/* Yeux selon l'humeur */}
        {dort ? (
          <g stroke={CONTOUR} strokeWidth={5.2} {...trait}>
            <path d="M90 166Q112 181 134 166" />
            <path d="M174 166Q196 181 218 166" />
          </g>
        ) : victoire ? (
          <g stroke={CONTOUR} strokeWidth={6.4} {...trait}>
            <path d="M88 172Q112 142 136 172" />
            <path d="M172 172Q196 142 220 172" />
          </g>
        ) : (
          <g className="m-yeux">
            <Oeil cx={112} irisId={irisId} grand={surprise} etoile={surprise} petit={stress} />
            <Oeil cx={196} irisId={irisId} grand={surprise} etoile={surprise} petit={stress} />
            {/* paupières lourdes de la déception */}
            {decu && (
              <g fill="#ffbada" stroke={CONTOUR} strokeWidth={4.4} strokeLinejoin="round">
                <path d="M83.6 164A28.5 28.5 0 0 1 134.1 148Z" />
                <path d="M173.9 148A28.5 28.5 0 0 1 224.4 164Z" />
              </g>
            )}
          </g>
        )}
        {/* Sourcils : à part, pour ne pas cligner avec les yeux */}
        {boude && (
          <g stroke={CONTOUR} strokeWidth={5.4} {...trait}>
            <line x1={91} y1={133} x2={135} y2={145} />
            <line x1={217} y1={133} x2={173} y2={145} />
          </g>
        )}

        {/* Sourcils inquiets : relevés vers le milieu */}
        {(stress || decu) && (
          <g stroke={CONTOUR} strokeWidth={5.4} {...trait}>
            <path d={stress ? 'M86 134Q104 121 126 121' : 'M84 139Q102 128 122 126'} />
            <path d={stress ? 'M222 134Q204 121 182 121' : 'M224 139Q206 128 186 126'} />
          </g>
        )}

        {/* Bouche selon l'humeur */}
        {victoire && (
          <g>
            <path d="M130 190Q154 197 178 190Q177 222 154 222Q131 222 130 190Z" fill={BOUCHE} stroke={CONTOUR} strokeWidth={3.8} strokeLinejoin="round" />
            <path d="M138 211Q154 201 170 211Q165 220 154 220Q143 220 138 211Z" fill={LANGUE} />
          </g>
        )}
        {stress && (
          <g stroke={CONTOUR} strokeLinejoin="round" strokeLinecap="round">
            <path d="M133 199Q138 193 144 197Q149 193 154 197Q159 193 164 197Q170 193 175 199Q178 211 169 212Q164 208 159 212Q154 208 149 212Q144 208 139 212Q130 211 133 199Z" fill="#fff" strokeWidth={3.8} />
            <path d="M144 198V210M154 198V210M164 198V210" strokeWidth={2.6} fill="none" />
          </g>
        )}
        {decu && <path className="m-bouche-decu" d="M141 209Q154 196 167 209" stroke={CONTOUR} strokeWidth={4.8} {...trait} />}
        {mime && chante && <path d="M140 196Q154 210 168 196" stroke={CONTOUR} strokeWidth={4.8} {...trait} />}
        {tient && (
          <g>
            <path d="M136 193Q154 198 172 193Q170 214 154 214Q138 214 136 193Z" fill={BOUCHE} stroke={CONTOUR} strokeWidth={3.8} strokeLinejoin="round" />
            <path d="M143 206Q154 199 165 206Q161 212 154 212Q147 212 143 206Z" fill={LANGUE} />
          </g>
        )}
        {chante && !objet && (
          <g className="m-bouche-chante">
            <path
              d="M140 192Q154 190 168 192Q168 214 154 214Q140 214 140 192Z"
              fill={BOUCHE}
              stroke={CONTOUR}
              strokeWidth={3.8}
              strokeLinejoin="round"
            />
            <path d="M145 204Q154 199 163 204Q154 214 145 204Z" fill={LANGUE} />
          </g>
        )}

        {surprise && (
          <ellipse
            cx={154}
            cy={201}
            rx={11.5}
            ry={13.5}
            fill={BOUCHE}
            stroke={CONTOUR}
            strokeWidth={3.8}
          />
        )}

        {boude && (
          <g>
            <path d="M146 198Q154 194 162 198" stroke={CONTOUR} strokeWidth={4.5} {...trait} />
            <path d="M72 187Q63 197 73 207" stroke={CONTOUR} strokeWidth={3.8} opacity={0.42} {...trait} />
            <path d="M236 187Q245 197 235 207" stroke={CONTOUR} strokeWidth={3.8} opacity={0.42} {...trait} />
          </g>
        )}

        {dort && (
          <ellipse
            className="m-bouche-dort"
            cx={154}
            cy={199}
            rx={6.5}
            ry={8}
            fill={BOUCHE}
            stroke={CONTOUR}
            strokeWidth={3.6}
          />
        )}

        {/* Nœud papillon framboise & cyan */}
        {noeud && (
          <g className="m-noeud" transform="translate(154, 244)">
            <path
              d="M-2 0L-23 -11.5C-26 -5 -26 5 -23 11.5Z"
              fill={NOEUD}
              stroke={CONTOUR}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <path
              d="M2 0L23 -11.5C26 -5 26 5 23 11.5Z"
              fill={NOEUD}
              stroke={CONTOUR}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <circle cx={0} cy={0} r={7} fill={CYAN} stroke={CONTOUR} strokeWidth={3.2} />
          </g>
        )}

        {/* Bras + micro de scène (ou accessoire du jeu) selon l'humeur */}
        {mime ? (
          <g className="m-mains">
            <path className="m-bras-g" transform="translate(-7, 6)" d="M74 182C46 168 44 146 61 144C73 143 83 160 88 172" fill="#ffa8cf" stroke={CONTOUR} strokeWidth={4.8} strokeLinecap="round" strokeLinejoin="round" />
            <path className="m-bras-d" transform="translate(7, 6)" d="M234 182C262 168 264 146 247 144C235 143 225 160 220 172" fill="#ffa8cf" stroke={CONTOUR} strokeWidth={4.8} strokeLinecap="round" strokeLinejoin="round" />
            <g fill="#fff" stroke={CONTOUR} strokeWidth={4.2} strokeLinejoin="round">
              <path d="M40 162C30 160 26 146 36 144C32 130 44 126 48 136C52 126 64 130 61 141C70 141 72 152 65 157C60 164 50 166 40 162Z" />
              <path d="M268 162C278 160 282 146 272 144C276 130 264 126 260 136C256 126 244 130 247 141C238 141 236 152 243 157C248 164 258 166 268 162Z" />
            </g>
          </g>
        ) : tient || victoire ? (
          <g>
            <path className="m-bras-g" transform="translate(-7, 0)" d="M74 182C46 168 44 146 61 144C73 143 83 160 88 172" fill="#ffa8cf" stroke={CONTOUR} strokeWidth={4.8} strokeLinecap="round" strokeLinejoin="round" />
            {objet && (
              <g transform={victoire ? 'translate(272, 142)' : 'translate(279, 196)'}><g className="m-objet" ><g transform="scale(1.18)"><Accessoire id={objet} /></g></g></g>
            )}
            {victoire
              ? <path className="m-bras-d" d="M234 182C268 164 280 140 264 136C250 133 230 154 220 172" fill="#ffa8cf" stroke={CONTOUR} strokeWidth={4.8} strokeLinecap="round" strokeLinejoin="round" />
              : <path className="m-bras-d" d="M226 212C250 219 289 211 287 198C285 186 252 184 231 189" fill="#ffa8cf" stroke={CONTOUR} strokeWidth={4.8} strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        ) : stress ? (
          <g>
            <path className="m-bras-g" d="M74 218C72 232 96 238 122 228C133 222 128 210 116 211C104 212 92 212 84 208" fill="#ffa8cf" stroke={CONTOUR} strokeWidth={4.8} strokeLinecap="round" strokeLinejoin="round" />
            <path className="m-bras-d" d="M234 218C236 232 212 238 186 228C175 222 180 210 192 211C204 212 216 212 224 208" fill="#ffa8cf" stroke={CONTOUR} strokeWidth={4.8} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : chante ? (
          <g>
            <path
              className="m-bras-g"
              d="M73 192C47 182 42 160 60 157C72 156 82 172 86 183"
              fill="#ffa8cf"
              stroke={CONTOUR}
              strokeWidth={4.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* décalé pour ne pas cacher l'œil et se rapprocher de la bouche */}
            <g transform="translate(-9, 17)"><g className="m-micro">
              <g transform="translate(202, 179) rotate(14)">
                <rect x={8} y={30} width={10} height={28} rx={4.5} fill="#3b2066" stroke={CONTOUR} strokeWidth={3.2} />
                <rect x={2} y={2} width={22} height={31} rx={11} fill={`url(#${microId})`} stroke={CONTOUR} strokeWidth={3.4} />
                <line x1={6} y1={12} x2={20} y2={12} stroke="#fff" strokeWidth={2.4} opacity={0.78} />
                <line x1={6} y1={20} x2={20} y2={20} stroke="#fff" strokeWidth={2.4} opacity={0.78} />
              </g>
              <path
                d="M225 208C211 215 195 215 193 204C191 196 205 193 222 196"
                fill="#ffa8cf"
                stroke={CONTOUR}
                strokeWidth={4.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g></g>
          </g>
        ) : surprise ? (
          <g>
            <path
              className="m-bras-g"
              transform="translate(-7, 6)"
              d="M74 182C46 168 44 146 61 144C73 143 83 160 88 172"
              fill="#ffa8cf"
              stroke={CONTOUR}
              strokeWidth={4.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="m-bras-d"
              transform="translate(7, 6)"
              d="M234 182C262 168 264 146 247 144C235 143 225 160 220 172"
              fill="#ffa8cf"
              stroke={CONTOUR}
              strokeWidth={4.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ) : (
          <g>
            <path
              d={
                boude
                  ? 'M68 203C50 210 51 226 67 227C80 227 91 216 93 208'
                  : 'M76 200C54 205 50 222 65 226C78 229 91 217 95 208'
              }
              fill="#ffa8cf"
              stroke={CONTOUR}
              strokeWidth={4.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={
                boude
                  ? 'M240 203C258 210 257 226 241 227C228 227 217 216 215 208'
                  : 'M232 200C254 205 258 222 243 226C230 229 217 217 213 208'
              }
              fill="#ffa8cf"
              stroke={CONTOUR}
              strokeWidth={4.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Bulle de chewing-gum pour PopBuzz */}
        {bulle && (
          <g>
          <ellipse cx={154} cy={200} rx={7} ry={5.5} fill={BOUCHE} stroke={CONTOUR} strokeWidth={3.6} />
          <g className="m-bulle-gomme">
            <circle cx={154} cy={234} r={36} fill={`url(#${bulleId})`} stroke={CONTOUR} strokeWidth={4} />
            <path d="M133 222Q139 209 152 206" stroke="#fff" strokeWidth={6.5} opacity={0.85} {...trait} />
            <circle cx={165} cy={211} r={4} fill="#fff" opacity={0.75} />
          </g>
          </g>
        )}
        {decu && <Goutte x={90} y={203} t={0.8} c="m-larme" />}
      </g>
      </g>

      {/* Effets aériens selon l'humeur (notes, étincelles de buzz, confettis, gouttes, zzz) */}
      {victoire && (
        <g className="m-confettis">
          {([[34, 62, CYAN], [80, 26, '#ffe08a'], [150, 16, ROSE_NOTE], [226, 24, CYAN], [14, 128, ROSE_NOTE], [306, 60, '#ffe08a'], [312, 190, ROSE_NOTE], [20, 206, '#ffe08a']] as const).map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x}, ${y}) rotate(${i * 47})`}>{i % 2 ? <rect x={-6} y={-4} width={12} height={8} rx={2} fill={c} /> : <path d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3Z" fill={c} />}</g>
          ))}
        </g>
      )}
      {stress && <><Goutte x={48} y={126} c="m-goutte-1" /><Goutte x={264} y={120} t={1.15} c="m-goutte-2" /><Goutte x={284} y={160} t={0.8} c="m-goutte-1" /></>}
      {chante && !objet && (
        <g>
          <g className="m-note-1">
            <path d="M262 108V76L284 71V100" stroke={CYAN} strokeWidth={4} {...trait} />
            <ellipse cx={256} cy={108} rx={7} ry={5} fill={CYAN} />
            <ellipse cx={278} cy={100} rx={7} ry={5} fill={CYAN} />
          </g>
          <g className="m-note-2">
            <path d="M34 114V84L50 89" stroke={ROSE_NOTE} strokeWidth={4} {...trait} />
            <ellipse cx={28} cy={114} rx={7} ry={5} fill={ROSE_NOTE} />
          </g>
        </g>
      )}

      {surprise && (
        <g className="m-choc">
          <path d="M258 58L276 42M272 78L296 72M266 96L284 104" stroke={CYAN} strokeWidth={5} {...trait} />
          <path d="M50 58L32 42M36 78L12 72" stroke="#ffe08a" strokeWidth={5} {...trait} />
        </g>
      )}

      {dort && (
        <g fill={CYAN} fontFamily="var(--title, Georgia, serif)" fontWeight={700}>
          <text x={242} y={102} fontSize={24} className="m-zzz-1">
            z
          </text>
          <text x={264} y={76} fontSize={32} className="m-zzz-2">
            Z
          </text>
        </g>
      )}
    </svg>
  );
}
