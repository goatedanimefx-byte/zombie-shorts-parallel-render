import React from "react";
import { AbsoluteFill } from "remotion";
import { ChoiceCards } from "../../kit/Overlays";
import { BigCaption, Door, EmptyWall, Friends, Hook, LocalFrame, Shot, TeaCup, TOTAL } from "./common";

const Root: React.FC = () => (
  <AbsoluteFill style={{ background: "#14261a" }}>
    <Shot from={0} dur={300} bg="#1d3524" day={4} time="12:51 AM" place="STORE / COUNT WALL" overlay={<><Hook text="DAY 4" sub="THE COUNT WAS WRONG" /><BigCaption lines={[{ at: 55, text: "99 CANS. 3 NAMES. 1 EMPTY BOX.", hot: ["EMPTY"] }]} /></>}>
      <EmptyWall reveal={0} />
      <TeaCup at={0} />
      <LocalFrame>{f => <Friends frame={f} mode="point" />}</LocalFrame>
    </Shot>
    <Shot from={300} dur={300} bg="#23402b" day={4} time="12:54 AM" place="STORE / COUNT WALL" overlay={<BigCaption lines={[{ at: 45, text: "JUNE'S NAME VANISHED.", hot: ["JUNE"] }]} />}>
      <EmptyWall reveal={1} />
      <LocalFrame>{f => <Friends frame={f} mode="stand" />}</LocalFrame>
    </Shot>
    <Shot from={600} dur={300} bg="#1e3826" day={4} time="12:57 AM" place="STORE / BACK OFFICE" overlay={<BigCaption lines={[{ at: 50, text: "THE TEA CUP LIFTED ITSELF.", hot: ["TEA"] }]} />}>
      <TeaCup at={0} />
      <Door />
      <LocalFrame>{f => <Friends frame={f} mode="freeze" />}</LocalFrame>
    </Shot>
    <Shot from={900} dur={300} bg="#27452e" day={4} time="1:01 AM" place="STORE / COUNT WALL" overlay={<BigCaption lines={[{ at: 45, text: "THE EMPTY BOX HAD A DATE.", hot: ["DATE"] }]} />}>
      <EmptyWall reveal={1} />
      <TeaCup at={0} />
      <LocalFrame>{f => <Friends frame={f} mode="point" />}</LocalFrame>
    </Shot>
    <Shot from={1200} dur={300} bg="#1b3222" day={4} time="1:04 AM" place="STORE / COUNT WALL" overlay={<BigCaption lines={[{ at: 50, text: "BEFORE DAY ONE.", hot: ["BEFORE"] }]} />}>
      <g transform="translate(720,720) rotate(-9)">
        <rect width={300} height={170} fill="#e4d4a8" stroke="#130f0b" strokeWidth={10} />
        <text x={150} y={105} textAnchor="middle" fill="#db483b" fontFamily="monospace" fontWeight={800} fontSize={62}>DAY -1</text>
      </g>
      <EmptyWall reveal={1} />
      <LocalFrame>{f => <Friends frame={f} mode="freeze" />}</LocalFrame>
    </Shot>
    <Shot from={1500} dur={300} bg="#14261a" day={4} time="1:06 AM" place="STORE / COUNT WALL" overlay={<ChoiceCards a="ERASE THE DATE" b="ASK WHO WROTE IT" aAt={150} bAt={185} followAt={235} part={5} />}>
      <EmptyWall reveal={1} />
      <Door />
      <LocalFrame>{f => <Friends frame={f} mode="stand" />}</LocalFrame>
    </Shot>
  </AbsoluteFill>
);

export const zombieShortD4Composition = { id: "ZombieShort-D4", component: Root, durationInFrames: TOTAL, fps: 30, width: 1080, height: 1920 };
