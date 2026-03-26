import { useSelector } from "@xstate/react";
import { useGameMachine } from ".";

export const useGameBoard = () => {
  const [, , actor] = useGameMachine();

  const board = useSelector(actor, (state) => state?.context.board);
  const currentRound = useSelector(
    actor,
    (state) => state?.context.currentRound,
  );

  return {
    board: board,
    currentRound: currentRound,
  };
};

export const useCurrentRound = () => {
  const { board, currentRound } = useGameBoard();

  if (!board || !currentRound) return null;

  if (currentRound === "round_1") return board.round_1;
  if (currentRound === "round_2") return board.round_2;

  return null;
};

export const useFinalRound = () => {
  const { board } = useGameBoard();

  if (!board) return null;

  return board.final_round;
};
