import { useSelector } from "@xstate/react";
import { useGameMachine } from "./useGameMachine";

export const useMultiplier = () => {
  const [, , actor] = useGameMachine();
  return useSelector(actor, (state) => state?.context.multiplier ?? 1);
};
