import { useSelector } from "@xstate/react";
import type { Player } from "~/entities/player";
import { useMultiplier } from "~/features/game/model";
import {
  canAllIn as canAllInF,
  canBet as canBetF,
  canPass as canPassF,
} from "../auction.logic";
import { useQuestionMachine } from "./useQuestionMachine";

export const useAuction = () => {
  const [, , actor] = useQuestionMachine();

  return useSelector(actor, (state) => ({
    auctionBets: state?.context.auctionBets ?? null,
    auctionAllInAmount: state?.context.auctionAllInAmount ?? null,
    auctionPassedIds: state?.context.auctionPassedIds ?? null,
  }));
};

export const useAuctionPlayer = (player: Player, questionPrice: number) => {
  const { auctionBets, auctionAllInAmount, auctionPassedIds } = useAuction();
  const multiplier = useMultiplier();

  const bet = auctionBets?.[player.id] ?? 0;
  const passed = auctionPassedIds?.includes(player.id);
  const allIn = bet === auctionAllInAmount;

  const canBet =
    !passed &&
    canBetF(
      player.balance,
      questionPrice,
      auctionAllInAmount,
      auctionBets,
      multiplier,
    );
  const canAllIn =
    !passed &&
    canAllInF(
      player.balance,
      questionPrice,
      auctionAllInAmount,
      auctionBets,
      multiplier,
    );
  const canPass =
    !passed &&
    canPassF(bet, player.balance, questionPrice, auctionBets, multiplier);

  return { bet, canBet, canAllIn, canPass, passed, allIn };
};
