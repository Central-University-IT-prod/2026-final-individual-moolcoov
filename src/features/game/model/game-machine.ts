import { assign, fromPromise, setup } from "xstate";
import type { Player, PlayerColor } from "~/entities/player";
import type { UUID } from "~/shared/model";
import { questionMachine } from "../screens/question/model/question-machine";
import { NEXT_ROUND, ROUND_MULTIPLIERS } from "./config";
import { loadBoard } from "./prepare-game";
import type { Board, GameQuestion } from "./types";

interface GameContext {
  players: Player[];
  board: Board | null;
  currentRound: "round_1" | "round_2" | null;
  currentQuestion: GameQuestion | null;
  pickerId: number | null;
  answeredQuestionIds: UUID[];
  answeredQuestionColors: Record<UUID, PlayerColor | undefined>;
  multiplier: number;
  finalPlayers: number[];
  finalBets: Record<number, number>;
  finalBetterId: number | null;
  finalBettedIds: number[];
  finalAnswers: Record<number, string>;
  finalAnswererId: number | null;
  finalAnsweredIds: number[];
}

type GameEvents =
  | { type: "game.ready"; players: Player[] }
  | { type: "question.select"; question: GameQuestion }
  | {
      type: "question.correct";
      playerId: number;
      amount: number;
      answer: string;
    }
  | { type: "question.wrong"; playerId: number; amount: number; answer: string }
  | { type: "final.bet"; playerId: number; amount: number }
  | { type: "game.continue" }
  | { type: "game.finish" }
  | { type: "round.skip" }
  | { type: "player.update_balance"; playerId: number; balance: number };

