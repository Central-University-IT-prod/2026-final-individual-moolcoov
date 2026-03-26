export const FINAL_PRICES = [300, 400, 500];

export const ROUND_MULTIPLIERS = {
  round_1: 1,
  round_2: 2,

  final_round: 1,
} as const;

export const NEXT_ROUND = {
  round_1: "round_2",
  round_2: null, // final round
} as const;
