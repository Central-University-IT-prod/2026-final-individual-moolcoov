export const PLAYER_COLORS = [
  "orange",
  "green",
  "blue",
  "violet",
  "yellow",
  "pink",
  "red",
  "teal",
] as const;

export type PlayerColor = (typeof PLAYER_COLORS)[number];

export const COLOR_CLASS_MAP: Record<PlayerColor, string> = {
  orange: "bg-orange outline-orange text-orange fill-orange",
  green: "bg-green outline-green text-green fill-green",
  blue: "bg-blue outline-blue text-blue fill-blue",
  violet: "bg-violet outline-violet text-violet fill-violet",
  yellow: "bg-yellow outline-yellow text-yellow fill-yellow",
  pink: "bg-pink outline-pink text-pink fill-pink",
  red: "bg-red outline-red text-red fill-red",
  teal: "bg-teal outline-teal text-teal fill-teal",
};

export const getColorClass = (color: PlayerColor) => {
  return COLOR_CLASS_MAP[color];
};

export const getShuffledColors = () => {
  return [...PLAYER_COLORS].sort(() => Math.random() - 0.5);
};
