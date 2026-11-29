import React from "react";
import { AbsoluteFill, Easing, interpolate, random, Sequence, useCurrentFrame } from "remotion";
import { Cam, Hud, Vignette } from "../../kit/Overlays";
import { JUNE, lerpPose, MARCO, Pose, STAND, Stick, walk, WALT, YOU } from "../../kit/Stick";
import { C, FONT } from "../../kit/style";
import { Svg } from "../../sets/Sets";

export const FPS = 30;
export const TOTAL = 1800; // 60 seconds

export const CAST = { you: YOU, june: JUNE, marco: MARCO, walt: WALT };
export const ramp = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });

export const LocalFrame: React.FC<{ children: (f: number) => React.ReactNode }> = ({ children }) => <>{children(useCurrentFrame())}</>;

export const Shot: React.FC<{
  from: number;
  dur: number;
  bg: string;
  day: number;
  time: string;
  place: string;
  pan?: [number, number];
  shake?: number;
  children: React.ReactNode;
  overlay?: React.ReactNode;
}> = ({ from, dur, bg, day, time, place, pan, shake, children, overlay }) => (
  <Sequence from={from} durationInFrames={dur}>
    <Cam dur={dur} from={1.04} to={1.12} origin="50% 55%" pan={pan} shake={shake}>
      <Svg bg={bg}>{children}</Svg>
    </Cam>
    <Hud time={time} place={place} day={day} />
    {overlay}
    <Vignette strength={0.7} />
  </Sequence>
);

