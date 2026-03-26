import { useSelector } from "@xstate/react";
import { useGameMachine } from "./useGameMachine";

export const useAnsweredQuestionIds = () => {
  const [, , actor] = useGameMachine();
  return useSelector(actor, (state) => ({
    answeredQuestionIds: state?.context.answeredQuestionIds ?? [],
    answeredQuestionColors: state?.context.answeredQuestionColors ?? {},
  }));
};
