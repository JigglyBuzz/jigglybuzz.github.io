// La mascotte de JigglyBuzz (style Rondoudou « Nuit & Cabaret ») :
// contours violet nuit, reflet de projecteur, grands yeux bleu-cyan et nœud papillon framboise & cyan.
import { useEffect, useId, useRef } from 'react';

export type Humeur = 'chante' | 'dort' | 'boude' | 'surprise' | 'bulle';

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

function Oeil({
  cx,
  cy = 166,
  irisId,
  grand = false,
  etoile = false,
}: {
  cx: number;
  cy?: number;
  irisId: string;
  grand?: boolean;
  etoile?: boolean;
}) {
  const r = grand ? 30.5 : 28.5;
  const rIris = grand ? 22.5 : 21;
  const rPupille = grand ? 9.5 : 9;
  return (
    <g className="m-oeil" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <circle cx={cx} cy={cy} r={r} fill="#fff" stroke={CONTOUR} strokeWidth={4.4} />
      <g className="m-iris">
        <circle cx={cx} cy={cy} r={rIris} fill={`url(#${irisId})`} />
        <circle cx={cx} cy={cy} r={rPupille} fill="#083b4a" />
        <path
          d={`M${cx - 13} ${cy + 9}Q${cx} ${cy + 20} ${cx + 13} ${cy + 9}`}
          stroke="#a2f0ff"
          strokeWidth={4.2}
          opacity={0.9}
          {...trait}
        />
        {etoile ? (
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

export function Mascotte({
  humeur = 'chante',
  noeud = false,
  className = '',
}: {
  humeur?: Humeur;
  /** nœud papillon */
  noeud?: boolean;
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
    svg.style.setProperty('--ry', humeur === 'bulle' ? '3.5px' : '0px');
    if (humeur === 'dort' || humeur === 'bulle' || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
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

  return (
    <svg
      ref={svgRef}
      className={`mascotte m-${humeur} ${className}`}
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

      {/* Petits pieds ovales posés sur le rond de scène */}
      <ellipse cx={112} cy={267} rx={27} ry={13.5} transform="rotate(-8 112 267)" fill={PIED} stroke={CONTOUR} strokeWidth={4.8} />
      <ellipse cx={196} cy={267} rx={27} ry={13.5} transform="rotate(8 196 267)" fill={PIED} stroke={CONTOUR} strokeWidth={4.8} />

      {/* Corps + oreilles + visage regroupés pour les micro-animations d'humeur */}
      <g className="m-corps">
        {/* Oreille gauche : sa base descend loin derrière le corps, sinon un coin dépasse dès qu'elle pivote */}
        <g className="m-oreille-g" transform={boude ? 'rotate(-7 88 94)' : surprise ? 'rotate(6 88 94)' : undefined}>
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
        <g className="m-oreille-d" transform={boude ? 'rotate(7 220 94)' : surprise ? 'rotate(-6 220 94)' : undefined}>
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
        ) : (
          <g className="m-yeux">
            <Oeil cx={112} irisId={irisId} grand={surprise} etoile={surprise} />
            <Oeil cx={196} irisId={irisId} grand={surprise} etoile={surprise} />
          </g>
        )}
        {/* Sourcils : à part, pour ne pas cligner avec les yeux */}
        {boude && (
          <g stroke={CONTOUR} strokeWidth={5.4} {...trait}>
            <line x1={91} y1={133} x2={135} y2={145} />
            <line x1={217} y1={133} x2={173} y2={145} />
          </g>
        )}

        {/* Bouche selon l'humeur */}
        {chante && (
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

        {/* Bras + micro de scène selon l'humeur */}
        {chante ? (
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
      </g>

      {/* Effets aériens selon l'humeur (notes, étincelles de buzz, zzz) */}
      {chante && (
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
