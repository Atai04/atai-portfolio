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
  base: { win: [0.1, 0.22], dx: 0, dy: 240, rot: 0, anchor: [400, 445] },
  disc: { win: [0.13, 0.25], dx: -280, dy: -40, rot: -16, anchor: [400, 438] },
  hopper: { win: [0.16, 0.28], dx: 30, dy: -300, rot: 14, anchor: [400, 310] },
  stepper: { win: [0.18, 0.31], dx: 280, dy: 150, rot: 28, anchor: [628, 430] },
  servo: { win: [0.2, 0.33], dx: -320, dy: 140, rot: -32, anchor: [200, 344] },
  mast: { win: [0.22, 0.34], dx: 260, dy: -220, rot: 12, anchor: [668, 430] },
  camera: { win: [0.25, 0.38], dx: -260, dy: -260, rot: -28, anchor: [400, 140] },
  hall: { win: [0.27, 0.39], dx: 320, dy: -60, rot: 40, anchor: [400, 566] },
};

// Circular 4-compartment drum geometry (90° pie wedges)
const CX = 400;
const CY = 438;
const RX = 188;
const RY = 56;
const DRUM_H = 104;

// Sector layout at rot = 0 (HOME):
// METAL is at +90° (front, aligned with Hall sensor & drop chute)
// PLASTIC is at 0° (right) -> rotating +90° brings PLASTIC directly under the hopper!
const SECTORS = [
  { binIdx: 2, baseAngle: Math.PI / 2, color: "#A1A1AA", isHome: true }, // METAL (front at home)
  { binIdx: 0, baseAngle: 0, color: "#FFB020", isHome: false }, // PLASTIC (rotates +90° to front)
  { binIdx: 1, baseAngle: -Math.PI / 2, color: "#60A5FA", isHome: false }, // PAPER (back at home)
  { binIdx: 3, baseAngle: Math.PI, color: "#34D399", isHome: false }, // OTHER (left at home)
] as const;

