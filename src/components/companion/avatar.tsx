/* eslint-disable @next/next/no-img-element */
import { HAIR_COLORS, OUTFIT_COLORS, SKIN_TONES, type Companion, type Expression } from "@/lib/companion";

/** Darkens (amt < 0) or lightens (amt > 0) a hex colour. */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

const colorOf = (list: readonly { id: string; color: string }[], id: string) => list.find((x) => x.id === id)?.color ?? list[0].color;

type Props = {
  look: Companion;
  expression?: Expression;
  /** "full" shows head and shoulders; "head" crops to a round portrait. */
  crop?: "full" | "head";
  size?: number | string;
  className?: string;
  title?: string;
  animate?: boolean;
};

export function Avatar({ look, expression = "smiling", crop = "full", size = 240, className = "", title, animate = true }: Props) {
  if (look.usePhoto && look.photo) {
    return (
      <span className={`relative inline-block ${className}`} style={{ width: size, height: crop === "head" ? size : undefined }}>
        <img src={look.photo} alt={title ?? `${look.name}, your companion`} className="aspect-square w-full rounded-full border-2 border-[var(--champagne)] object-cover shadow-lg" />
        <span aria-hidden className="absolute -bottom-1 -right-1 grid h-[28%] w-[28%] place-items-center rounded-full bg-[#fbf6ec] text-[clamp(10px,40%,28px)] shadow">{EMOJI[expression]}</span>
      </span>
    );
  }

  const skin = colorOf(SKIN_TONES, look.skin);
  const skinShadow = shade(skin, -0.16);
  const hair = colorOf(HAIR_COLORS, look.hairColor);
  const hairDark = shade(hair, -0.35);
  const hairLight = shade(hair, 0.22);
  const cloth = colorOf(OUTFIT_COLORS, look.outfitColor);
  const clothDark = shade(cloth, -0.25);
  const female = look.gender === "female";
  const lightCloth = ["icy", "cream", "champagne"].includes(look.outfitColor);
  const viewBox = crop === "head" ? "52 30 136 136" : "0 0 240 260";

  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={crop === "head" ? size : undefined}
      className={`${animate ? "av" : ""} av-${expression} ${className}`}
      role="img"
      aria-label={title ?? `${look.name}, ${expression}`}
    >
      <g className="av-body">
        <g transform="translate(120 172) scale(1.13) translate(-120 -172)">
        <BackHair style={look.hairStyle} hair={hair} dark={hairDark} />
        </g>
        {/* neck and shoulders */}
        <path d="M106 150 L134 150 L136 190 L104 190 Z" fill={skinShadow} />
        <Outfit kind={look.outfit} cloth={cloth} dark={clothDark} light={lightCloth} skin={skin} />
        <g transform="translate(120 172) scale(1.13) translate(-120 -172)">
        {/* ears */}
        <ellipse cx="73" cy="114" rx="7" ry="11" fill={skin} />
        <ellipse cx="167" cy="114" rx="7" ry="11" fill={skin} />
        <ellipse cx="74" cy="115" rx="3" ry="6" fill={skinShadow} opacity=".6" />
        <ellipse cx="166" cy="115" rx="3" ry="6" fill={skinShadow} opacity=".6" />
        {look.earrings && (
          <g>
            <circle cx="73" cy="127" r="2" fill="#d9c08f" />
            <path d="M73 129 l-4 7 l4 5 l4 -5 z" fill="#2f6fbf" stroke="#d9c08f" strokeWidth="1" />
            <circle cx="167" cy="127" r="2" fill="#d9c08f" />
            <path d="M167 129 l-4 7 l4 5 l4 -5 z" fill="#2f6fbf" stroke="#d9c08f" strokeWidth="1" />
          </g>
        )}
        {/* face */}
        <path d="M74 92 C74 52 166 52 166 92 L165 118 C161 146 140 166 120 168 C100 166 79 146 75 118 Z" fill={skin} />
        <path d="M80 128 C88 150 104 162 120 164 C136 162 152 150 160 128 C152 150 136 168 120 168 C104 168 88 150 80 128 Z" fill={skinShadow} opacity=".5" />
        <Face expression={expression} female={female} hair={hairDark} skin={skin} />
        <FrontHair style={look.hairStyle} hair={hair} dark={hairDark} light={hairLight} />
        {look.bow && (
          <g transform="translate(86 52) rotate(-18)">
            <path d="M0 0 C-22 -16 -30 4 -24 14 C-18 22 -6 12 0 4 Z" fill="#1c2f63" />
            <path d="M0 0 C22 -16 30 4 24 14 C18 22 6 12 0 4 Z" fill="#22397a" />
            <path d="M-2 4 L-10 28 L-2 24 Z M2 4 L10 28 L2 24 Z" fill="#1c2f63" />
            <circle cx="0" cy="3" r="5" fill="#2b4a96" />
          </g>
        )}
        {look.glasses && (
          <g fill="none" stroke="#1d2a44" strokeWidth="2.4">
            <rect x="84" y="104" width="30" height="22" rx="9" />
            <rect x="126" y="104" width="30" height="22" rx="9" />
            <path d="M114 113 Q120 109 126 113" />
            <path d="M84 112 L75 108 M156 112 L165 108" />
          </g>
        )}
      </g>
      </g>
      <Extras expression={expression} />
    </svg>
  );
}

