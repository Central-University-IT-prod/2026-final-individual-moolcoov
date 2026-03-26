import { useSelector } from "@xstate/react";
import { useQuestionMachine } from "./useQuestionMachine";

export const useQuestionPrice = () => {
  const [, , actor] = useQuestionMachine();
  return useSelector(actor, (state) => state?.context.questionPrice ?? null);
};
