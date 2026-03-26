import { createContext, use } from "react";
import type { Actor, StateFrom } from "xstate";
import type { appMachine } from "../../model";

type TMachine = typeof appMachine;
type AppContextType = [
  StateFrom<TMachine>,
  Actor<TMachine>["send"],
  Actor<TMachine>,
];

export const AppMachineContext = createContext<AppContextType | null>(null);

export const useAppMachine = () => {
  const ctx = use(AppMachineContext);

  if (!ctx) {
    throw new Error("useAppMachine must be used within <AppMachineProvider>");
  }

  return ctx;
};