export const EMOJI: Record<Expression, string> = {
  smiling: "😊", laughing: "😄", thinking: "🤔", curious: "🧐", surprised: "😮", listening: "👂",
  teaching: "📘", celebrating: "🎉", encouraging: "💙", serious: "😐", winking: "😉",
};

function Eye({ x, kind, female, flip, skin }: { x: number; kind: "open" | "happy" | "wide" | "half" | "up" | "side"; female: boolean; flip?: boolean; skin: string }) {
  const lash = "#191726";
  const s = flip ? -1 : 1;
  if (kind === "happy") {
    return <path d={`M${x - 11} 120 Q${x} 106 ${x + 11} 120`} fill="none" stroke={lash} strokeWidth="3.6" strokeLinecap="round" />;
  }
  const ry = kind === "wide" ? 14 : female ? 12.5 : 11;
  const irisR = kind === "wide" ? 7.5 : 9;
  const dx = kind === "side" ? 3 * s : 0;
  const dy = kind === "up" ? -4 : 0;
  return (
    <g className="av-eye" style={{ transformOrigin: `${x}px 117px` }}>
      <ellipse cx={x} cy="118" rx="12" ry={ry} fill="#fff" />
      <ellipse cx={x + dx} cy={118 + dy} rx={irisR * 0.92} ry={irisR * 1.2} fill="#3e2416" />
      <ellipse cx={x + dx} cy={121 + dy} rx={irisR * 0.7} ry={irisR * 0.8} fill="#7a4a2a" />
      <ellipse cx={x + dx} cy={118 + dy} rx={irisR * 0.4} ry={irisR * 0.5} fill="#120c0a" />
      <ellipse cx={x + dx - 3} cy={113 + dy} rx="3.2" ry="3.8" fill="#fff" />
      <circle cx={x + dx + 3.5} cy={123 + dy} r="1.5" fill="#fff" opacity=".9" />
      {kind === "half" && <path d={`M${x - 13} 102 L${x + 13} 102 L${x + 13} 115 Q${x} 112 ${x - 13} 115 Z`} fill={skin} />}
      {/* upper lash line */}
      <path
        d={female
          ? `M${x - 13 * s} ${kind === "half" ? 116 : 115} Q${x - 2 * s} ${kind === "half" ? 110 : 102} ${x + 12 * s} ${kind === "half" ? 114 : 111} L${x + 16 * s} ${kind === "half" ? 110 : 106}`
          : `M${x - 12 * s} ${kind === "half" ? 115 : 114} Q${x} ${kind === "half" ? 110 : 103} ${x + 12 * s} ${kind === "half" ? 114 : 113}`}
        fill="none" stroke={lash} strokeWidth={female ? 4.4 : 3.6} strokeLinecap="round" strokeLinejoin="round"
      />
      
    </g>
  );
}

