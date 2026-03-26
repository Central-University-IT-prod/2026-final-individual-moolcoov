import type { Question, Theme } from "~/entities/question";
import { getAllThemes } from "~/features/questions";
import { shuffle } from "~/shared/lib/utils";
import { FINAL_PRICES } from "./config";
import type { Board, GameQuestion, GameQuestionSpecial } from "./types";

const selectQuestionByPrice = (theme: Theme, price: number): Question => {
  const questions = theme.questions.filter((q) => q.price === price);

  if (questions.length === 0) {
    throw new Error(`No questions with price ${price} in theme ${theme.title}`);
  }

  return shuffle(questions, 1)[0];
};

const prepareRoundBoard = (themes: Theme[]): GameQuestion[] => {
  const prices = [100, 200, 300, 400, 500];
  const board: GameQuestion[] = [];

  themes.forEach((theme, themeIndex) => {
    prices.forEach((price, priceIndex) => {
      const question = selectQuestionByPrice(theme, price);

      board.push({
        ...question,
        type: "regular",
        theme: {
          id: theme.id,
          title: theme.title,
        },
        position: { themeIndex, priceIndex },
      });
    });
  });

  return board;
};

const assignSpecialQuestions = (
  board: GameQuestion[],
  specialType: GameQuestionSpecial,
  specialThemes: [Theme, Theme],
): GameQuestion[] => {
  const regularQuestions = board.filter((q) => q.type === "regular");
  const selectedPositions = shuffle(regularQuestions, 2);

  return board.map((gameQuestion) => {
    const selectedIndex = selectedPositions.findIndex(
      (pos) =>
        pos.position.themeIndex === gameQuestion.position.themeIndex &&
        pos.position.priceIndex === gameQuestion.position.priceIndex,
    );

    if (selectedIndex === -1) {
      return gameQuestion;
    }

    const specialTheme = specialThemes[selectedIndex];
    const specialQuestion = shuffle(specialTheme.questions, 1)[0];

    return {
      ...specialQuestion,
      theme: {
        id: specialTheme.id,
        title: specialTheme.title,
      },
      type: specialType,
      position: gameQuestion.position,
      price: gameQuestion.price,
    };
  });
};

const prepareBoard = (themes: Theme[]): Board => {
  if (themes.length < 21) {
    throw new Error(`Not enough themes`);
  }

  const shuffledThemes = shuffle(themes, themes.length);

  const themesRound1 = shuffledThemes.slice(0, 6);
  const themesRound2 = shuffledThemes.slice(6, 12);
  const catThemesRound1 = shuffledThemes.slice(12, 14) as [Theme, Theme];
  const catThemesRound2 = shuffledThemes.slice(14, 16) as [Theme, Theme];
  const auctionThemesRound1 = shuffledThemes.slice(16, 18) as [Theme, Theme];
  const auctionThemesRound2 = shuffledThemes.slice(18, 20) as [Theme, Theme];
  const finalTheme = shuffledThemes[20];

  let round1Board = prepareRoundBoard(themesRound1);
  let round2Board = prepareRoundBoard(themesRound2);

  round1Board = assignSpecialQuestions(
    round1Board,
    "cat-in-bag",
    catThemesRound1,
  );
  round1Board = assignSpecialQuestions(
    round1Board,
    "auction",
    auctionThemesRound1,
  );

  round2Board = assignSpecialQuestions(
    round2Board,
    "cat-in-bag",
    catThemesRound2,
  );
  round2Board = assignSpecialQuestions(
    round2Board,
    "auction",
    auctionThemesRound2,
  );

  const randomPrice = shuffle(FINAL_PRICES, 1)[0];
  const finalQuestion = selectQuestionByPrice(finalTheme, randomPrice);

  return {
    round_1: {
      themes: themesRound1.map((t) => ({ id: t.id, title: t.title })),
      questions: round1Board,
    },
    round_2: {
      themes: themesRound2.map((t) => ({ id: t.id, title: t.title })),
      questions: round2Board,
    },
    final_round: {
      theme: { id: finalTheme.id, title: finalTheme.title },
      question: {
        ...finalQuestion,
        type: "final",
        theme: {
          id: finalTheme.id,
          title: finalTheme.title,
        },
        position: { themeIndex: 0, priceIndex: 0 },
      },
    },
  };
};

export const loadBoard = async () => {
  const themes = getAllThemes();
  await Promise.resolve(); // temp
  return prepareBoard(themes);
};
