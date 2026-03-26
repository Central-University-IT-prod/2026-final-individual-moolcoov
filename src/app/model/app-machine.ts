import { assign, setup } from "xstate";
import { gameMachine } from "~/features/game";

interface AppContext {
  devMode: boolean;
}

type AppEvents = { type: "app.game" } | { type: "devMode.toogle" };

export const appMachine = setup({
  types: {
    context: {} as AppContext,
    events: {} as AppEvents,
  },

  actors: {
    gameMachine,
  },

  actions: {
    toogleDevMode: assign({
      devMode: ({ context }) => !context.devMode,
    }),
  },
}).createMachine({
  id: "app",
  initial: "start",

  context: {
    devMode: false,
  },

  on: {
    "devMode.toogle": { actions: "toogleDevMode" },
  },

  states: {
    start: {
      on: {
        "app.game": "game",
      },
    },

    game: {
      invoke: {
        id: "game",
        src: "gameMachine",

        onDone: "start",
      },
    },
  },
});