function Face({ expression, female, hair, skin }: { expression: Expression; female: boolean; hair: string; skin: string }) {
  const e = expression;
  const leftEye = e === "laughing" || e === "celebrating" ? "happy" : e === "surprised" ? "wide" : e === "serious" ? "half" : e === "thinking" ? "up" : e === "curious" || e === "listening" ? "side" : "open";
  const rightEye = e === "winking" ? "happy" : leftEye;
  const brow = (x: number, side: 1 | -1) => {
    const inner = x + 9 * side * -1;
    const outer = x + 11 * side;
    let yi = 93, yo = 93, mid = 88;
    if (e === "surprised") { yi = 86; yo = 86; mid = 80; }
    if (e === "serious") { yi = 97; yo = 92; mid = 92; }
    if (e === "encouraging" || e === "listening") { yi = 90; yo = 95; mid = 88; }
    if (e === "curious" && side === 1) { yi = 88; yo = 86; mid = 81; }
    if (e === "thinking" && side === 1) { yi = 90; yo = 88; mid = 84; }
    return <path d={`M${inner} ${yi} Q${x} ${mid} ${outer} ${yo}`} fill="none" stroke={hair} strokeWidth={female ? 2.2 : 3} strokeLinecap="round" />;
  };
  const happy = ["smiling", "laughing", "celebrating", "encouraging", "winking", "teaching"].includes(e);
  return (
    <g>
      {brow(98, -1)}
      {brow(142, 1)}
      <g transform="translate(98 118) scale(1.18) translate(-98 -118)"><Eye x={98} kind={leftEye} female={female} skin={skin} /></g>
      <g transform="translate(142 118) scale(1.18) translate(-142 -118)"><Eye x={142} kind={rightEye} female={female} skin={skin} flip /></g>
      {happy && (
        <>
          <ellipse cx="88" cy="136" rx="9" ry="5" fill="#ff8090" opacity=".22" />
          <ellipse cx="152" cy="136" rx="9" ry="5" fill="#ff8090" opacity=".22" />
        </>
      )}
      {/* nose */}
      <path d="M121 130 Q123 135 119 137" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="1.8" strokeLinecap="round" />
      <Mouth expression={e} female={female} />
    </g>
  );
}

function Mouth({ expression, female }: { expression: Expression; female: boolean }) {
  const line = "#5a2422";
  const lip = female ? "#c8566a" : "#8f4a44";
  switch (expression) {
    case "laughing":
    case "celebrating":
      return (
        <g>
          <path d="M106 145 Q120 147 134 145 Q132 162 120 163 Q108 162 106 145 Z" fill="#6e1f2c" />
          <path d="M108 146 Q120 148 132 146 L131 149 Q120 151 109 149 Z" fill="#fff" />
          <ellipse cx="120" cy="158" rx="7" ry="4" fill="#ef7f8c" />
        </g>
      );
    case "winking":
    case "teaching":
      return (
        <g>
          <path d="M109 146 Q120 149 131 146 Q129 156 120 157 Q111 156 109 146 Z" fill="#6e1f2c" />
          <path d="M110 147 Q120 149 130 147 L129 149 Q120 151 111 149 Z" fill="#fff" />
          <ellipse cx="120" cy="154" rx="5" ry="2.5" fill="#ef7f8c" />
        </g>
      );
    case "surprised":
      return <ellipse cx="120" cy="152" rx="5" ry="6.5" fill="#6e1f2c" stroke={line} strokeWidth="1" />;
    case "serious":
      return <path d="M111 151 L129 151" stroke={line} strokeWidth="2.4" strokeLinecap="round" />;
    case "thinking":
      return <path d="M112 152 Q118 149 122 152 T130 150" fill="none" stroke={line} strokeWidth="2.2" strokeLinecap="round" />;
    case "curious":
      return <path d="M113 151 Q121 155 128 149" fill="none" stroke={line} strokeWidth="2.4" strokeLinecap="round" />;
    case "listening":
      return <path d="M113 150 Q120 154 127 150" fill="none" stroke={line} strokeWidth="2.2" strokeLinecap="round" />;
    default:
      return (
        <g>
          <path d="M108 147 Q120 159 132 147" fill="none" stroke={line} strokeWidth="2.6" strokeLinecap="round" />
          {female && <path d="M114 153 Q120 156 126 153" fill="none" stroke={lip} strokeWidth="1.6" strokeLinecap="round" opacity=".7" />}
        </g>
      );
  }
}

