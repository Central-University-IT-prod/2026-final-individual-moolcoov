import type { Question } from "~/entities/question";
import type { UUID } from "~/shared/model";

export interface Board {
  round_1: BoardRound;
  round_2: BoardRound;
  final_round: BoardFinalRound;
}

interface BoardRound {
  themes: GameTheme[];
  questions: GameQuestion[];
}

interface BoardFinalRound {
  theme: GameTheme;
  question: GameQuestion;
}

export interface GameQuestion extends Question {
  type: GameQuestionType;
  theme: GameTheme;
  position: {
    themeIndex: number;
    priceIndex: number;
  };
}

export type GameQuestionType = "regular" | GameQuestionSpecial | "final";

export type GameQuestionSpecial = "cat-in-bag" | "auction";

export interface GameTheme {
  id: UUID;
  title: string;
}
