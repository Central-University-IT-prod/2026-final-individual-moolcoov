import { useSelector } from "@xstate/react";
import { useGameMachine } from ".";
import { usePlayers } from "./usePlayers";

export const usePickerId = () => {
  const [, , actor] = useGameMachine();
  return useSelector(actor, (state) => state?.context.pickerId) ?? null;
};

export const usePicker = () => {
  const pickerId = usePickerId();
  const players = usePlayers();

  return players?.find((p) => p.id === pickerId) ?? null;
};