function Outfit({ kind, cloth, dark, light, skin }: { kind: string; cloth: string; dark: string; light: boolean; skin: string }) {
  const body = "M30 260 C32 214 62 194 104 186 L136 186 C178 194 208 214 210 260 Z";
  const trim = light ? "#17284d" : "#fbf6ec";
  if (kind === "hoodie") {
    return (
      <g>
        <path d={body} fill={cloth} />
        <path d="M88 188 C92 174 148 174 152 188 C146 204 94 204 88 188 Z" fill={dark} />
        <path d="M104 186 Q120 200 136 186" fill={skin} />
        <path d="M112 198 L110 232 M128 198 L130 232" stroke={trim} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="110" cy="234" r="2.4" fill={trim} />
        <circle cx="130" cy="234" r="2.4" fill={trim} />
        <path d="M84 246 Q120 254 156 246" fill="none" stroke={dark} strokeWidth="3" />
      </g>
    );
  }
  if (kind === "sweater") {
    return (
      <g>
        <path d={body} fill={cloth} />
        <path d="M102 186 Q120 204 138 186 L134 184 Q120 198 106 184 Z" fill={dark} />
        <path d="M60 222 Q66 240 64 260 M180 222 Q174 240 176 260" fill="none" stroke={dark} strokeWidth="2" />
        <path d="M100 216 L104 224 M110 214 L114 222 M120 213 L124 221 M130 214 L134 222 M140 216 L144 224" stroke={dark} strokeWidth="1.6" opacity=".6" />
      </g>
    );
  }
  if (kind === "shirt") {
    return (
      <g>
        <path d={body} fill={cloth} />
        <path d="M104 186 L120 206 L136 186 L130 182 L120 196 L110 182 Z" fill={skin} />
        <path d="M104 186 L96 200 L114 204 L120 206 Z M136 186 L144 200 L126 204 L120 206 Z" fill={light ? "#fbf6ec" : shadeLite(cloth)} stroke={dark} strokeWidth="1.2" />
        <path d="M120 206 L120 260" stroke={dark} strokeWidth="1.4" />
        <circle cx="120" cy="222" r="1.8" fill={dark} />
        <circle cx="120" cy="240" r="1.8" fill={dark} />
      </g>
    );
  }
  // blazer over a white top, with the lotus badge
  return (
    <g>
      <path d={body} fill={cloth} />
      <path d="M104 186 L120 232 L136 186 Z" fill="#fbf6ec" />
      <path d="M104 186 L92 200 L104 214 L98 222 L118 258 L120 232 Z" fill={dark} />
      <path d="M136 186 L148 200 L136 214 L142 222 L122 258 L120 232 Z" fill={dark} />
      <path d="M104 186 L92 200 L104 214 L98 222 L118 258" fill="none" stroke={trim} strokeWidth="1.4" opacity=".75" />
      <path d="M136 186 L148 200 L136 214 L142 222 L122 258" fill="none" stroke={trim} strokeWidth="1.4" opacity=".75" />
      <g transform="translate(168 226)" fill={trim} opacity=".9">
        <path d="M0 -8 C4 -3 4 2 0 5 C-4 2 -4 -3 0 -8 Z" />
        <path d="M-2 4 C-9 3 -11 -3 -10 -5 C-6 -4 -3 0 -2 4 Z" />
        <path d="M2 4 C9 3 11 -3 10 -5 C6 -4 3 0 2 4 Z" />
      </g>
    </g>
  );
}
const shadeLite = (hex: string) => shade(hex, 0.25);

function BackHair({ style, hair, dark }: { style: string; hair: string; dark: string }) {
  switch (style) {
    case "braids": {
      const cols = [62, 72, 82, 92, 148, 158, 168, 178];
      return (
        <g>
          <path d="M68 96 C60 50 180 50 172 96 L178 150 L62 150 Z" fill={hair} />
          {cols.map((x, c) => (
            <g key={x}>
              {Array.from({ length: 13 }, (_, k) => (
                <ellipse key={k} cx={x + ((k % 2) - 0.5) * 2} cy={96 + k * 11 + (c % 2) * 4} rx="5.5" ry="6.5" fill={hair} stroke={dark} strokeWidth="1.3" />
              ))}
            </g>
          ))}
        </g>
      );
    }
    case "long":
      return <path d="M70 90 C56 40 184 40 170 90 C178 140 186 200 178 236 C150 244 90 244 62 236 C54 200 62 140 70 90 Z" fill={hair} stroke={dark} strokeWidth="1.5" />;
    case "curls":
      return (
        <g fill={hair} stroke={dark} strokeWidth="1.4">
          {[[64, 100], [58, 124], [60, 150], [64, 176], [70, 200], [176, 100], [182, 124], [180, 150], [176, 176], [170, 200], [74, 214], [166, 214], [120, 62], [92, 64], [148, 64], [76, 78], [164, 78]].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={k > 11 ? 22 : 15} />
          ))}
        </g>
      );
    case "bob":
      return <path d="M68 92 C56 42 184 42 172 92 C178 120 180 146 172 162 C150 168 90 168 68 162 C60 146 62 120 68 92 Z" fill={hair} stroke={dark} strokeWidth="1.5" />;
    case "afro":
      return (
        <g fill={hair} stroke={dark} strokeWidth="1.2">
          {Array.from({ length: 22 }, (_, k) => {
            const a = (Math.PI * (k + 0.5)) / 22 + Math.PI;
            return <circle key={k} cx={120 + Math.cos(a) * 58} cy={98 + Math.sin(a) * 52} r="17" />;
          })}
          <ellipse cx="120" cy="82" rx="56" ry="40" stroke="none" />
        </g>
      );
    case "locs":
      return (
        <g fill={hair} stroke={dark} strokeWidth="1.2">
          {[66, 76, 86, 154, 164, 174].map((x) => <rect key={x} x={x - 5} y="84" width="10" height="92" rx="5" />)}
        </g>
      );
    case "bun":
      return <circle cx="120" cy="44" r="22" fill={hair} stroke={dark} strokeWidth="1.5" />;
    default:
      return null;
  }
}

