import { useMultiplier } from "~/features/game/model";
import { LottieCoinIcon } from "~/shared/icons";
import { Button } from "~/shared/ui";
import { useQuestionMachine } from "../../model";

export const CatBetting = () => {
  return (
    <div className="flex items-center gap-10">
      <BetButton amount={100} />
      <span className="text-muted-foreground text-5xl font-medium font-stretch-condensed">
        или
      </span>
      <BetButton amount={500} />
    </div>
  );
};

interface BetButtonProps {
  amount: number;
}

const BetButton = ({ amount }: BetButtonProps) => {
  const multiplier = useMultiplier();
  const [, send] = useQuestionMachine();

  return (
    <Button
      variant={"secondary"}
      size={"xl"}
      onClick={() => send?.({ type: "cat.bet", amount })}
    >
      <LottieCoinIcon className="size-13" data-icon="inline-start" />
      <span className="text-coin-foreground font-medium italic font-stretch-semi-condensed">
        {amount * multiplier}
      </span>
    </Button>
  );
};
