import { PlayerCard } from "~/entities/player";
import { useGameMachine, usePlayers } from "~/features/game/model";
import { GameHeader, PlayersDock, PlayersDockEl } from "~/features/game/ui";
import { SpacebarIcon } from "~/shared/icons";
import { Button, Hotkey, Kbd } from "~/shared/ui";

export const ResultsScreen = () => {
  const players = usePlayers();
  const [, send] = useGameMachine();

  const sortedPlayers = players?.sort((a, b) => b.balance - a.balance) ?? [];

  const handleFinish = () => {
    send?.({ type: "game.finish" });
  };

  return (
    <>
      <GameHeader center>
        <h1 className="text-6xl font-bold italic font-stretch-semi-condensed">
          ИГРА ЗАВЕРШЕНА
        </h1>
      </GameHeader>
      <main className="flex flex-1 flex-col items-center justify-center gap-16">
        <div className="flex flex-col gap-8">
          <h2 className="text-coin-foreground text-4xl font-bold italic">
            ПОБЕДИТЕЛЬ
          </h2>

          <PlayerCard player={sortedPlayers[0]} direction="vertical" />
        </div>

        <PlayersDock>
          {sortedPlayers.slice(1)?.map((player) => (
            <PlayersDockEl key={player.id}>
              <PlayerCard
                player={player}
                direction="vertical"
                className="scale-[0.9]"
              />
            </PlayersDockEl>
          ))}
        </PlayersDock>

        <Hotkey code="Space" onTrigger={handleFinish}>
          <Button
            variant={"secondary"}
            size={"lg"}
            className="relative w-full max-w-100"
            onClick={handleFinish}
          >
            ЗАВЕРШИТЬ
            <Kbd className="absolute right-3">
              <SpacebarIcon />
            </Kbd>
          </Button>
        </Hotkey>
      </main>
    </>
  );
};