function FrontHair({ style, hair, dark, light }: { style: string; hair: string; dark: string; light: string }) {
  // A cap of hair that follows the top of the head, shared by most styles.
  const cap = "M68 112 C56 36 184 36 172 112 C168 92 160 80 146 74 C130 86 102 90 82 92 C76 98 71 104 68 112 Z";
  const shine = <path d="M92 62 Q120 52 148 62" fill="none" stroke={light} strokeWidth="3" strokeLinecap="round" opacity=".55" />;
  switch (style) {
    case "braids":
      return (
        <g>
          <path d={cap} fill={hair} />
          <path d="M70 102 C74 80 96 66 126 68 C108 74 96 84 90 98 Z" fill={dark} opacity=".5" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
            <ellipse key={k} cx={74 - k * 1.2} cy={112 + k * 11} rx="5" ry="6" fill={hair} stroke={dark} strokeWidth="1.2" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
            <ellipse key={`r${k}`} cx={166 + k * 1.2} cy={112 + k * 11} rx="5" ry="6" fill={hair} stroke={dark} strokeWidth="1.2" />
          ))}
          {shine}
        </g>
      );
    case "long":
      return (
        <g>
          <path d={cap} fill={hair} />
          <path d="M70 104 C74 78 92 66 122 66 C110 80 104 92 100 106 C96 92 86 88 70 104 Z" fill={hair} stroke={dark} strokeWidth="1.2" />
          <path d="M122 66 C150 66 168 80 170 104 C160 90 146 84 136 94 C134 84 130 74 122 66 Z" fill={hair} stroke={dark} strokeWidth="1.2" />
          <path d="M70 104 C66 140 70 170 76 196 L84 196 C78 160 78 130 82 108 Z M170 104 C174 140 170 170 164 196 L156 196 C162 160 162 130 158 108 Z" fill={hair} />
          
        </g>
      );
    case "curls":
      return (
        <g fill={hair} stroke={dark} strokeWidth="1.3">
          <path d={cap} stroke="none" />
          {[[78, 88, 11], [92, 76, 12], [108, 72, 12], [124, 72, 12], [140, 74, 12], [154, 82, 11], [164, 94, 10], [74, 102, 9]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} />)}
        </g>
      );
    case "bun":
      return (
        <g>
          <path d={cap} fill={hair} />
          <path d="M76 100 C80 84 96 74 120 74 C144 74 160 84 164 100" fill="none" stroke={dark} strokeWidth="1.4" />
          <path d="M74 104 Q70 122 76 134" fill="none" stroke={hair} strokeWidth="3" strokeLinecap="round" />
          <path d="M166 104 Q170 122 164 134" fill="none" stroke={hair} strokeWidth="3" strokeLinecap="round" />
          {shine}
        </g>
      );
    case "bob":
      return (
        <g>
          <path d={cap} fill={hair} />
          <path d="M72 100 C76 76 98 66 120 66 C142 66 164 76 168 100 L164 98 L152 92 L140 98 L128 90 L116 98 L104 90 L92 98 L80 92 Z" fill={hair} stroke={dark} strokeWidth="1.2" />
          {shine}
        </g>
      );
    case "afro":
      return (
        <g fill={hair} stroke={dark} strokeWidth="1.1">
          {[[80, 86], [94, 74], [110, 68], [126, 68], [142, 72], [156, 82], [166, 96], [74, 98]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="12" />)}
        </g>
      );
    case "short-curls":
      return (
        <g fill={hair} stroke={dark} strokeWidth="1.1">
          <path d="M70 104 C62 50 178 50 170 104 C162 88 146 82 120 82 C94 82 78 88 70 104 Z" stroke="none" />
          {[[78, 90], [86, 76], [98, 66], [112, 62], [126, 62], [140, 66], [152, 74], [160, 86], [166, 98], [74, 100], [104, 78], [120, 74], [136, 78]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="9" />)}
        </g>
      );
    case "locs":
      return (
        <g>
          <path d={cap} fill={hair} />
          {[[84, 70], [98, 66], [112, 64], [126, 64], [140, 66], [154, 70]].map(([x, y], k) => (
            <rect key={k} x={x - 5} y={y} width="10" height={k % 2 ? 34 : 28} rx="5" fill={hair} stroke={dark} strokeWidth="1.1" />
          ))}
        </g>
      );
    case "fade":
      return (
        <g>
          <path d="M70 106 C60 44 180 44 170 106 C166 88 156 80 120 82 C84 80 74 88 70 106 Z" fill={hair} />
          <path d="M72 104 C70 96 72 90 76 86 M168 104 C170 96 168 90 164 86" fill="none" stroke={dark} strokeWidth="5" opacity=".55" />
          <path d="M84 72 Q104 60 130 62 Q150 64 160 76" fill="none" stroke={light} strokeWidth="2" opacity=".5" />
        </g>
      );
    case "swept":
    default:
      return (
        <g>
          <path d={cap} fill={hair} />
          <path d="M70 104 C70 70 100 56 140 60 C162 64 172 82 170 104 L160 92 L156 104 L146 90 L140 102 L128 86 L120 100 L110 84 L96 98 L90 86 Z" fill={hair} stroke={dark} strokeWidth="1.2" />
          {shine}
        </g>
      );
  }
}

