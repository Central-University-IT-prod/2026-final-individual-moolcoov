import { AnimatePresence, motion } from "motion/react";
import { GameTitle } from "~/features/game";
import { useMultiplier, usePlayers } from "~/features/game/model";
import { fadeInOut } from "~/shared/lib/motion";
import { useAuction, useQuestion, useQuestionMachine } from "../../model";
import { AnswerField } from "../widgets/AnswerField";
import { PlayersDockAuction } from "../widgets/PlayersDockAuction";
import { QuestionBottom } from "../widgets/QuestionBottom";
import { QuestionMain } from "../widgets/QuestionMain";
import { QuestionText } from "../widgets/QuestionText";
import { SpecialTitle } from "../widgets/SpecialTitle";

export const AuctionScreen = () => {
  const [state] = useQuestionMachine();

  if (!state) {
    return null;
  }

  return (
    <>
      <QuestionMain>
        <AnimatePresence mode="wait">
          {state.matches({ auction: "overview" }) && (
            <SpecialTitle key={"overview"} title="АУКЦИОН" />
          )}
          {state.matches({ auction: "betting" }) && (
            <BettingTitle key={"betting"} />
          )}
          {state.matches({ auction: "answering" }) && (
            <QuestionText key={"answering"} />
          )}
        </AnimatePresence>
      </QuestionMain>
      <QuestionBottom>
        <AnimatePresence mode="wait">
          {state.matches({ auction: "betting" }) && (
            <PlayersDockAuction key={"players"} inDelay={0.2} animateExit />
          )}
          {state.matches({ auction: "answering" }) && (
            <motion.div key={"answering"} {...fadeInOut}>
              <AnswerField />
            </motion.div>
          )}
        </AnimatePresence>
      </QuestionBottom>
    </>
  );
};

const BettingTitle = () => {
  const multiplier = useMultiplier();
  const question = useQuestion();
  const { auctionBets } = useAuction();
  const players = usePlayers();

  if (!auctionBets || Object.values(auctionBets).length === 0) {
    return (
      <GameTitle
        title={"СДЕЛАЙТЕ ПЕРВУЮ СТАВКУ"}
        description={`ТЕМА: ${question?.theme.title} — ${(question?.price ?? 0) * multiplier}`}
      />
    );
  }

  const highestBet = Math.max(0, ...Object.values(auctionBets ?? {}));
  const leader = players?.find(
    (player) => auctionBets?.[player.id] === highestBet,
  );

  return (
    <GameTitle
      title={
        <>
          ЛИДИРУЕТ{" "}
          <span className={`text-${leader?.color}`}>{leader?.name}</span>
        </>
      }
      description={`ТЕМА: ${question?.theme.title} — ${(question?.price ?? 0) * multiplier}`}
    />
  );
};
