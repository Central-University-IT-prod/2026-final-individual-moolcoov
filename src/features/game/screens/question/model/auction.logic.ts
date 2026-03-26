export const canBet = (
  playerBalance: number,
  questionPrice: number,
  auctionAllInAmount: number | null,
  auctionBets: Record<number, number> | null,
  multiplier: number,
) => {
  if (auctionAllInAmount !== null) {
    return false;
  }

  const highestBet = Math.max(0, ...Object.values(auctionBets ?? {}));

  return (
    playerBalance > highestBet && playerBalance >= questionPrice * multiplier
  );
};

export const canAllIn = (
  playerBalance: number,
  questionPrice: number,
  auctionAllInAmount: number | null,
  auctionBets: Record<number, number> | null,
  multiplier: number,
) => {
  const highestBet = Math.max(0, ...Object.values(auctionBets ?? {}));
  const threshold = auctionAllInAmount ?? highestBet;

  return (
    playerBalance > threshold && playerBalance >= questionPrice * multiplier
  );
};

export const canPass = (
  playerBet: number,
  playerBalance: number,
  questionPrice: number,
  auctionBets: Record<number, number> | null,
  multiplier: number,
) => {
  const highestBet = Math.max(0, ...Object.values(auctionBets ?? {}));

  return playerBalance < questionPrice * multiplier || playerBet < highestBet;
};
