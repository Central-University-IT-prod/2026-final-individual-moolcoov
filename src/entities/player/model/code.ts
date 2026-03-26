export const PLAYER_CODES = ["KeyD", "KeyH", "KeyL", "KeyQ", "KeyP"] as const;

export type PlayerCode = (typeof PLAYER_CODES)[number];

const CODE_MAP: Record<PlayerCode, string> = {
  KeyD: "D",
  KeyH: "H",
  KeyL: "L",
  KeyQ: "Q",
  KeyP: "P",
} as const;

export const getCodeLabel = (code: PlayerCode) => {
  return CODE_MAP[code];
};
