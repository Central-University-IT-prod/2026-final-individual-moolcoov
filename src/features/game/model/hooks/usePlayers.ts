import { useSelector } from "@xstate/react";
import { useGameMachine } from ".";

export const usePlayers = () => {
  const [, , actor] = useGameMachine();
  return useSelector(actor, (state) => state?.context.players);
};

export const useFinalPlayers = () => {
  const [, , actor] = useGameMachine();
  const players = usePlayers();
  return (
    useSelector(actor, (state) =>
      players?.filter((p) => state?.context.finalPlayers.includes(p.id)),
    ) ?? []
  );
};
