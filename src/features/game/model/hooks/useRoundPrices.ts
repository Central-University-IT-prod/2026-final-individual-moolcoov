import { BASE_PRICES } from "../../../questions/model/prices";
import { useMultiplier } from "./useMultiplier";

export const useRoundPrices = () => {
  const multiplier = useMultiplier();
  return BASE_PRICES.map((price) => price * multiplier);
};
