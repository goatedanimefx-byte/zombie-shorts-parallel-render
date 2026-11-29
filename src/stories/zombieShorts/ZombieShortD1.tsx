import React from "react";
import { AbsoluteFill } from "remotion";
import { ChoiceCards } from "../../kit/Overlays";
import { BigCaption, CAST, Cans, Door, Friends, Hook, LocalFrame, RuleWall, Shot, TOTAL } from "./common";

const Root: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b1e22" }}>
    <Shot from={0} dur={300} bg="#16343a" day={1} time="11:52 PM" place="STORE / AISLE 4B" overlay={<><Hook text="DAY 1" sub="100 CANS · 3 FRIENDS · 1 LOCKED DOOR" /><BigCaption lines={[{ at: 60, text: "THREE OF US COUNTED THE CANS.", hot: ["THREE"] }]} /></>}>
      <Cans count={100} wrong={12} />
      <Door />
      <LocalFrame>{f => <Friends frame={f} mode="enter" />}</LocalFrame>
    </Shot>
    <Shot from={300} dur={300} bg="#173d42" day={1} time="11:56 PM" place="STORE / AISLE 4B" overlay={<BigCaption lines={[{ at: 40, text: "TWELVE SHORT. NOBODY SAID IT.", hot: ["TWELVE"] }]} />}>
      <Cans count={100} wrong={12} />
      <Door />
      <LocalFrame>{f => <Friends frame={f} mode="point" />}</LocalFrame>
    </Shot>
    <Shot from={600} dur={300} bg="#1a4548" day={1} time="11:58 PM" place="STORE / BACK WALL" overlay={<BigCaption lines={[{ at: 35, text: "WE WROTE THE FIRST RULE.", hot: ["RULE"] }]} />}>
      <RuleWall text={["COUNT", "AGAIN"]} at={30} />
      <LocalFrame>{f => <Friends frame={f} mode="write" />}</LocalFrame>
    </Shot>
    <Shot from={900} dur={300} bg="#1b4247" day={1} time="12:00 AM" place="STORE / DOOR 4B" shake={8} overlay={<BigCaption lines={[{ at: 80, text: "THEN THE DOOR KNOCKED ONCE.", hot: ["DOOR"] }]} />}>
      <Door cracks={0.3} />
      <LocalFrame>{f => <Friends frame={f} mode="freeze" />}</LocalFrame>
    </Shot>
    <Shot from={1200} dur={300} bg="#112e33" day={1} time="12:01 AM" place="STORE / AISLE 4B" overlay={<BigCaption lines={[{ at: 30, text: "NOBODY SAID HELLO.", hot: ["HELLO"] }]} />}>
      <Cans count={100} wrong={12} />
      <Door />
      <LocalFrame>{f => <Friends frame={f} mode="freeze" />}</LocalFrame>
    </Shot>
    <Shot from={1500} dur={300} bg="#0b1e22" day={1} time="12:03 AM" place="STORE / AISLE 4B" overlay={<ChoiceCards a="COUNT AGAIN" b="OPEN 4B" aAt={150} bAt={185} followAt={235} part={2} />}>
      <Cans count={100} wrong={12} />
      <Door />
      <LocalFrame>{f => <Friends frame={f} mode="stand" />}</LocalFrame>
    </Shot>
  </AbsoluteFill>
);

export const zombieShortD1Composition = { id: "ZombieShort-D1", component: Root, durationInFrames: TOTAL, fps: 30, width: 1080, height: 1920 };
