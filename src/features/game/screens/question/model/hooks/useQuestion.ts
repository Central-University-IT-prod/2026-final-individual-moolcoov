import { useSelector } from "@xstate/react";
import { useQuestionMachine } from "./useQuestionMachine";

export const useQuestion = () => {
  const [, , actor] = useQuestionMachine();
  return useSelector(actor, (state) => state?.context.question) ?? null;
};
