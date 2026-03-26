import type { ComponentProps } from "react";
import { BalanceText, PlayerCard, type Player } from "~/entities/player";
import { useMultiplier, usePlayers } from "~/features/game/model";
import {
  PlayerBalanceEditor,
  PlayersDock,
  PlayersDockEl,
} from "~/features/game/ui";
import { LottieCoinIcon } from "~/shared/icons";
import { Button } from "~/shared/ui";
import { useAuctionPlayer, useQuestion, useQuestionMachine } from "../../model";

export const PlayersDockAuction = (
  props: ComponentProps<typeof PlayersDock>,
) => {
  const players = usePlayers();

  return (
    <PlayersDock {...props}>
      {players?.map((player) => (
        <PlayersDockEl key={player.id}>
          <PlayerCard player={player}>
            <PlayerBalanceEditor player={player} />
          </PlayerCard>
          <AuctionBetting player={player} />
        </PlayersDockEl>
      ))}
    </PlayersDock>
  );
};

interface AuctionBettingProps {
  player: Player;
}

const AuctionBetting = ({ player }: AuctionBettingProps) => {
  const multiplier = useMultiplier();
  const question = useQuestion();
  const { bet, canBet, canAllIn, canPass, passed, allIn } = useAuctionPlayer(
    player,
    question?.price ?? 0,
  );
  const [, send] = useQuestionMachine();

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-2xl font-medium font-stretch-semi-condensed">
        Ставка:
      </h3>
      {passed ? (
        <p className="text-coin-foreground text-[34px] font-medium font-stretch-semi-condensed">
          ПАС
        </p>
      ) : (
        <div className="flex items-center justify-between gap-3 overflow-x-hidden">
          <div className="flex w-full items-center gap-2 overflow-x-hidden">
            <LottieCoinIcon className="size-10" />
            <BalanceText balance={bet} className="text-4xl" />
          </div>
          {allIn ? (
            <p className="text-coin-foreground text-[34px] font-medium text-nowrap font-stretch-semi-condensed">
              ВА-БАНК
            </p>
          ) : (
            <div className="flex gap-2">
              <Button
                type="button"
                size={"lg"}
                variant={"secondary"}
                disabled={!canBet}
                onClick={() =>
                  send?.({ type: "auction.bet", playerId: player.id })
                }
              >
                {bet === 0 ? `+${(question?.price ?? 0) * multiplier}` : "+100"}
              </Button>
              <Button
                type="button"
                size={"lg"}
                variant={"secondary"}
                disabled={!canAllIn}
                onClick={() =>
                  send?.({ type: "auction.allin", playerId: player.id })
                }
              >
                ВА-БАНК
              </Button>
              <Button
                type="button"
                size={"lg"}
                variant={"secondary"}
                disabled={!canPass}
                onClick={() =>
                  send?.({ type: "auction.pass", playerId: player.id })
                }
              >
                ПАС
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