export const BigCaption: React.FC<{ lines: { at: number; text: string; hot?: string[] }[] }> = ({ lines }) => {
  const f = useCurrentFrame();
  const line = [...lines].reverse().find((l) => f >= l.at);
  if (!line) return null;
  const words = line.text.split(" ");
  const hot = line.hot ?? [];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 1330, width: "100%", padding: "0 58px", textAlign: "center", fontFamily: FONT.caption, fontWeight: 900, fontSize: 62, lineHeight: 1.1, color: "white", WebkitTextStroke: "5px #000", paintOrder: "stroke fill", textShadow: "0 8px 18px rgba(0,0,0,.75)" }}>
        {words.map((w, i) => (
          <span key={i} style={{ display: "inline-block", margin: "0 .14em", opacity: f >= line.at + i * 5 ? 1 : 0, color: hot.includes(w.replace(/[^A-Z0-9']/gi, "").toUpperCase()) ? C.capYellow : "white" }}>
            {w}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Hook: React.FC<{ text: string; sub?: string }> = ({ text, sub }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", top: 170, width: "100%", textAlign: "center", fontFamily: FONT.title, fontSize: 132, lineHeight: 0.95, color: "white", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 12px 0 #000" }}>{text}</div>
    {sub ? <div style={{ position: "absolute", top: 520, width: "100%", textAlign: "center", fontFamily: FONT.mono, fontWeight: 800, fontSize: 42, letterSpacing: 4, color: C.alertRed }}>{sub}</div> : null}
  </AbsoluteFill>
);

export const Cans: React.FC<{ count?: number; wrong?: number }> = ({ count = 100, wrong }) => (
  <g>
    {Array.from({ length: count }).map((_, i) => {
      const col = i % 10, row = Math.floor(i / 10);
      const empty = wrong === i;
      return (
        <g key={i}>
          <rect x={78 + col * 94} y={370 + row * 118} width={72} height={92} rx={8} fill={empty ? "#141414" : ["#2f6f70", "#8b5c35", "#4d6a8a", "#7d4b3a"][i % 4]} stroke={C.ink} strokeWidth={5} />
          {empty ? <text x={114 + col * 94} y={428 + row * 118} textAnchor="middle" fill={C.alertRed} fontFamily={FONT.mono} fontSize={44} fontWeight={800}>?</text> : <rect x={92 + col * 94} y={392 + row * 118} width={44} height={12} fill="#e8dcc0" opacity={0.75} />}
        </g>
      );
    })}
  </g>
);

export const Door: React.FC<{ x?: number; y?: number; w?: number; h?: number; cracks?: number; label?: string }> = ({ x = 690, y = 370, w = 300, h = 620, cracks = 0, label = "4B" }) => (
  <g>
    <rect x={x - 16} y={y - 16} width={w + 32} height={h + 16} fill="#b7946a" stroke={C.ink} strokeWidth={9} />
    <rect x={x} y={y} width={w} height={h} fill={C.door} stroke={C.ink} strokeWidth={7} />
    <circle cx={x + w - 55} cy={y + h / 2} r={16} fill={C.amber} stroke={C.ink} strokeWidth={5} />
    <rect x={x + 72} y={y + 62} width={156} height={70} fill={C.paper} stroke={C.ink} strokeWidth={5} />
    <text x={x + 150} y={y + 116} textAnchor="middle" fill={C.alertRed} fontFamily={FONT.title} fontSize={58}>{label}</text>
    {cracks > 0 ? <path d={`M${x + 180},${y + 210} L${x + 132},${y + 280} L${x + 190},${y + 330} L${x + 150},${y + 410}`} fill="none" stroke="#0b0806" strokeWidth={7} opacity={cracks} /> : null}
  </g>
);

export const KnockWave: React.FC<{ at: number; color?: string }> = ({ at, color = C.capYellow }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 140) return null;
  const k = (f - at) / 140, r = 40 + k * 220;
  return (
    <g opacity={Math.max(0, 1 - k)}>
      <path d={`M${840 - r},820 A${r},${r} 0 0 1 ${840 - r * 0.35},${820 - r * 0.94}`} fill="none" stroke={color} strokeWidth={12} />
      <path d={`M${840 + r * 0.45},${820 - r * 0.9} A${r},${r} 0 0 1 ${840 + r},${820 + r * 0.15}`} fill="none" stroke={color} strokeWidth={12} />
      <path d={`M${840 + r * 0.55},${820 + r * 0.84} A${r},${r} 0 0 1 ${840 - r * 0.7},${820 + r * 0.7}`} fill="none" stroke={C.alertRed} strokeWidth={9} />
      <circle cx={840} cy={820} r={26 + k * 70} fill="none" stroke="#fff4d0" strokeWidth={6} opacity={0.7} />
      <path d="M840,780 L822,820 L850,846 L830,884" fill="none" stroke="#0b0806" strokeWidth={7} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={790 + i * 25 + Math.sin(i) * 9} y={850 + (i % 2) * 18 + k * 32} width={8} height={8} fill="#b7946a" />)}
    </g>
  );
};

export const RuleWall: React.FC<{ text: string[]; at?: number }> = ({ text, at = 0 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = ramp(f, at, at + 14);
  return (
    <g transform={`translate(${40 + (1 - s) * 120},${470 + (1 - s) * 80}) rotate(${interpolate(s, [0, 1], [-12, -4])}) scale(${interpolate(s, [0, 1], [1.35, 1])})`}>
      <rect width={830} height={310} fill={C.paper} stroke={C.ink} strokeWidth={10} />
      <text x={36} y={70} fill={C.alertRed} fontFamily={FONT.mono} fontWeight={800} fontSize={34} letterSpacing={6}>RULE 01</text>
      {text.map((t, i) => <text key={i} x={36} y={160 + i * 96} fill={C.ink} fontFamily={FONT.title} fontSize={92}>{t}</text>)}
    </g>
  );
};

export const TeaCup: React.FC<{ at?: number }> = ({ at = 0 }) => {
  const f = useCurrentFrame();
  const lift = ramp(f, at, at + 34) * (1 - ramp(f, at + 190, at + 260) * 0.35);
  const y = 1270 - lift * 210;
  return (
    <g>
      <ellipse cx={300} cy={1300} rx={110} ry={22} fill="#0d0a08" opacity={0.45} />
      <g transform={`translate(0,${-lift * 210})`}>
        {[0, 1, 2].map((i) => <path key={i} d={`M${280 + i * 18},${y - 38} C${260 + i * 18},${y - 80 - i * 12} ${310 + i * 18},${y - 100 - i * 12} ${288 + i * 18},${y - 140 - i * 16}`} fill="none" stroke="#d8e5df" strokeWidth={6} opacity={0.5 - i * 0.12} />)}
        <ellipse cx={300} cy={y + 42} rx={92} ry={20} fill="#c8c3ae" stroke={C.ink} strokeWidth={7} />
        <path d={`M222,${y - 24} L240,${y + 32} Q300,${y + 64} 360,${y + 32} L378,${y - 24}Z`} fill="#f0e9d2" stroke={C.ink} strokeWidth={8} />
        <ellipse cx={300} cy={y - 24} rx={78} ry={20} fill="#7a4a2e" stroke={C.ink} strokeWidth={6} />
        <path d={`M378,${y - 12} C430,${y - 18} 430,${y + 28} 370,${y + 26}`} fill="none" stroke={C.ink} strokeWidth={11} />
      </g>
    </g>
  );
};

export const Friends: React.FC<{ frame: number; mode?: "enter" | "stand" | "freeze" | "point" | "write" | "step" }> = ({ frame, mode = "stand" }) => {
  const enter = mode === "enter" ? ramp(frame, 0, 70) : 1;
  const write = mode === "write" ? Math.sin(frame / 5) * 0.4 : 0;
  const point = mode === "point" ? ramp(frame, 20, 45) : 0;
  const recoil = mode === "freeze" ? ramp(frame, 8, 24) * (1 - ramp(frame, 60, 90)) : 0;
  const react = (p: Pose): Pose => {
    let q: Pose = { ...p, headTilt: (p.headTilt ?? 0) + 0.07 * Math.sin(frame / 13) };
    if (mode === "freeze") q = lerpPose(q, { ...STAND, armF: [1.2, 1.5], armB: [1.0, 1.4], lean: -0.22, headTilt: 0.3 }, recoil);
    if (mode === "point") q = lerpPose(q, { ...STAND, armF: [1.1, 1.4], lean: 0.2 }, point);
    if (mode === "stand") q = { ...q, lean: q.lean + 0.035 * Math.sin(frame / 18) };
    return q;
  };
  return (
    <g>
      <Stick x={210 + (1 - enter) * -260} floor={1560} scale={1.35} look={CAST.you} pose={mode === "enter" ? { ...walk(frame / 26, 0.8), lean: 0.18 } : react(STAND)} lookAt={0.6} holdF={mode === "write" ? <circle r={18} fill="#1a1a1a" /> : undefined} reach={mode === "write" ? { handF: [360, 1210 + write * 34] } : undefined} />
      <Stick x={540} floor={1560} scale={1.2} look={CAST.june} pose={react({ ...STAND, armF: [0.7, 0.9] })} lookAt={0.5} />
      <Stick x={860} floor={1560} scale={1.2} facing={-1} look={CAST.marco} pose={react(STAND)} lookAt={-0.4} />
      {mode === "step" ? <Stick x={540 - ramp(frame, 30, 80) * 160} floor={1560} scale={1.25} look={CAST.june} pose={{ ...walk(ramp(frame, 30, 80) * 2, 0.7), lean: 0.2 }} lookAt={0.8} /> : null}
    </g>
  );
};

export const EmptyWall: React.FC<{ reveal?: number }> = ({ reveal = 1 }) => (
  <g>
    {Array.from({ length: 100 }).map((_, i) => {
      const col = i % 10, row = Math.floor(i / 10), empty = i === 63;
      return (
        <g key={i}>
          <rect x={70 + col * 94} y={330 + row * 116} width={74} height={88} rx={6} fill={empty && reveal > 0.5 ? "#151515" : "#405f42"} stroke={C.ink} strokeWidth={4} />
          <text x={107 + col * 94} y={388 + row * 116} textAnchor="middle" fill={empty && reveal > 0.5 ? C.alertRed : "#d9e6c8"} fontFamily={FONT.mono} fontWeight={800} fontSize={22}>{empty && reveal > 0.5 ? "—" : String(i + 1).padStart(3, "0")}</text>
        </g>
      );
    })}
  </g>
);
