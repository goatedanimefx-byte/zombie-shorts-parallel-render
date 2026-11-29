import { Composition, Still } from "remotion";
import { Banner } from "./promo/Banner";
import { Starter, STARTER_TOTAL, starterMetadata } from "./templates/Starter";
import { FreshCoP1, FC1_TOTAL } from "./stories/freshco/FreshCoP1";
import { FreshCoP2B, FC2B_TOTAL } from "./stories/freshco/FreshCoP2B";
import { LastTrainP1, LT1_TOTAL } from "./stories/last-train/LastTrainP1";
import { LastTrainP2B, LT2B_TOTAL } from "./stories/last-train/LastTrainP2B";
import { LastTrainP3A, LT3A_TOTAL } from "./stories/last-train/LastTrainP3A";
import { LastTrainP3B, LT3B_TOTAL } from "./stories/last-train/LastTrainP3B";
import { zombieShortD1Composition as D1 } from "./stories/zombieShorts/ZombieShortD1";
import { zombieShortD2Composition as D2 } from "./stories/zombieShorts/ZombieShortD2";
import { zombieShortD3Composition as D3 } from "./stories/zombieShorts/ZombieShortD3";
import { zombieShortD4Composition as D4 } from "./stories/zombieShorts/ZombieShortD4";

/** Every episode is a 1080x1920 (9:16) composition at 30 fps. Add new episodes here. */
const SHORT = { fps: 30, width: 1080, height: 1920 } as const;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="LastTrain-P1" component={LastTrainP1} durationInFrames={LT1_TOTAL} {...SHORT} />
    <Composition id="LastTrain-P2B" component={LastTrainP2B} durationInFrames={LT2B_TOTAL} {...SHORT} />
    <Composition id="LastTrain-P3A" component={LastTrainP3A} durationInFrames={LT3A_TOTAL} {...SHORT} />
    <Composition id="LastTrain-P3B" component={LastTrainP3B} durationInFrames={LT3B_TOTAL} {...SHORT} />
    <Composition id="FreshCo-P1" component={FreshCoP1} durationInFrames={FC1_TOTAL} {...SHORT} />
    <Composition id="FreshCo-P2B" component={FreshCoP2B} durationInFrames={FC2B_TOTAL} {...SHORT} />
    <Composition id={D1.id} component={D1.component} durationInFrames={D1.durationInFrames} {...SHORT} />
    <Composition id={D2.id} component={D2.component} durationInFrames={D2.durationInFrames} {...SHORT} />
    <Composition id={D3.id} component={D3.component} durationInFrames={D3.durationInFrames} {...SHORT} />
    <Composition id={D4.id} component={D4.component} durationInFrames={D4.durationInFrames} {...SHORT} />
    {/* Format-agnostic starter: --props='{"format":"horizontal"}' or "square" */}
    <Composition id="Starter" component={Starter} durationInFrames={STARTER_TOTAL} fps={30} width={1080} height={1920} defaultProps={{ format: "vertical" as const }} calculateMetadata={starterMetadata} />
    <Still id="Banner" component={Banner} width={1280} height={640} />
  </>
);
