import { useSelector } from "@xstate/react";
import { useCallback } from "react";
import type { Actor, StateFrom } from "xstate";
import { useGameMachine } from "~/features/game";
import type { questionMachine } from "..";

type QuestionActor = Actor<typeof questionMachine>;
type QuestionState = StateFrom<typeof questionMachine>;

export const useQuestionMachine = (): [
  QuestionState | undefined,
  QuestionActor["send"] | undefined,
  QuestionActor | undefined,
] => {
  const [, , gameActor] = useGameMachine();

  const questionActor = useSelector(gameActor, (s) => {
    const child = s?.children.question as QuestionActor | undefined;
    if (!child) return undefined;

    const snap = child.getSnapshot?.();
    return snap && "context" in snap ? child : undefined;
  });

  const questionState = useSelector(questionActor, (s) => s);

  const questionSend = useCallback(
    (event: Parameters<QuestionActor["send"]>[0]) => {
      questionActor?.send(event);
    },
    [questionActor],
  );

  return [questionState, questionSend, questionActor];
};
