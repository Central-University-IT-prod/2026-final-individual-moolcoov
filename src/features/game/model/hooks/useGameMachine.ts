import { useSelector } from "@xstate/react";
import { useCallback } from "react";
import type { Actor, StateFrom } from "xstate";
import { useAppMachine } from "~/app";
import type { gameMachine } from "~/features/game";

type GameActor = Actor<typeof gameMachine>;
type GameState = StateFrom<typeof gameMachine>;

export const useGameMachine = (): [
  GameState | undefined,
  GameActor["send"] | undefined,
  GameActor | undefined,
] => {
  const [, , appActor] = useAppMachine();

  const gameActor = useSelector(appActor, (s) => {
    const child = s.children.game as GameActor | undefined;
    if (!child) return undefined;

    const snap = child.getSnapshot?.();
    return snap && "context" in snap ? child : undefined;
  });

  const gameState = useSelector(gameActor, (s) => s);

  const gameSend = useCallback(
    (event: Parameters<GameActor["send"]>[0]) => {
      gameActor?.send(event);
    },
    [gameActor],
  );

  return [gameState, gameSend, gameActor];
};
