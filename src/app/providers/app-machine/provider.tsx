import { useMachine } from "@xstate/react";
import { useEffect, type FC, type PropsWithChildren } from "react";
import type { Actor, AnyMachineSnapshot, Snapshot } from "xstate";
import { appMachine } from "../../model";
import { AppMachineContext } from "./context";

const APP_STATE_KEY = "app-state";
const PERSIST_INTERVAL_MS = 2000;

const loadPersistedState = () => {
  try {
    const stored = localStorage.getItem(APP_STATE_KEY);
    return stored
      ? (JSON.parse(stored) as Snapshot<typeof appMachine>)
      : undefined;
  } catch {
    return undefined;
  }
};

const savePersistedState = (actor: Actor<typeof appMachine>) => {
  try {
    const gameActor = actor.getSnapshot().children.game;
    const gameSnapshot = gameActor?.getSnapshot();

    const questionActor = gameSnapshot?.children.question;
    const questionSnapshot = questionActor?.getSnapshot() as
      | AnyMachineSnapshot
      | undefined;

    if (gameSnapshot?.hasTag("transient")) return;
    if (questionSnapshot?.hasTag("transient")) return;

    const persistedState = actor.getPersistedSnapshot();
    localStorage.setItem(APP_STATE_KEY, JSON.stringify(persistedState));
  } catch (e) {
    console.error("Failed to persist state:", e);
  }
};

export const AppMachineProvider: FC<PropsWithChildren> = ({ children }) => {
  const restoredState = loadPersistedState();

  const [state, send, actor] = useMachine(appMachine, {
    snapshot: restoredState,
  });

  useEffect(() => {
    const intervalId = setInterval(() => {
      savePersistedState(actor);
    }, PERSIST_INTERVAL_MS);

    return () => {
      clearInterval(intervalId);
      savePersistedState(actor);
    };
  }, [actor]);

  return (
    <AppMachineContext value={[state, send, actor]}>
      {children}
    </AppMachineContext>
  );
};
