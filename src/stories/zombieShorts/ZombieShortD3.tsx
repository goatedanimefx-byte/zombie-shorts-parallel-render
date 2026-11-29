import React from "react";
import { AbsoluteFill } from "remotion";
import { ChoiceCards } from "../../kit/Overlays";
import { TURNED } from "../../kit/Stick";
import { Stick } from "../../kit/Stick";
import { BigCaption, Door, Friends, Hook, KnockWave, LocalFrame, Shot, TOTAL } from "./common";

const Root: React.FC = () => (
  <AbsoluteFill style={{ background: "#1c1630" }}>
    <Shot from={0} dur={300} bg="#241a3a" day={3} time="12:31 AM" place="STORE / HALLWAY" shake={6} overlay={<><Hook text="DAY 3" sub="THREE KNOCKS · NO HELLO" /><BigCaption lines={[{ at: 50, text: "FIRST KNOCK. WE CHECKED.", hot: ["FIRST"] }]} /></>}>
      <Door cracks={0.2} />
      <KnockWave at={60} />
      <LocalFrame>{f => <Friends frame={f} mode="freeze" />}</LocalFrame>
    </Shot>
    <Shot from={300} dur={300} bg="#2b1f45" day={3} time="12:33 AM" place="STORE / HALLWAY" shake={6} overlay={<BigCaption lines={[{ at: 45, text: "SECOND KNOCK. HALLWAY EMPTY.", hot: ["EMPTY"] }]} />}>
      <Door cracks={0.5} />
      <KnockWave at={50} />
      <LocalFrame>{f => <Friends frame={f} mode="point" />}</LocalFrame>
    </Shot>
    <Shot from={600} dur={300} bg="#33244f" day={3} time="12:35 AM" place="STORE / DOOR 4B" shake={10} overlay={<BigCaption lines={[{ at: 55, text: "THIRD KNOCK CAME FROM INSIDE.", hot: ["INSIDE"] }]} />}>
      <Door cracks={1} />
      <KnockWave at={70} color="#ff9e6e" />
      <LocalFrame>{f => <Friends frame={f} mode="freeze" />}</LocalFrame>
    </Shot>
    <Shot from={900} dur={300} bg="#2a1e42" day={3} time="12:37 AM" place="STORE / DOOR 4B" overlay={<BigCaption lines={[{ at: 45, text: "ONE OF US STEPPED FORWARD.", hot: ["ONE"] }]} />}>
      <Door cracks={1} />
      <LocalFrame>{f => <Friends frame={f} mode="step" />}</LocalFrame>
    </Shot>
    <Shot from={1200} dur={300} bg="#241a38" day={3} time="12:39 AM" place="STORE / HALLWAY" overlay={<BigCaption lines={[{ at: 50, text: "WE COUNTED FOUR SHADOWS.", hot: ["FOUR"] }]} />}>
      <Door cracks={1} />
      <Stick x={920} floor={1560} scale={1.25} facing={-1} look={TURNED[0]} pose={{ ...StickStand(), armF: [0.9, 0.2] }} />
      <LocalFrame>{f => <Friends frame={f} mode="freeze" />}</LocalFrame>
    </Shot>
    <Shot from={1500} dur={300} bg="#1c1630" day={3} time="12:41 AM" place="STORE / DOOR 4B" overlay={<ChoiceCards a="OPEN THE DOOR" b="BACK AWAY" aAt={150} bAt={185} followAt={235} part={4} />}>
      <Door cracks={1} />
      <LocalFrame>{f => <Friends frame={f} mode="stand" />}</LocalFrame>
    </Shot>
  </AbsoluteFill>
);

function StickStand() { return { armF: [0.08, 0.05] as [number, number], armB: [-0.08, 0.05] as [number, number], legF: [0.06, 0] as [number, number], legB: [-0.06, 0] as [number, number], lean: 0 }; }
export const zombieShortD3Composition = { id: "ZombieShort-D3", component: Root, durationInFrames: TOTAL, fps: 30, width: 1080, height: 1920 };
