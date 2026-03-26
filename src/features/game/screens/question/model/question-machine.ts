import { assign, not, sendParent, setup } from "xstate";
import type { Player } from "~/entities/player";
import { normalizeAnswer } from "~/entities/question";
import type { GameQuestion } from "~/features/game/model/types";
import { canAllIn, canBet, canPass } from "./auction.logic";

interface QuestionInput {
  question: GameQuestion;
  players: Player[];
  pickerId?: number;
  multiplier: number;
  answeringPlayerId?: number;
  finalBet?: number;
}

interface QuestionContext {
  question: GameQuestion;
  players: Player[];
  pickerId?: number;
  multiplier: number;
  answeringPlayerId: number | null;
  answeredPlayerIds: number[];
  questionPrice: number | null;

  auctionBets: Record<number, number>;
  auctionPassedIds: number[];
  auctionAllInAmount: number | null;

  answer: string;
}

type QuestionEvents =
  | { type: "player.buzz"; playerId: number }
  | { type: "answer.submit"; answer: string }
  | { type: "cat.transfer"; playerId: number }
  | { type: "cat.bet"; amount: number }
  | { type: "auction.bet"; playerId: number }
  | { type: "auction.allin"; playerId: number }
  | { type: "auction.pass"; playerId: number }
  | { type: "final.confirm" }
  | { type: "question.timeout" }
  | { type: "player.update_balance"; playerId: number; balance: number };

