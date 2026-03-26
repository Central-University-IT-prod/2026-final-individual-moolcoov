import { AnimatePresence } from "motion/react";
import { useGameMachine } from "../model";

import { FinalRoundScreen } from "../screens/final_round";
import { ResultsScreen } from "../screens/results";
import { RoundScreen } from "../screens/round";
import { SetupScreen } from "../screens/setup";

const GameRouter = () => {
  const [state] = useGameMachine();

  if (!state) {
    return null;
  }

  return (
    <AnimatePresence mode="wait" propagate>
      {state.matches("setup") && <SetupScreen key={"game-setup"} />}

      {state.matches("round") && <RoundScreen key={"game-round"} />}

      {state.matches("final_round") && (
        <FinalRoundScreen key={"game-final_round"} />
      )}

      {state.matches("results") && <ResultsScreen key={"game-results"} />}
    </AnimatePresence>
  );
};

export { GameRouter };
