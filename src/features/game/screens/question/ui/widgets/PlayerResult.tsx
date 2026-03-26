import { PlayerCard } from "~/entities/player";
import {
  useAnsweringPlayer,
  useQuestionMachine,
  useQuestionPrice,
} from "../../model";

export const PlayerResult = () => {
  const [state] = useQuestionMachine();
  const player = useAnsweringPlayer();
  const price = useQuestionPrice();

  const fromBalance = state?.matches("correct")
    ? (player?.balance ?? 0) - (price ?? 0)
    : (player?.balance ?? 0) + (price ?? 0);

  if (!player) {
    return null;
  }

  return (
    <PlayerCard
      player={player}
      direction="vertical"
      animateFrom={fromBalance}
    />
  );
};