const WIRES = [
  { d: "M434 128 H654 V408 H644", color: "#FFB020", win: [0.42, 0.5] as [number, number] },
  { d: "M366 130 H190 V326", color: "#34D399", win: [0.44, 0.52] as [number, number] },
  { d: "M434 150 H636 V566 H414", color: "#60A5FA", win: [0.46, 0.54] as [number, number] },
  { d: "M668 452 V492 H584", color: "#F87171", win: [0.48, 0.56] as [number, number] },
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

/** Normalizes angle into [-PI, PI]. */
const normAngle = (a: number) => {
  let x = ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  if (x < -Math.PI) x += 2 * Math.PI;
  return x;
};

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

  // Chapter IV — intelligence & 90° carousel rotation (HOME: METAL -> rotates 90° -> PLASTIC -> flap opens -> drops!)
  const power = range(p, 0.58, 0.62);
  const ledsOn = range(p, 0.52, 0.6);
  const bottleDrop = easeOut(range(p, 0.62, 0.665));
  const scan = range(p, 0.66, 0.705);
  const request = windowed(p, 0.67, 0.82, 0.02);
  const classified = range(p, 0.7, 0.715);
  const drumTurn = easeInOut(range(p, 0.715, 0.755)); // 0 -> 1 rotates drum +90° (METAL -> PLASTIC)
  const lidOpen = easeInOut(range(p, 0.755, 0.775)) * (1 - easeInOut(range(p, 0.8, 0.835)));
  const bottleFall = easeInOut(range(p, 0.77, 0.805));
  const binGlow = range(p, 0.79, 0.815);
  const finale = easeOut(range(p, 0.82, 0.95));

  // Scene "camera" moves
  const zoomIV = windowed(p, 0.6, 0.82, 0.05);
  const scale = lerp(0.9, 1, easeOut(assembled)) + 0.1 * easeInOut(zoomIV) - 0.02 * finale;
  const shiftY = -28 * easeInOut(zoomIV);

  // Carousel rotation in radians: starts at 0 (METAL at front/home), rotates +PI/2 to bring PLASTIC to front
  const drumRot = drumTurn * (Math.PI / 2);

  // Bottle falls into hopper, then straight down into the front compartment (PLASTIC) once flap opens
  const bottleY = lerp(-110, 298, bottleDrop) + 165 * bottleFall;
  const bottleX = CX;
  const bottleOpacity = Math.min(range(p, 0.62, 0.63), 1 - range(p, 0.795, 0.81));

  const flapAngle = lerp(0, 74, lidOpen);
  const servoArm = lerp(-30, 42, lidOpen);

  // Compute 4 rotating 90° pie wedges
  const sectorGeoms = SECTORS.map((s) => {
    const mid = s.baseAngle + drumRot;
    const a0 = mid - Math.PI / 4;
    const a1 = mid + Math.PI / 4;
    const x0 = CX + RX * Math.cos(a0);
    const y0 = CY + RY * Math.sin(a0);
    const x1 = CX + RX * Math.cos(a1);
    const y1 = CY + RY * Math.sin(a1);
    const path = `M ${CX} ${CY} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${RX} ${RY} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;

    // Rim arc for colored indicator strip
    const rxIn = RX - 8;
    const ryIn = RY - 3;
    const ix0 = CX + rxIn * Math.cos(a0 + 0.06);
    const iy0 = CY + ryIn * Math.sin(a0 + 0.06);
    const ix1 = CX + rxIn * Math.cos(a1 - 0.06);
    const iy1 = CY + ryIn * Math.sin(a1 - 0.06);
    const rimArc = `M ${ix0.toFixed(1)} ${iy0.toFixed(1)} A ${rxIn} ${ryIn} 0 0 1 ${ix1.toFixed(1)} ${iy1.toFixed(1)}`;

    // Label position inside the triangular wedge
    const lx = CX + RX * 0.6 * Math.cos(mid);
    const ly = CY + RY * 0.62 * Math.sin(mid) + 3;
    const frontness = Math.sin(mid); // +1 at front, -1 at back

    const isPlastic = s.binIdx === 0;
    const activeGlow = isPlastic ? binGlow : 0;

    return {
      ...s,
      label: labels.bins[s.binIdx],
      mid,
      a0,
      x0,
      y0,
      path,
      rimArc,
      lx,
      ly,
      frontness,
      activeGlow,
    };
  });

  // Divider angles that sit on the visible front wall (sin(a) > 0)
  const frontSeams = sectorGeoms
    .map((s) => ({
      a: normAngle(s.a0),
      x: CX + RX * Math.cos(s.a0),
      yTop: CY + RY * Math.sin(s.a0),
      yBot: CY + DRUM_H + RY * Math.sin(s.a0),
    }))
    .filter((d) => d.a > 0.04 && d.a < Math.PI - 0.04);

  // Hall-effect magnet mounted on the METAL sector outer rim (aligned at front when rot = 0)
  const magnetAngle = Math.PI / 2 + drumRot;
  const magnetVisible = Math.sin(magnetAngle) > -0.1;
  const magnetX = CX + (RX + 2) * Math.cos(magnetAngle);
  const magnetY = CY + DRUM_H - 12 + RY * Math.sin(magnetAngle);
  const hallHomeAligned = drumTurn < 0.08;

  return (
    <svg
      viewBox="0 0 800 640"
      className="w-full h-full overflow-visible"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="AI-Powered Smart Waste Sorter — ESP32-CAM, rotating 4-compartment circular bin, NEMA 17 stepper, servo and Hall-effect sensor assembling as you scroll"
    >
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262d38" />
          <stop offset="1" stopColor="#11151b" />
        </linearGradient>
        <linearGradient id="drumWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0f1318" />
          <stop offset="0.28" stopColor="#1e2530" />
          <stop offset="0.52" stopColor="#2a3240" />
          <stop offset="0.78" stopColor="#181e27" />
          <stop offset="1" stopColor="#0c0f14" />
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
        <circle cx="400" cy="360" r="245" fill="none" stroke="#1f2a36" strokeDasharray="4 8" />
        <line x1="400" y1="40" x2="400" y2="620" stroke="#1f2a36" strokeDasharray="2 10" />
        <line x1="60" y1="438" x2="740" y2="438" stroke="#1f2a36" strokeDasharray="2 10" />
      </g>

      <g transform={`translate(400 340) scale(${scale}) translate(-400 ${-340 + shiftY})`}>
        {/* Bloom + floor shadow */}
        <ellipse cx="400" cy="430" rx="420" ry="260" fill="url(#bloom)" opacity={power * 0.35 + finale * 0.65} />
        <ellipse cx="400" cy="596" rx="250" ry="24" fill="#000" opacity={0.6 * base.t} />
        <ellipse cx="400" cy="590" rx="280" ry="34" fill="url(#underglow)" opacity={finale * 0.85 + binGlow * 0.25} />

        {/* Mast (behind everything) */}
        <g transform={mast.transform} opacity={mast.opacity}>
          <rect x="614" y="454" width="66" height="10" rx="3" fill="#2a313b" />
          <rect x="662" y="108" width="12" height="348" rx="3" fill="url(#metalLight)" stroke="#3b4451" strokeWidth="0.8" />
          <rect x="392" y="102" width="282" height="12" rx="3" fill="url(#metalLight)" stroke="#3b4451" strokeWidth="0.8" />
          <rect x="392" y="112" width="16" height="8" fill="#2a313b" />
        </g>

        {/* Stationary turntable pedestal + Rotating 4-Compartment Circular Drum */}
        <g transform={base.transform} opacity={base.opacity}>
          {/* Lower stationary ring / turntable track */}
          <ellipse cx={CX} cy={CY + DRUM_H + 10} rx={RX + 16} ry={RY + 6} fill="#0a0d12" stroke="#252c36" strokeWidth="1.2" />
          <ellipse cx={CX} cy={CY + DRUM_H + 4} rx={RX + 8} ry={RY + 3} fill="#141922" stroke="#313a47" strokeWidth="1" />

          {/* Status LED arc along front pedestal */}
          {Array.from({ length: 7 }).map((_, i) => {
            const a = lerp(Math.PI * 0.26, Math.PI * 0.74, i / 6);
            const lx = CX + (RX + 11) * Math.cos(a);
            const ly = CY + DRUM_H + 7 + (RY + 4) * Math.sin(a);
            const lit = ledsOn * 7 > i + 0.5;
            const color = finale > 0.2 ? "#34D399" : "#FFB020";
            return (
              <circle
                key={i}
                cx={lx}
                cy={ly}
                r={2.8}
                fill={lit ? color : "#2a3038"}
                filter={lit ? "url(#glow)" : undefined}
              />
            );
          })}

          {/* Cylindrical outer wall of the rotating drum */}
          <path
            d={`M ${CX - RX} ${CY} L ${CX - RX} ${CY + DRUM_H} A ${RX} ${RY} 0 0 0 ${CX + RX} ${CY + DRUM_H} L ${CX + RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX - RX} ${CY} Z`}
            fill="url(#drumWall)"
            stroke="#36404e"
            strokeWidth="1.2"
          />

          {/* Active front compartment ambient tint on front drum wall */}
          {binGlow > 0.01 && (
            <path
              d={`M ${CX - RX * 0.7} ${CY + RY * 0.7} L ${CX - RX * 0.7} ${CY + DRUM_H + RY * 0.7} A ${RX} ${RY} 0 0 0 ${CX + RX * 0.7} ${CY + DRUM_H + RY * 0.7} L ${CX + RX * 0.7} ${CY + RY * 0.7} A ${RX} ${RY} 0 0 1 ${CX - RX * 0.7} ${CY + RY * 0.7} Z`}
              fill="#FFB020"
              opacity={binGlow * 0.16}
            />
          )}

          {/* Rotating vertical seam lines between the 90° compartments */}
          {frontSeams.map((seam, idx) => (
            <line
              key={idx}
              x1={seam.x}
              y1={seam.yTop}
              x2={seam.x}
              y2={seam.yBot}
              stroke="#465162"
              strokeWidth="1.5"
              strokeOpacity="0.85"
            />
          ))}

          {/* Home magnet mounted on the METAL compartment rim */}
          {magnetVisible && (
            <g>
              <rect
                x={magnetX - 5}
                y={magnetY - 4}
                width={10}
                height={8}
                rx={2}
                fill={hallHomeAligned && power > 0.4 ? "#34D399" : "#94A3B8"}
                stroke="#0b0d10"
                strokeWidth="1"
              />
            </g>
          )}
        </g>
        <Sparks p={p} keyName="base" seed={11} />

        {/* Top 4-Slice Pie / 90° Triangular Compartment Divider Ring */}
        <g transform={disc.transform} opacity={disc.opacity}>
          {/* Outer top rim */}
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="#0c1016" stroke="#475262" strokeWidth="1.6" />

          {/* 4 Pie-slice (90° triangular) compartments */}
          {sectorGeoms.map((s) => (
            <g key={s.label}>
              <path
                d={s.path}
                fill={s.activeGlow > 0.05 ? s.color : "#10151d"}
                fillOpacity={s.activeGlow > 0.05 ? 0.14 + s.activeGlow * 0.24 : 0.92}
                stroke="#394352"
                strokeWidth="1.4"
              />
              {/* Colored outer arc accent per compartment */}
              <path
                d={s.rimArc}
                fill="none"
                stroke={s.color}
                strokeWidth={s.activeGlow > 0.2 ? 4 : 2.6}
                strokeLinecap="round"
                opacity={0.45 + Math.max(0, s.frontness) * 0.35 + s.activeGlow * 0.4}
                filter={s.activeGlow > 0.4 ? "url(#glow)" : undefined}
              />
              {/* Compartment label moving smoothly around the circle */}
              <text
                x={s.lx}
                y={s.ly}
                textAnchor="middle"
                fontFamily="var(--font-jetbrains-mono)"
                fontSize={s.frontness > 0.2 ? "10.5" : "9"}
                fontWeight={s.activeGlow > 0.3 || s.frontness > 0.5 ? "600" : "400"}
                letterSpacing="1.3"
                fill={s.activeGlow > 0.3 ? s.color : s.frontness > 0.3 ? "#E7EAEE" : "#778191"}
                opacity={lerp(0.55, 1, (s.frontness + 1) / 2)}
              >
                {s.label}
              </text>
            </g>
          ))}

          {/* Center spindle hub where all 4 triangular tips meet */}
          <ellipse cx={CX} cy={CY} rx="22" ry="7.5" fill="#232a35" stroke="#525d6e" strokeWidth="1.2" />
          <ellipse cx={CX} cy={CY} rx="8" ry="2.8" fill="#0b0e13" />

          {/* Stationary front drop-zone alignment tick */}
          <polygon
            points={`${CX - 6},${CY + RY + 9} ${CX + 6},${CY + RY + 9} ${CX},${CY + RY + 2}`}
            fill={binGlow > 0.3 ? "#FFB020" : "#64748B"}
          />
        </g>
        <Sparks p={p} keyName="disc" seed={23} />

        {/* NEMA 17 Stepper motor + drive belt coupled to the circular drum */}
        <g transform={stepper.transform} opacity={stepper.opacity}>
          <path d="M582 442 Q550 470 502 476" fill="none" stroke="#3a424e" strokeWidth="3.2" />
          <polygon points="582,404 596,392 664,392 650,404" fill="#3b4451" />
          <polygon points="650,404 664,392 664,444 650,456" fill="#1b2028" />
          <rect x="582" y="404" width="68" height="52" rx="5" fill="url(#metalLight)" stroke="#4a5361" strokeWidth="0.8" />
          <circle cx="616" cy="430" r="10" fill="#0c0f13" stroke="#5b6472" />
          {/* Rotating stepper shaft indicator */}
          <line
            x1="616"
            y1="430"
            x2={616 + Math.cos(drumTurn * Math.PI * 2) * 8}
            y2={430 + Math.sin(drumTurn * Math.PI * 2) * 8}
            stroke="#FFB020"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="616" cy="430" r="2.5" fill="#8891A0" />
          {[
            [588, 410],
            [644, 410],
            [588, 450],
            [644, 450],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" fill="#59626f" />
          ))}
        </g>
        <Sparks p={p} keyName="stepper" seed={37} />

        {/* Hopper + servo trapdoor positioned right above the front wedge */}
        <g transform={hopper.transform} opacity={hopper.opacity}>
          <polygon points="310,232 490,232 452,356 348,356" fill="#9fb4cc" fillOpacity="0.05" stroke="#4d5766" strokeWidth="1.5" />
          <ellipse cx="400" cy="232" rx="90" ry="10" fill="#0f1318" fillOpacity="0.6" stroke="#5a6475" strokeWidth="1.5" />
          <line x1="326" y1="244" x2="356" y2="340" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="6" />
          {/* Trapdoor / flap that opens after rotation completes */}
          <line
            x1="348"
            y1="356"
            x2={348 + Math.cos((flapAngle * Math.PI) / 180) * 104}
            y2={356 + Math.sin((flapAngle * Math.PI) / 180) * 104}
            stroke={lidOpen > 0.1 ? "#FFB020" : "#8891A0"}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <Sparks p={p} keyName="hopper" seed={41} />

        {/* Servo driving the hopper trapdoor */}
        <g transform={servo.transform} opacity={servo.opacity}>
          <rect x="160" y="338" width="80" height="8" rx="2" fill="#1e3a8a" />
          <rect x="168" y="326" width="64" height="36" rx="5" fill="#1e40af" stroke="#3b82f6" strokeOpacity="0.6" />
          <line
            x1="214"
            y1="326"
            x2={214 + Math.cos((servoArm * Math.PI) / 180) * 36}
            y2={326 + Math.sin((servoArm * Math.PI) / 180) * 36}
            stroke="#E5E7EB"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="214" cy="326" r="6" fill="#E5E7EB" />
        </g>
        <Sparks p={p} keyName="servo" seed={53} />

        {/* Hall-effect sensor at the front home position */}
        <g transform={hall.transform} opacity={hall.opacity}>
          <rect x="392" y="560" width="16" height="11" rx="1.5" fill="#0b0d10" stroke="#59626f" />
          {[396, 400, 404].map((x) => (
            <line key={x} x1={x} y1="571" x2={x} y2="579" stroke="#9ca3af" strokeWidth="1" />
          ))}
          <circle
            cx="400"
            cy="565"
            r="2"
            fill={power > 0.5 && hallHomeAligned ? "#34D399" : "#3a424e"}
            filter={power > 0.5 && hallHomeAligned ? "url(#glow)" : undefined}
          />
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
        <polygon points="388,168 412,168 480,242 320,242" fill="url(#cone)" opacity={power * (0.55 + 0.45 * finale)} />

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

        {/* Bottle dropping into hopper, then straight into front PLASTIC compartment */}
        {bottleOpacity > 0 && (
          <g transform={`translate(${bottleX} ${bottleY}) rotate(${lerp(-18, 0, bottleDrop) + 22 * bottleFall})`} opacity={bottleOpacity}>
            <rect x="-11" y="-28" width="22" height="46" rx="7" fill="#7dd3fc" fillOpacity="0.28" stroke="#7dd3fc" strokeWidth="1.2" />
            <rect x="-5" y="-38" width="10" height="11" rx="2" fill="#7dd3fc" fillOpacity="0.28" stroke="#7dd3fc" strokeWidth="1.2" />
            <rect x="-6.5" y="-44" width="13" height="7" rx="1.5" fill="#34D399" />
            <rect x="-11" y="-10" width="22" height="10" fill="#FFB020" fillOpacity="0.55" />
          </g>
        )}

        {/* Scan line */}
        {scan > 0 && scan < 1 && (
          <line
            x1="322"
            x2="478"
            y1={lerp(244, 332, scan)}
            y2={lerp(244, 332, scan)}
            stroke="#FFB020"
            strokeWidth="2"
            filter="url(#glow)"
            opacity={Math.sin(scan * Math.PI)}
          />
        )}

        {/* Classification HUD */}
        <g opacity={classified * (1 - range(p, 0.79, 0.81))}>
          <path d="M372 248 h-8 v10 M428 248 h8 v10 M372 318 h-8 v-10 M428 318 h8 v-10" fill="none" stroke="#FFB020" strokeWidth="1.5" />
          <rect x="442" y="256" width="168" height="26" rx="4" fill="#0A0C10" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="452" y="273" fontFamily="var(--font-jetbrains-mono)" fontSize="11" fill="#FFB020">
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
          <line x1="650" y1="418" x2="706" y2="386" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="710" y="384" fill="#FFB020">{labels.stepper}</text>
          <line x1="168" y1="344" x2="110" y2="314" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="60" y="310" fill="#FFB020">{labels.servo}</text>
          <line x1="408" y1="566" x2="478" y2="594" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="484" y="598" fill="#FFB020">{labels.hall}</text>
          <line x1="310" y1="238" x2="238" y2="206" stroke="#FFB020" strokeOpacity="0.6" />
          <text x="172" y="202" fill="#FFB020">{labels.hopper}</text>
        </g>
      </g>
    </svg>
  );
}
