import { useSelector } from "@xstate/react";
import { useQuestionMachine } from "./useQuestionMachine";

export const useAnsweredPlayerIds = () => {
  const [, , actor] = useQuestionMachine();
  return useSelector(actor, (state) => state?.context.answeredPlayerIds ?? []);
};
