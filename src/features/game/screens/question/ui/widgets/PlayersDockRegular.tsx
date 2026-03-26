import type { ComponentProps } from "react";
import { useState } from "react";
import { getCodeLabel, PlayerCard } from "~/entities/player";
import { usePlayers } from "~/features/game/model";
import {
  PlayerBalanceEditor,
  PlayersDock,
  PlayersDockEl,
} from "~/features/game/ui";
import { Button, Hotkey, Kbd } from "~/shared/ui";
import { useAnsweredPlayerIds, useQuestionMachine } from "../../model";

export const PlayersDockRegular = (
  props: ComponentProps<typeof PlayersDock>,
) => {
  const [buzzed, setBuzzed] = useState<number | null>(null);
  const players = usePlayers();
  const [, send] = useQuestionMachine();
  const answeredPlayerIds = useAnsweredPlayerIds();

  const handleBuzz = (playerId: number) => {
    if (buzzed !== null || answeredPlayerIds.includes(playerId)) {
      return;
    }

    send?.({ type: "player.buzz", playerId: playerId });
    setBuzzed(playerId);
  };

  return (
    <PlayersDock {...props}>
      {players?.map((player) => (
        <PlayersDockEl key={player.id}>
          <PlayerCard player={player}>
            <PlayerBalanceEditor player={player} />
          </PlayerCard>

          <Hotkey code={player.code} onTrigger={() => handleBuzz(player.id)}>
            <Button
              variant={player.id === buzzed ? "default" : "secondary"}
              className="relative w-full"
              size={"lg"}
              onClick={() => handleBuzz(player.id)}
              disabled={answeredPlayerIds.includes(player.id)}
            >
              ЗНАЮ ОТВЕТ{" "}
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
