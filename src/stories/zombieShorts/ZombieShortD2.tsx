import React from "react";
import { AbsoluteFill } from "remotion";
import { ChoiceCards } from "../../kit/Overlays";
import { BigCaption, Cans, Door, Friends, Hook, LocalFrame, RuleWall, Shot, TOTAL } from "./common";

const Root: React.FC = () => (
  <AbsoluteFill style={{ background: "#2a2118" }}>
    <Shot from={0} dur={300} bg="#3a2d1e" day={2} time="11:59 PM" place="STORE / BACK OFFICE" overlay={<><Hook text="DAY 2" sub="ONE RULE · THREE FRIENDS · NO MIDNIGHT" /><BigCaption lines={[{ at: 55, text: "THE RULE WENT UP IN RED.", hot: ["RED"] }]} /></>}>
      <RuleWall text={["NEVER", "OPEN", "AFTER 12"]} at={20} />
      <LocalFrame>{f => <Friends frame={f} mode="write" />}</LocalFrame>
    </Shot>
    <Shot from={300} dur={300} bg="#33291e" day={2} time="12:04 AM" place="STORE / BACK OFFICE" overlay={<BigCaption lines={[{ at: 40, text: "MARCO WANTED THE DOOR OPEN.", hot: ["DOOR"] }]} />}>
      <Door />
      <LocalFrame>{f => <Friends frame={f} mode="point" />}</LocalFrame>
    </Shot>
    <Shot from={600} dur={300} bg="#2d241b" day={2} time="12:07 AM" place="STORE / CLOCK" overlay={<BigCaption lines={[{ at: 50, text: "THE CLOCK STARTED MOVING BACK.", hot: ["BACK"] }]} />}>
      <g transform="translate(390,300)">
        <circle cx={150} cy={150} r={140} fill="#d8cba3" stroke="#130f0b" strokeWidth={12} />
        <LocalFrame>{f => <><line x1={150} y1={150} x2={150 + Math.sin(-f / 24) * 90} y2={150 - Math.cos(-f / 24) * 90} stroke="#130f0b" strokeWidth={12} /><line x1={150} y1={150} x2={150 + Math.sin(-f / 6) * 110} y2={150 - Math.cos(-f / 6) * 110} stroke="#db483b" strokeWidth={8} /></>}</LocalFrame>
      </g>
      <LocalFrame>{f => <Friends frame={f} mode="stand" />}</LocalFrame>
    </Shot>
    <Shot from={900} dur={300} bg="#31271d" day={2} time="12:00 AM" place="STORE / DOOR 4B" overlay={<BigCaption lines={[{ at: 60, text: "ONE HAND TURNED THE KNOB.", hot: ["HAND"] }]} />}>
      <Door />
      <LocalFrame>{f => <Friends frame={f} mode="write" />}</LocalFrame>
    </Shot>
    <Shot from={1200} dur={300} bg="#3a2b1d" day={2} time="12:00 AM" place="STORE / BACK WALL" overlay={<BigCaption lines={[{ at: 45, text: "THE RULE SLAMMED SHUT.", hot: ["RULE"] }]} />}>
      <RuleWall text={["NEVER", "OPEN", "AFTER 12"]} at={10} />
      <Cans count={100} wrong={12} />
    </Shot>
    <Shot from={1500} dur={300} bg="#241d15" day={2} time="12:00 AM" place="STORE / BACK OFFICE" overlay={<ChoiceCards a="BREAK THE RULE" b="BARRICADE" aAt={150} bAt={185} followAt={235} part={3} />}>
      <RuleWall text={["NEVER", "OPEN", "AFTER 12"]} />
      <Door />
    </Shot>
  </AbsoluteFill>
);

export const zombieShortD2Composition = { id: "ZombieShort-D2", component: Root, durationInFrames: TOTAL, fps: 30, width: 1080, height: 1920 };
