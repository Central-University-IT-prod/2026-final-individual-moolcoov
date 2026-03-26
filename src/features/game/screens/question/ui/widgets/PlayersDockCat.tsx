import type { ComponentProps } from "react";
import { getCodeLabel, PlayerCard } from "~/entities/player";
import { usePickerId, usePlayers } from "~/features/game/model";
import {
  PlayerBalanceEditor,
  PlayersDock,
  PlayersDockEl,
} from "~/features/game/ui";
import { Button, Hotkey, Kbd } from "~/shared/ui";
import { useQuestionMachine } from "../../model";

export const PlayersDockCat = (props: ComponentProps<typeof PlayersDock>) => {
  const players = usePlayers();
  const pickerId = usePickerId();
  const [, send] = useQuestionMachine();

  const handleTransfer = (playerId: number) => {
    send?.({ type: "cat.transfer", playerId });
  };

  return (
    <PlayersDock {...props}>
      {players
        ?.filter((player) => player.id !== pickerId)
        .map((player) => (
          <PlayersDockEl key={player.id}>
            <PlayerCard player={player}>
              <PlayerBalanceEditor player={player} />
            </PlayerCard>

            <Hotkey
              code={player.code}
              onTrigger={() => handleTransfer(player.id)}
            >
              <Button
                variant={"secondary"}
                className="relative w-full"
                size={"lg"}
                onClick={() => handleTransfer(player.id)}
              >
                ПЕРЕДАТЬ{" "}
                <Kbd className="absolute right-3">
                  {getCodeLabel(player.code)}
                </Kbd>
              </Button>
            </Hotkey>
          </PlayersDockEl>
        ))}
    </PlayersDock>
  );
};
