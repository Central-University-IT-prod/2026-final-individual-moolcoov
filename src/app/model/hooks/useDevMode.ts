import { useSelector } from "@xstate/react";
import { useAppMachine } from "~/app/providers";

export const useDevMode = (): [boolean, () => void] => {
  const [, send, actor] = useAppMachine();

  const devMode = useSelector(actor, (state) => state.context.devMode);

  const toogleDevMode = () => {
    send({ type: "devMode.toogle" });
  };

  return [devMode, toogleDevMode];
};
