import { useState } from "react";
import { PlayerCard } from "~/entities/player";
import {
  useGameBoard,
  useGameMachine,
  usePlayers,
} from "~/features/game/model";
import { GameHeader, PlayerBalanceEditor } from "~/features/game/ui";
import { SpacebarIcon } from "~/shared/icons";
import { AnimatedPage, Button, Hotkey, Kbd } from "~/shared/ui";

export const RoundResultsScreen = () => {
  const [, send] = useGameMachine();
  const { currentRound } = useGameBoard();
  const players = usePlayers();

  const [displayedRound] = useState(currentRound);

  const handleContinue = () => {
    send?.({ type: "game.continue" });
  };

  return (
    <AnimatedPage>
      <GameHeader center>
        <h1 className="text-center text-4xl font-bold italic font-stretch-semi-condensed lg:text-5xl xl:text-6xl">
          {displayedRound === "round_1" && "ПЕРВЫЙ"}
          {displayedRound === "round_2" && "ВТОРОЙ"} РАУНД ЗАВЕРШЕН
        </h1>
      </GameHeader>
      <main className="-mt-[7vh] flex flex-1 flex-col items-center justify-center gap-16">
        <div className="flex w-full flex-wrap justify-center gap-x-4 gap-y-6">
          {players?.map((player) => (
            <PlayerCard
              key={player.id}
              className="max-w-75 min-w-60 flex-1"
              player={player}
              direction="vertical"
            >
              <PlayerBalanceEditor player={player} />
            </PlayerCard>
          ))}
        </div>

        <Hotkey code="Space" onTrigger={handleContinue}>
          <Button
            variant={"secondary"}
            size={"lg"}
            className="relative w-full max-w-100"
            onClick={handleContinue}
          >
            ПРОДОЛЖИТЬ
            <Kbd className="absolute right-3">
              <SpacebarIcon />
            </Kbd>
          </Button>
        </Hotkey>
      </main>
    </AnimatedPage>
  );
};