export const questionMachine = setup({
  types: {
    input: {} as QuestionInput,
    context: {} as QuestionContext,
    events: {} as QuestionEvents,
    tags: {} as "transient",
  },

  delays: {
    overview: 1500,
    result: 4000,

    regularTimeout: 31000,
    finalTimeout: 61000,
  },

  guards: {
    isAnswerEmpty: ({ event }) => {
      if (event.type !== "answer.submit") return false;
      return !normalizeAnswer(event.answer);
    },

    isAnswerCorrect: ({ context, event }) => {
      if (event.type !== "answer.submit") return false;
      return context.question.answers.some(
        (answer) => normalizeAnswer(event.answer) === normalizeAnswer(answer),
      );
    },

    hasAlreadyAnswered: ({ context, event }) => {
      if (event.type !== "player.buzz") return false;
      return context.answeredPlayerIds.includes(event.playerId);
    },

    hasEveryoneTried: ({ context }) => {
      return context.answeredPlayerIds.length >= context.players.length;
    },

    isTransferingToSelf: ({ context, event }) => {
      if (event.type !== "cat.transfer") return false;
      return event.playerId === context.pickerId;
    },

    isAuctionCancelled: ({ context }) => {
      const active = context.players.filter(
        (p) => !context.auctionPassedIds.includes(p.id),
      );
      return active.length === 0;
    },

    isAuctionDone: ({ context }) => {
      const active = context.players.filter(
        (p) => !context.auctionPassedIds.includes(p.id),
      );

      const highestBet = Math.max(0, ...Object.values(context.auctionBets));
      return active.length === 1 && highestBet > 0;
    },

    canBet: ({ context, event }) => {
      if (event.type !== "auction.bet") return false;
      if (context.auctionPassedIds.includes(event.playerId)) return false;

      const player = context.players.find((p) => p.id === event.playerId);
      if (!player) return false;

      return canBet(
        player.balance,
        context.question.price,
        context.auctionAllInAmount,
        context.auctionBets,
        context.multiplier,
      );
    },

    canAllIn: ({ context, event }) => {
      if (event.type !== "auction.allin") return false;
      if (context.auctionPassedIds.includes(event.playerId)) return false;

      const player = context.players.find((p) => p.id === event.playerId);

      if (!player) return false;

      return canAllIn(
        player.balance,
        context.question.price,
        context.auctionAllInAmount,
        context.auctionBets,
        context.multiplier,
      );
    },

    canPass: ({ context, event }) => {
      if (event.type !== "auction.pass") return false;
      if (context.auctionPassedIds.includes(event.playerId)) return false;

      const player = context.players.find((p) => p.id === event.playerId);
      if (!player) return false;

      return canPass(
        context.auctionBets[player.id] ?? 0,
        player.balance,
        context.question.price,
        context.auctionBets,
        context.multiplier,
      );
    },
  },

  actions: {
    sendQuestionCorrect: sendParent(({ context }) => ({
      type: "question.correct",
      playerId: context.answeringPlayerId!,
      amount: context.questionPrice!,
      answer: context.answer,
    })),

    sendQuestionWrong: sendParent(({ context }) => ({
      type: "question.wrong",
      playerId: context.answeringPlayerId!,
      amount: context.questionPrice!,
      answer: context.answer,
    })),

    placeBet: assign({
      auctionBets: ({ context, event }) => {
        if (event.type !== "auction.bet") return context.auctionBets;
        const player = context.players.find((p) => p.id === event.playerId);
        if (!player) return context.auctionBets;

        const current = context.auctionBets[event.playerId] ?? 0;
        const next =
          current === 0
            ? context.question.price * context.multiplier
            : current + 100;
        const capped = Math.min(next, player.balance);

        return { ...context.auctionBets, [event.playerId]: capped };
      },

      auctionAllInAmount: ({ context, event }) => {
        if (event.type !== "auction.bet") return context.auctionAllInAmount;
        const player = context.players.find((p) => p.id === event.playerId);
        if (!player) return context.auctionAllInAmount;

        const current = context.auctionBets[event.playerId] ?? 0;
        const next =
          current === 0
            ? context.question.price * context.multiplier
            : current + 100;

        if (next >= player.balance) return player.balance;
        return context.auctionAllInAmount;
      },
    }),

    placeAllIn: assign({
      auctionBets: ({ context, event }) => {
        if (event.type !== "auction.allin") return context.auctionBets;
        const player = context.players.find((p) => p.id === event.playerId);
        if (!player) return context.auctionBets;
        return { ...context.auctionBets, [event.playerId]: player.balance };
      },

      auctionAllInAmount: ({ context, event }) => {
        if (event.type !== "auction.allin") return context.auctionAllInAmount;
        const player = context.players.find((p) => p.id === event.playerId);
        return player?.balance ?? context.auctionAllInAmount;
      },
    }),

    passPlayer: assign({
      auctionPassedIds: ({ context, event }) => {
        if (event.type !== "auction.pass") return context.auctionPassedIds;
        return [...context.auctionPassedIds, event.playerId];
      },
    }),

    setAuctionWinner: assign({
      answeringPlayerId: ({ context }) => {
        const entries = Object.entries(context.auctionBets);
        if (!entries.length) return null;
        return Number(
          entries.reduce((max, curr) =>
            Number(curr[1]) > Number(max[1]) ? curr : max,
          )[0],
        );
      },

      questionPrice: ({ context }) => {
        const entries = Object.entries(context.auctionBets);
        if (!entries.length) return null;
        return entries.reduce((max, curr) =>
          Number(curr[1]) > Number(max[1]) ? curr : max,
        )[1];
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
  id: "question",

  context: ({ input }) => ({
    question: input.question,
    players: input.players,
    pickerId: input.pickerId,
    multiplier: input.multiplier,
    answeringPlayerId: input.answeringPlayerId ?? null,
    answeredPlayerIds: [],
    questionPrice: input.finalBet ?? null,
    auctionBets: {},
    auctionPassedIds: [],
    auctionAllInAmount: null,
    answer: "",
  }),

  initial: "determining_type",

  always: {
    guard: "hasEveryoneTried",
    target: "#question.all_wrong",
  },

  states: {
    determining_type: {
      always: [
        {
          guard: ({ context }) => context.question.type === "final",
          target: "final",
        },
        {
          guard: ({ context }) => context.question.type === "cat-in-bag",
          target: "cat_in_bag",
        },
        {
          guard: ({ context }) => context.question.type === "auction",
          target: "auction",
        },
        {
          target: "regular",
        },
      ],
    },

    regular: {
      initial: "overview",

      entry: assign({
        questionPrice: ({ context }) =>
          context.question.price * context.multiplier,
      }),

      states: {
        overview: {
          after: {
            overview: { target: "counting" },
          },
        },

        counting: {
          actions: assign({
            answeringPlayerId: null,
          }),

          on: {
            "player.buzz": {
              guard: not("hasAlreadyAnswered"),
              target: "answering",
              actions: assign({
                answeringPlayerId: ({ event }) => event.playerId,
              }),
            },

            "question.timeout": {
              target: "#question.timeout",
            },
          },

          after: {
            regularTimeout: {
              target: "#question.timeout",
            },
          },
        },

        answering: {
          on: {
            "answer.submit": [
              { guard: "isAnswerEmpty" },
              {
                guard: "isAnswerCorrect",
                target: "#question.correct",
                actions: "sendQuestionCorrect",
              },
              {
                target: "wrong",
                actions: [
                  "sendQuestionWrong",
                  assign({
                    answeredPlayerIds: ({ context }) => [
                      ...context.answeredPlayerIds,
                      context.answeringPlayerId!,
                    ],
                  }),
                ],
              },
            ],
          },
        },

        wrong: {
          tags: ["transient"],
          after: {
            result: { target: "counting" },
          },
        },
      },
    },

    cat_in_bag: {
      initial: "overview",

      states: {
        overview: {
          tags: ["transient"],
          after: {
            overview: { target: "transfering" },
          },
        },

        transfering: {
          on: {
            "cat.transfer": {
              guard: not("isTransferingToSelf"),
              target: "betting",
              actions: assign({
                answeringPlayerId: ({ event }) => event.playerId,
              }),
            },
          },
        },

        betting: {
          on: {
            "cat.bet": {
              target: "answering",
              actions: assign({
                questionPrice: ({ context, event }) =>
                  event.amount * context.multiplier,
              }),
            },
          },
        },

        answering: {
          on: {
            "answer.submit": [
              { guard: "isAnswerEmpty" },
              {
                guard: "isAnswerCorrect",
                target: "#question.correct",
                actions: "sendQuestionCorrect",
              },
              {
                target: "wrong",
                actions: "sendQuestionWrong",
              },
            ],
          },
        },

        wrong: {
          tags: ["transient"],
          after: {
            result: { target: "#question.finished" },
          },
        },
      },
    },

    auction: {
      initial: "overview",

      states: {
        overview: {
          tags: ["transient"],
          after: {
            overview: { target: "betting" },
          },
        },

        betting: {
          always: [
            { guard: "isAuctionCancelled", target: "cancelled" },
            {
              guard: "isAuctionDone",
              target: "answering",
              actions: "setAuctionWinner",
            },
          ],

          on: {
            "auction.bet": { guard: "canBet", actions: "placeBet" },
            "auction.allin": { guard: "canAllIn", actions: "placeAllIn" },
            "auction.pass": { guard: "canPass", actions: "passPlayer" },
          },
        },

        answering: {
          on: {
            "answer.submit": [
              { guard: "isAnswerEmpty" },
              {
                guard: "isAnswerCorrect",
                target: "#question.correct",
                actions: "sendQuestionCorrect",
              },
              {
                target: "wrong",
                actions: "sendQuestionWrong",
              },
            ],
          },
        },

        wrong: {
          tags: ["transient"],
          after: { result: { target: "#question.finished" } },
        },

        cancelled: {
          tags: ["transient"],
          after: { result: { target: "#question.finished" } },
        },
      },
    },

    final: {
      initial: "confirm",

      states: {
        confirm: {
          on: {
            "final.confirm": "answering",
          },
        },

        answering: {
          after: {
            finalTimeout: {
              target: "#question.finished",
              actions: [assign({ answer: "НЕТ ОТВЕТА" }), "sendQuestionWrong"],
            },
          },

          on: {
            "answer.submit": [
              { guard: "isAnswerEmpty" },
              {
                guard: "isAnswerCorrect",
                target: "#question.finished",
                actions: [
                  assign({ answer: ({ event }) => event.answer }),
                  "sendQuestionCorrect",
                ],
              },
              {
                target: "#question.finished",

                actions: [
                  assign({ answer: ({ event }) => event.answer }),
                  "sendQuestionWrong",
                ],
              },
            ],

            "question.timeout": {
              target: "#question.finished",
              actions: [assign({ answer: "НЕТ ОТВЕТА" }), "sendQuestionWrong"],
            },
          },
        },
      },
    },

    correct: {
      tags: ["transient"],
      after: {
        result: { target: "finished" },
      },
    },
    all_wrong: {
      tags: ["transient"],
      after: {
        result: { target: "finished" },
      },
    },
    timeout: {
      tags: ["transient"],
      after: {
        result: { target: "finished" },
      },
    },

    finished: {
      type: "final",
    },
  },

  on: {
    "player.update_balance": {
      actions: ["playerUpdateBalance"],
    },
  },
});
