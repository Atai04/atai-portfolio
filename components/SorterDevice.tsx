"use client";

import { easeInOut, easeOut, lerp, range, windowed } from "@/hooks/useScrollProgress";
import type { CinematicContent } from "@/lib/cinematic";

type Props = {
  p: number;
  labels: CinematicContent["parts"];
  hud: CinematicContent["hud"];
};

type PartKey = "base" | "disc" | "hopper" | "stepper" | "servo" | "mast" | "camera" | "hall";

/** Scroll windows in which each part flies in, plus its exploded offset. */
const PARTS: Record<PartKey, { win: [number, number]; dx: number; dy: number; rot: number; anchor: [number, number] }> = {
  base: { win: [0.1, 0.22], dx: 0, dy: 240, rot: 0, anchor: [400, 384] },
  disc: { win: [0.13, 0.25], dx: -300, dy: -40, rot: -16, anchor: [400, 384] },
  hopper: { win: [0.16, 0.28], dx: 30, dy: -300, rot: 14, anchor: [400, 372] },
  stepper: { win: [0.18, 0.31], dx: 280, dy: 150, rot: 28, anchor: [600, 352] },
  servo: { win: [0.2, 0.33], dx: -320, dy: 150, rot: -32, anchor: [200, 352] },
  mast: { win: [0.22, 0.34], dx: 260, dy: -220, rot: 12, anchor: [658, 384] },
  camera: { win: [0.25, 0.38], dx: -260, dy: -260, rot: -28, anchor: [400, 140] },
  hall: { win: [0.27, 0.39], dx: 320, dy: -60, rot: 40, anchor: [586, 400] },
};

const BIN_COLORS = ["#FFB020", "#60A5FA", "#A1A1AA", "#34D399"];

const WIRES = [
  { d: "M434 128 H644 V330 H634", color: "#FFB020", win: [0.42, 0.5] as [number, number] },
  { d: "M366 130 H190 V334", color: "#34D399", win: [0.44, 0.52] as [number, number] },
  { d: "M434 150 H628 V404 H594", color: "#60A5FA", win: [0.46, 0.54] as [number, number] },
  { d: "M658 386 V420 H572", color: "#F87171", win: [0.48, 0.56] as [number, number] },
];

/** Deterministic pseudo-random so SSR and client render identically. */
const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

function partState(p: number, key: PartKey) {
  const part = PARTS[key];
  const t = easeInOut(range(p, part.win[0], part.win[1]));
  const raw = range(p, part.win[0], part.win[1]);
  const [cx, cy] = part.anchor;
  const transform = `translate(${part.dx * (1 - t)} ${part.dy * (1 - t)}) rotate(${part.rot * (1 - t)} ${cx} ${cy})`;
  return { t, raw, transform, opacity: lerp(0.28, 1, t) };
}

function Sparks({ p, keyName, seed }: { p: number; keyName: PartKey; seed: number }) {
  const raw = range(p, PARTS[keyName].win[0], PARTS[keyName].win[1]);
  if (raw < 0.82 || raw >= 1) return null;
  const k = (raw - 0.82) / 0.18;
  const [ax, ay] = PARTS[keyName].anchor;
  return (
    <g>
      {Array.from({ length: 9 }).map((_, i) => {
        const angle = rand(seed + i) * Math.PI * 2;
        const dist = 14 + rand(seed + i * 7) * 46;
        return (
          <circle
            key={i}
            cx={ax + Math.cos(angle) * dist * k}
            cy={ay + Math.sin(angle) * dist * k}
            r={1.2 + rand(seed + i * 3) * 1.6}
            fill={i % 3 === 0 ? "#FFFFFF" : "#FFB020"}
            opacity={1 - k}
          />
        );
      })}
    </g>
  );
}

