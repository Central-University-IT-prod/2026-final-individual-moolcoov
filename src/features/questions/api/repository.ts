import type { Theme } from "~/entities/question";
import { DEFAULT_THEMES } from "~/shared/data/questions";

export const getAllThemes = (): Theme[] => {
  return [...DEFAULT_THEMES];
};