function Extras({ expression }: { expression: Expression }) {
  switch (expression) {
    case "celebrating":
      return (
        <g className="av-sparkle">
          {[[30, 60, "#d9c08f"], [206, 50, "#a9d1f0"], [24, 150, "#a9d1f0"], [214, 140, "#d9c08f"], [200, 96, "#fbf6ec"]].map(([x, y, c], k) => (
            <path key={k} d={`M${x} ${Number(y) - 9} L${Number(x) + 3} ${Number(y) - 3} L${Number(x) + 9} ${y} L${Number(x) + 3} ${Number(y) + 3} L${x} ${Number(y) + 9} L${Number(x) - 3} ${Number(y) + 3} L${Number(x) - 9} ${y} L${Number(x) - 3} ${Number(y) - 3} Z`} fill={String(c)} />
          ))}
        </g>
      );
    case "thinking":
      return (
        <g fill="#cfe4f4">
          <circle cx="182" cy="74" r="4" opacity=".7" />
          <circle cx="194" cy="58" r="6" opacity=".8" />
          <circle cx="210" cy="38" r="9" />
        </g>
      );
    case "surprised":
      return <g stroke="#d9c08f" strokeWidth="3" strokeLinecap="round"><path d="M186 58 L196 46 M192 72 L208 66 M54 58 L44 46 M48 72 L32 66" /></g>;
    case "curious":
      return <text x="184" y="66" fontSize="30" fontWeight="700" fill="#d9c08f" fontFamily="serif">?</text>;
    case "listening":
      return <g fill="none" stroke="#a9d1f0" strokeWidth="2.5" strokeLinecap="round"><path d="M182 104 Q188 114 182 124" /><path d="M190 98 Q200 114 190 130" /></g>;
    case "teaching":
      return (
        <g transform="translate(188 52)">
          <circle r="13" fill="#d9c08f" opacity=".25" />
          <path d="M0 -8 C6 -8 9 -3 7 2 C6 4 4 5 4 8 L-4 8 C-4 5 -6 4 -7 2 C-9 -3 -6 -8 0 -8 Z" fill="#f6d77a" />
          <rect x="-3.5" y="9" width="7" height="3" rx="1" fill="#fbf6ec" />
        </g>
      );
    case "encouraging":
      return <path d="M196 70 C196 62 206 60 208 68 C210 60 220 62 220 70 C220 80 208 86 208 88 C208 86 196 80 196 70 Z" fill="#6fa8dc" />;
    case "laughing":
      return <g stroke="#fbf6ec" strokeWidth="2.5" strokeLinecap="round" opacity=".8"><path d="M50 70 L58 78 M44 88 L54 90 M190 70 L182 78 M196 88 L186 90" /></g>;
    default:
      return null;
  }
}
