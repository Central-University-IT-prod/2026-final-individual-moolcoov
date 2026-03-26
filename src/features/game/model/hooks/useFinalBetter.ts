import { useSelector } from "@xstate/react";
import { useGameMachine } from "./useGameMachine";
import { usePlayers } from "./usePlayers";

export const useFinalBetterId = () => {
  const [, , actor] = useGameMachine();
  return useSelector(actor, (state) => state?.context.finalBetterId ?? null);
};

export const useFinalBetter = () => {
  const betterId = useFinalBetterId();
  const players = usePlayers();
  return players?.find((player) => player.id === betterId) ?? null;
};

export const useFinalBettedIds = () => {
  const [, , actor] = useGameMachine();
  return useSelector(actor, (state) => state?.context.finalBettedIds ?? []);
};