export default function SorterDevice({ p, labels, hud }: Props) {
  const base = partState(p, "base");
  const disc = partState(p, "disc");
  const hopper = partState(p, "hopper");
  const stepper = partState(p, "stepper");
  const servo = partState(p, "servo");
  const mast = partState(p, "mast");
  const camera = partState(p, "camera");
  const hall = partState(p, "hall");

  const assembled = range(p, 0.1, 0.39);
  const blueprint = 1 - easeOut(range(p, 0.08, 0.4));
  const annotate = windowed(p, 0.27, 0.6, 0.04);

  // Chapter IV — intelligence
  const power = range(p, 0.58, 0.62);
  const ledsOn = range(p, 0.52, 0.6);
  const bottleDrop = easeOut(range(p, 0.62, 0.67));
  const scan = range(p, 0.66, 0.71);
  const request = windowed(p, 0.67, 0.82, 0.02);
  const classified = range(p, 0.705, 0.72);
  const discTurn = easeInOut(range(p, 0.72, 0.76));
  const lidOpen = easeInOut(range(p, 0.75, 0.77)) * (1 - easeInOut(range(p, 0.795, 0.83)));
  const bottleFall = easeInOut(range(p, 0.765, 0.795));
  const binGlow = range(p, 0.785, 0.81);
  const finale = easeOut(range(p, 0.82, 0.95));

  // Scene "camera" moves
  const zoomIV = windowed(p, 0.6, 0.82, 0.05);
  const scale = lerp(0.9, 1, easeOut(assembled)) + 0.12 * easeInOut(zoomIV) - 0.02 * finale;
  const shiftY = -36 * easeInOut(zoomIV);

  const slotAngle = lerp(Math.PI / 2, Math.PI, discTurn);
  const slotX = 400 + Math.cos(slotAngle) * 150;
  const slotY = 384 + Math.sin(slotAngle) * 14;

  const bottleY = lerp(-120, 300, bottleDrop) + 110 * bottleFall;
  const bottleX = lerp(400, 250, bottleFall);
  const bottleOpacity = Math.min(range(p, 0.62, 0.63), 1 - range(p, 0.785, 0.8));

  const flapAngle = lerp(0, 72, lidOpen);
  const servoArm = lerp(-30, 40, lidOpen);

  return (
    <svg
      viewBox="0 0 800 640"
      className="w-full h-full overflow-visible"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="AI-Powered Smart Waste Sorter — ESP32-CAM, NEMA 17 stepper, servo and Hall-effect sensor assembling as you scroll"
    >
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262d38" />
          <stop offset="1" stopColor="#11151b" />
        </linearGradient>
        <linearGradient id="metalLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a4350" />
          <stop offset="1" stopColor="#1a1f27" />
        </linearGradient>
        <linearGradient id="pcb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14533d" />
          <stop offset="1" stopColor="#0a2a20" />
        </linearGradient>
        <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4D6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFB020" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="bloom" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFB020" stopOpacity="0.35" />
          <stop offset="0.6" stopColor="#FFB020" stopOpacity="0.06" />
          <stop offset="1" stopColor="#FFB020" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="underglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#34D399" stopOpacity="0.45" />
          <stop offset="1" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
        <pattern id="bp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#1c2430" strokeWidth="1" />
        </pattern>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Blueprint backdrop */}
      <g opacity={0.25 + blueprint * 0.75}>
        <rect x="-400" y="-200" width="1600" height="1040" fill="url(#bp-grid)" />
        <circle cx="400" cy="340" r="250" fill="none" stroke="#1f2a36" strokeDasharray="4 8" />
        <line x1="400" y1="40" x2="400" y2="620" stroke="#1f2a36" strokeDasharray="2 10" />
        <line x1="60" y1="384" x2="740" y2="384" stroke="#1f2a36" strokeDasharray="2 10" />
      </g>

      <g transform={`translate(400 340) scale(${scale}) translate(-400 ${-340 + shiftY})`}>
        {/* Bloom + floor */}
        <ellipse cx="400" cy="400" rx="420" ry="260" fill="url(#bloom)" opacity={power * 0.35 + finale * 0.65} />
        <ellipse cx="400" cy="592" rx="300" ry="16" fill="#000" opacity={0.55 * base.t} />
        <ellipse cx="400" cy="590" rx="330" ry="26" fill="url(#underglow)" opacity={finale * 0.9 + binGlow * 0.2} />

        {/* Mast (behind everything) */}
        <g transform={mast.transform} opacity={mast.opacity}>
          <rect x="604" y="398" width="66" height="10" rx="3" fill="#2a313b" />
          <rect x="652" y="108" width="12" height="292" rx="3" fill="url(#metalLight)" stroke="#3b4451" strokeWidth="0.8" />
          <rect x="392" y="102" width="272" height="12" rx="3" fill="url(#metalLight)" stroke="#3b4451" strokeWidth="0.8" />
          <rect x="392" y="112" width="16" height="8" fill="#2a313b" />
        </g>

        {/* Cabinet */}
        <g transform={base.transform} opacity={base.opacity}>
          <rect x="190" y="384" width="420" height="196" rx="16" fill="url(#metal)" stroke="#2f3742" />
          <rect x="196" y="388" width="408" height="2" fill="#4a5361" opacity="0.5" />
          <rect x="230" y="400" width="340" height="12" rx="6" fill="#0b0e12" stroke="#222831" />
          {Array.from({ length: 8 }).map((_, i) => {
            const lit = ledsOn * 8 > i + 0.5;
            const color = finale > 0.2 ? "#34D399" : "#FFB020";
            return (
              <circle
                key={i}
                cx={250 + i * 43}
                cy={406}
                r={3}
                fill={lit ? color : "#2a3038"}
                filter={lit ? "url(#glow)" : undefined}
              />
            );
          })}
          {labels.bins.map((label, i) => {
            const x = 208 + i * 100;
            const glow = i === 0 ? binGlow : 0;
            return (
              <g key={label}>
                <rect x={x} y={424} width={84} height={140} rx={8} fill="#0a0d11" stroke="#262c35" />
                <rect
                  x={x + 4}
                  y={428}
                  width={76}
                  height={132}
                  rx={6}
                  fill={BIN_COLORS[i]}
                  opacity={glow * 0.22 + finale * 0.06}
                />
                <rect x={x + 10} y={436} width={64} height={4} rx={2} fill={BIN_COLORS[i]} opacity={0.5 + glow * 0.5} />
                <text
                  x={x + 42}
                  y={550}
                  textAnchor="middle"
                  fontFamily="var(--font-jetbrains-mono)"
                  fontSize="10"
                  letterSpacing="1.5"
                  fill={glow > 0.5 ? BIN_COLORS[i] : "#8891A0"}
                >
                  {label}
                </text>
              </g>
            );
          })}
          {[
            [202, 396],
            [598, 396],
            [202, 568],
            [598, 568],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#3a424e" />
          ))}
        </g>
        <Sparks p={p} keyName="base" seed={11} />

        {/* Rotating disc */}
        <g transform={disc.transform} opacity={disc.opacity}>
          <ellipse cx="400" cy="386" rx="216" ry="25" fill="#0f1217" />
          <ellipse cx="400" cy="382" rx="214" ry="24" fill="#202630" stroke="#3a4350" />
          <ellipse cx="400" cy="382" rx="194" ry="18" fill="#161a21" />
          <ellipse cx={slotX} cy={slotY - 2} rx="26" ry="5" fill="#040506" stroke="#FFB020" strokeOpacity={0.3 + power * 0.5} />
          <ellipse cx="400" cy="380" rx="20" ry="5" fill="#2e3540" />
        </g>
        <Sparks p={p} keyName="disc" seed={23} />

        {/* Stepper motor + belt */}
        <g transform={stepper.transform} opacity={stepper.opacity}>
          <path d="M572 366 Q490 396 420 384" fill="none" stroke="#3a424e" strokeWidth="3" />
          <polygon points="566,326 580,314 648,314 634,326" fill="#3b4451" />
          <polygon points="634,326 648,314 648,366 634,378" fill="#1b2028" />
          <rect x="566" y="326" width="68" height="52" rx="5" fill="url(#metalLight)" stroke="#4a5361" strokeWidth="0.8" />
          <circle cx="600" cy="352" r="10" fill="#0c0f13" stroke="#5b6472" />
          <circle cx="600" cy="352" r="3" fill="#8891A0" />
          {[
            [572, 332],
            [628, 332],
            [572, 372],
            [628, 372],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" fill="#59626f" />
          ))}
        </g>
        <Sparks p={p} keyName="stepper" seed={37} />

        {/* Hopper + servo flap */}
        <g transform={hopper.transform} opacity={hopper.opacity}>
          <polygon points="300,240 500,240 456,370 344,370" fill="#9fb4cc" fillOpacity="0.05" stroke="#4d5766" strokeWidth="1.5" />
          <ellipse cx="400" cy="240" rx="100" ry="10" fill="#0f1318" fillOpacity="0.6" stroke="#5a6475" strokeWidth="1.5" />
          <line x1="318" y1="252" x2="352" y2="352" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="6" />
          <line
            x1="344"
            y1="370"
            x2={344 + Math.cos((flapAngle * Math.PI) / 180) * 112}
            y2={370 + Math.sin((flapAngle * Math.PI) / 180) * 112}
            stroke="#8891A0"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <Sparks p={p} keyName="hopper" seed={41} />

        {/* Servo */}
        <g transform={servo.transform} opacity={servo.opacity}>
          <rect x="160" y="346" width="80" height="8" rx="2" fill="#1e3a8a" />
          <rect x="168" y="334" width="64" height="36" rx="5" fill="#1e40af" stroke="#3b82f6" strokeOpacity="0.6" />
          <line
            x1="214"
            y1="334"
            x2={214 + Math.cos((servoArm * Math.PI) / 180) * 36}
            y2={334 + Math.sin((servoArm * Math.PI) / 180) * 36}
            stroke="#E5E7EB"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="214" cy="334" r="6" fill="#E5E7EB" />
        </g>
        <Sparks p={p} keyName="servo" seed={53} />

        {/* Hall-effect sensor */}
        <g transform={hall.transform} opacity={hall.opacity}>
          <rect x="578" y="395" width="16" height="11" rx="1.5" fill="#0b0d10" stroke="#59626f" />
          {[582, 586, 590].map((x) => (
            <line key={x} x1={x} y1="406" x2={x} y2="414" stroke="#9ca3af" strokeWidth="1" />
          ))}
          <circle cx="586" cy="400" r="1.6" fill={power > 0.5 ? "#34D399" : "#3a424e"} />
        </g>
        <Sparks p={p} keyName="hall" seed={67} />

        {/* Wires */}
        {WIRES.map((wire) => {
          const t = easeInOut(range(p, wire.win[0], wire.win[1]));
          return (
            <path
              key={wire.d}
              d={wire.d}
              pathLength={1}
              fill="none"
              stroke={wire.color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1"
              strokeDashoffset={1 - t}
              opacity={t > 0 ? 0.9 : 0}
              filter={power > 0.5 ? "url(#glow)" : undefined}
            />
          );
        })}

        {/* Camera light cone */}
        <polygon points="388,168 412,168 486,250 314,250" fill="url(#cone)" opacity={power * (0.55 + 0.45 * finale)} />

        {/* ESP32-CAM */}
        <g transform={camera.transform} opacity={camera.opacity}>
          <rect x="366" y="116" width="68" height="52" rx="4" fill="url(#pcb)" stroke="#1f7a5a" />
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={i} cx={372 + i * 8} cy={121} r="1.4" fill="#d4b26a" />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={`b${i}`} cx={372 + i * 8} cy={163} r="1.4" fill="#d4b26a" />
          ))}
          <rect x="385" y="126" width="30" height="30" rx="3" fill="#0b0d10" stroke="#30363f" />
          <circle cx="400" cy="141" r="10" fill="#111827" stroke="#4b5563" />
          <circle cx="400" cy="141" r="5" fill={power > 0.5 ? "#1e3a5f" : "#1e293b"} />
          <circle cx="397" cy="138" r="1.6" fill="#ffffff" opacity="0.7" />
          <rect x="370" y="150" width="7" height="5" rx="1" fill={power > 0.5 ? "#FFF4D6" : "#3a424e"} filter={power > 0.5 ? "url(#glow)" : undefined} />
        </g>
        <Sparks p={p} keyName="camera" seed={79} />

        {/* Bottle */}
        {bottleOpacity > 0 && (
          <g transform={`translate(${bottleX} ${bottleY}) rotate(${lerp(-18, 0, bottleDrop) + 40 * bottleFall})`} opacity={bottleOpacity}>
            <rect x="-11" y="-28" width="22" height="46" rx="7" fill="#7dd3fc" fillOpacity="0.28" stroke="#7dd3fc" strokeWidth="1.2" />
            <rect x="-5" y="-38" width="10" height="11" rx="2" fill="#7dd3fc" fillOpacity="0.28" stroke="#7dd3fc" strokeWidth="1.2" />
            <rect x="-6.5" y="-44" width="13" height="7" rx="1.5" fill="#34D399" />
            <rect x="-11" y="-10" width="22" height="10" fill="#FFB020" fillOpacity="0.55" />
          </g>
        )}

        {/* Scan line */}
        {scan > 0 && scan < 1 && (
          <line
            x1="318"
            x2="482"
            y1={lerp(250, 340, scan)}
            y2={lerp(250, 340, scan)}
            stroke="#FFB020"
            strokeWidth="2"
            filter="url(#glow)"
            opacity={Math.sin(scan * Math.PI)}
          />
        )}

        {/* Classification HUD */}
        <g opacity={classified * (1 - range(p, 0.77, 0.79))}>
          <path d="M372 252 h-8 v10 M428 252 h8 v10 M372 322 h-8 v-10 M428 322 h8 v-10" fill="none" stroke="#FFB020" strokeWidth="1.5" />
          <rect x="442" y="262" width="166" height="26" rx="4" fill="#0A0C10" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="452" y="279" fontFamily="var(--font-jetbrains-mono)" fontSize="11" fill="#FFB020">
            {hud.classification}: {labels.bins[0]}
          </text>
        </g>
        <g opacity={request}>
          <text x="446" y="182" fontFamily="var(--font-jetbrains-mono)" fontSize="10" fill="#34D399">
            {hud.request} → 200 OK
          </text>
        </g>

        {/* Blueprint annotations */}
        <g opacity={annotate} fontFamily="var(--font-jetbrains-mono)" fontSize="10" letterSpacing="1.5" fill="#8891A0">
          <line x1="366" y1="130" x2="300" y2="96" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="220" y="92" fill="#FFB020">{labels.camera}</text>
          <line x1="634" y1="340" x2="700" y2="300" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="704" y="298" fill="#FFB020">{labels.stepper}</text>
          <line x1="168" y1="352" x2="110" y2="320" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="60" y="316" fill="#FFB020">{labels.servo}</text>
          <line x1="594" y1="410" x2="700" y2="452" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="704" y="456" fill="#FFB020">{labels.hall}</text>
          <line x1="300" y1="246" x2="236" y2="214" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="170" y="210" fill="#FFB020">{labels.hopper}</text>
        </g>
      </g>
    </svg>
  );
}
