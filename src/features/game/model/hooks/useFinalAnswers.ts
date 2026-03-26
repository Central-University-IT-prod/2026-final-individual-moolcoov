import { useSelector } from "@xstate/react";
import { useGameMachine } from "./useGameMachine";

export const useFinalAnswers = () => {
  const [, , actor] = useGameMachine();
  return useSelector(actor, (state) => state?.context.finalAnswers) ?? null;
};
