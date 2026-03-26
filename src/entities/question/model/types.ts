import type { UUID } from "~/shared/model";

export interface Question {
  id: UUID;
  title: string;
  answers: string[];
  price: number;
}

export interface Theme {
  id: UUID;
  title: string;
  questions: Question[];
}
