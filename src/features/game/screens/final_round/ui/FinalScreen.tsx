import { AnimatePresence } from "motion/react";
import { useGameMachine } from "~/features/game/model";
import { QuestionScreen } from "../../question";
import { FinalBettingScreen } from "./FinalBettingScreen";
import { FinalCancelledScreen } from "./FinalCancelledScreen";
import { FinalOverviewScreen } from "./FinalOverviewScreen";
import { FinalResultsScreen } from "./FinalResultsScreen";

export const FinalRoundScreen = () => {
  const [state] = useGameMachine();

  return (
    <AnimatePresence mode="wait" propagate>
      {state?.matches({ final_round: "overview" }) && (
        <FinalOverviewScreen key="overview" />
      )}
      {state?.matches({ final_round: "cancelled" }) && (
        <FinalCancelledScreen key="cancelled" />
      )}
      {state?.matches({ final_round: "betting" }) && (
        <FinalBettingScreen key="betting" />
      )}
      {state?.matches({ final_round: "question" }) && (
        <QuestionScreen key="question" />
      )}
      {state?.matches({ final_round: "results" }) && (
        <FinalResultsScreen key="results" />
      )}
    </AnimatePresence>
  );
};
