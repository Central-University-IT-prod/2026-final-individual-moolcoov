import { AnimatePresence } from "motion/react";
import { useGameMachine } from "~/features/game/model";
import { QuestionScreen } from "../../question";
import { RoundOverviewScreen } from "./RoundOverviewScreen";
import { RoundResultsScreen } from "./RoundResultsScreen";
import { RoundSelectingScreen } from "./RoundSelectingScreen";

export const RoundScreen = () => {
  const [state] = useGameMachine();

  return (
    <AnimatePresence mode="wait" propagate>
      {state?.matches({ round: "overview" }) && (
        <RoundOverviewScreen key="round-overview" />
      )}
      {state?.matches({ round: "selecting" }) && (
        <RoundSelectingScreen key="round-selecting" />
      )}
      {state?.matches({ round: "question" }) && (
        <QuestionScreen key="round-question" />
      )}
      {state?.matches({ round: "results" }) && (
        <RoundResultsScreen key="round-results" />
      )}
    </AnimatePresence>
  );
};