export const gameMachine = setup({
  types: {
    context: {} as GameContext,
    events: {} as GameEvents,
    tags: {} as "transient",
  },

  delays: {
    overview: 3000,
  },

  actors: {
    loadGame: fromPromise(async () => {
      return await loadBoard();
    }),
    questionMachine,
  },

  guards: {
    allCleared: ({ context }) => {
      if (context.currentRound === "round_1") {
        return (
          context.answeredQuestionIds.length ===
          context.board?.round_1.questions.length
        );
      }

      if (context.currentRound === "round_2") {
        return (
          context.answeredQuestionIds.length ===
          context.board?.round_2.questions.length
        );
      }

      return false;
    },

    isNextFinal: ({ context }) =>
      NEXT_ROUND[context.currentRound ?? "round_1"] === null,

    noFinalPlayers: ({ context }) => context.finalPlayers.length === 0,

    allBettedFinal: ({ context }) =>
      context.finalBettedIds.length === context.finalPlayers.length,

    allAnsweredFinal: ({ context }) =>
      context.finalAnsweredIds.length === context.finalPlayers.length,
  },

  actions: {
    addBalance: assign({
      players: ({ context, event }) => {
        if (event.type !== "question.correct") return context.players;
        return context.players.map((p) =>
          p.id === event.playerId
            ? { ...p, balance: p.balance + event.amount }
            : p,
        );
      },
    }),

    subtractBalance: assign({
      players: ({ context, event }) => {
        if (event.type !== "question.wrong") return context.players;
        return context.players.map((p) =>
          p.id === event.playerId
            ? { ...p, balance: p.balance - event.amount }
            : p,
        );
      },
    }),

    updatePicker: assign({
      pickerId: ({ context, event }) => {
        if (
          event.type !== "question.correct" &&
          event.type !== "question.wrong"
        ) {
          return context.pickerId;
        }

        if (
          context.currentQuestion?.type === "cat-in-bag" ||
          context.currentQuestion?.type === "auction"
        ) {
          return event.playerId;
        }

        if (event.type !== "question.correct") {
          return context.pickerId;
        }

        return event.playerId;
      },
    }),

    addAnsweredColor: assign({
      answeredQuestionColors: ({ context, event }) => {
        if (event.type !== "question.correct") {
          return context.answeredQuestionColors;
        }

        return {
          ...context.answeredQuestionColors,
          [context.currentQuestion!.id]: context.players.find(
            (player) => player.id === event.playerId,
          )?.color,
        };
      },
    }),

    nextRound: assign({
      currentRound: ({ context }) =>
        NEXT_ROUND[context.currentRound ?? "round_1"],
      answeredQuestionIds: [],
      answeredQuestionColors: {},
    }),

    setPicker: assign({
      pickerId: ({ context }) => {
        if (context.currentRound === "round_1") {
          return context.players[0].id;
        }

        return [...context.players].sort((a, b) => a.balance - b.balance)[0].id;
      },
    }),

    setRoundMultiplier: assign({
      multiplier: ({ context }) =>
        ROUND_MULTIPLIERS[context.currentRound ?? "round_1"],
    }),

    setFinalPlayers: assign({
      finalPlayers: ({ context }) =>
        [...context.players]
          .filter((player) => player.balance > 0)
          .map((p) => p.id),
    }),

    nextBetter: assign({
      finalBetterId: ({ context }) =>
        context.finalPlayers.find((p) => !context.finalBettedIds.includes(p)) ??
        null,
    }),

    bet: assign({
      finalBets: ({ context, event }) => {
        if (event.type !== "final.bet") {
          return context.finalBets;
        }

        return { ...context.finalBets, [event.playerId]: event.amount };
      },
      finalBettedIds: ({ context, event }) => {
        if (event.type !== "final.bet") {
          return context.finalBettedIds;
        }

        if (context.finalBettedIds.includes(event.playerId)) {
          return context.finalBettedIds;
        }

        return [...context.finalBettedIds, event.playerId];
      },
    }),

    nextAnswerer: assign({
      finalAnswererId: ({ context }) =>
        context.finalPlayers.find(
          (p) => !context.finalAnsweredIds.includes(p),
        ) ?? null,
    }),

    finalAnswer: assign({
      finalAnswers: ({ context, event }) => {
        if (
          event.type !== "question.correct" &&
          event.type !== "question.wrong"
        ) {
          return context.finalAnswers;
        }

        return { ...context.finalAnswers, [event.playerId]: event.answer };
      },

      finalAnsweredIds: ({ context, event }) => {
        if (
          event.type !== "question.correct" &&
          event.type !== "question.wrong"
        ) {
          return context.finalAnsweredIds;
        }

        return [...context.finalAnsweredIds, event.playerId];
      },
    }),

    playerUpdateBalance: assign({
      players: ({ context, event }) => {
        if (event.type !== "player.update_balance") return context.players;

        return context.players.map((p) =>
          p.id === event.playerId ? { ...p, balance: event.balance } : p,
        );
      },
    }),
  },
}).createMachine({
  id: "game",
  initial: "setup",

  context: {
    players: [],
    board: null,
    currentRound: null,
    currentQuestion: null,
    pickerId: null,
    answeredQuestionIds: [],
    answeredQuestionColors: {},
    multiplier: 1,
    finalPlayers: [],
    finalBets: {},
    finalBetterId: null,
    finalBettedIds: [],
    finalAnswers: {},
    finalAnswererId: null,
    finalAnsweredIds: [],
  },

  states: {
    setup: {
      on: {
        "game.ready": {
          target: "preparing",
          actions: assign({
            players: ({ event }) => event.players,
          }),
        },
      },
    },

    preparing: {
      invoke: {
        src: "loadGame",

        onDone: {
          target: "round",
          actions: assign({
            board: ({ event }) => event.output,
            currentRound: "round_1",
          }),
        },

        onError: {
          target: "setup",
        },
      },
    },

    round: {
      id: "round",
      initial: "overview",

      entry: ["setPicker", "setRoundMultiplier"],

      always: { guard: "allCleared", target: "#round.results" },

      on: {
        "question.correct": {
          actions: ["addBalance", "updatePicker", "addAnsweredColor"],
        },
        "question.wrong": { actions: ["subtractBalance", "updatePicker"] },

        "round.skip": "#round.results",
      },

      states: {
        overview: {
          tags: ["transient"],
          after: {
            overview: "selecting",
          },
        },

        selecting: {
          on: {
            "question.select": {
              target: "question",
              actions: assign({
                currentQuestion: ({ event }) => event.question,
              }),
            },
          },
        },

        question: {
          invoke: {
            id: "question",
            src: "questionMachine",
            input: ({ context }) => ({
              question: context.currentQuestion!,
              players: context.players,
              pickerId: context.pickerId!,
              multiplier: context.multiplier,
            }),

            onDone: {
              target: "selecting",
              actions: assign({
                answeredQuestionIds: ({ context }) => [
                  ...context.answeredQuestionIds,
                  context.currentQuestion!.id,
                ],
                currentQuestion: null,
              }),
            },
          },
        },

        results: {
          on: {
            "game.continue": [
              {
                guard: "isNextFinal",
                target: "#game.final_round",
                actions: "nextRound",
              },
              {
                target: "#game.round",
                actions: "nextRound",
              },
            ],
          },
        },
      },
    },

    final_round: {
      id: "final",
      initial: "overview",

      entry: "setFinalPlayers",

      always: [
        { guard: "noFinalPlayers", target: "#final.cancelled" },
        { guard: "allAnsweredFinal", target: "#final.results" },
      ],

      states: {
        overview: {
          tags: ["transient"],
          after: {
            overview: "betting",
          },
        },

        betting: {
          entry: "nextBetter",

          always: [{ guard: "allBettedFinal", target: "question" }],

          on: {
            "final.bet": [
              {
                actions: ["bet", "nextBetter"],
              },
            ],
          },
        },

        question_transit: {
          always: [{ target: "question" }],
        },

        question: {
          entry: "nextAnswerer",

          always: [{ guard: "allAnsweredFinal", target: "results" }],

          on: {
            "question.correct": {
              actions: ["finalAnswer", "addBalance"],
            },
            "question.wrong": {
              actions: ["finalAnswer", "subtractBalance"],
            },
          },

          invoke: {
            id: "question",
            src: "questionMachine",
            input: ({ context }) => ({
              question: context.board!.final_round.question,
              players: context.players.filter((p) =>
                context.finalPlayers.includes(p.id),
              ),
              multiplier: 1,
              answeringPlayerId: context.finalAnswererId!,
              finalBet: context.finalBets[context.finalAnswererId!],
            }),

            onDone: {
              actions: ["nextAnswerer"],
              target: "question_transit",
            },
          },
        },

        results: {
          on: {
            "game.continue": "#game.results",
          },
        },

        cancelled: {
          after: {
            overview: "#game.results",
          },
        },
      },
    },

    results: {},

    finished: {
      id: "finished",
      type: "final",
    },
  },

  on: {
    "game.finish": {
      target: "#finished",
    },

    "player.update_balance": {
      actions: ["playerUpdateBalance"],
    },
  },
});
