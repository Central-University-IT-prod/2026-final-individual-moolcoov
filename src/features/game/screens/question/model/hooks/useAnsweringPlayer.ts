import { useSelector } from "@xstate/react";
import { usePlayers } from "~/features/game";
import { useQuestionMachine } from "./useQuestionMachine";

const useAnsweringPlayerId = () => {
  const [, , actor] = useQuestionMachine();
  return useSelector(actor, (state) => state?.context.answeringPlayerId);
};

export const useAnsweringPlayer = () => {
  const players = usePlayers();
  const playerId = useAnsweringPlayerId();

  return players?.find((p) => p.id === playerId) ?? null;
};
