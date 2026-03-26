import { AnimatePresence } from "motion/react";
import { useAppMachine } from "../providers";

import { GamePage } from "~/pages/game";
import { StartPage } from "~/pages/start";

export const AppRouter = () => {
  const [state] = useAppMachine();

  return (
    <AnimatePresence mode="wait">
      {state.matches("start") && <StartPage key="start" />}
      {state.matches("game") && <GamePage key="game" />}
    </AnimatePresence>
  );
};
