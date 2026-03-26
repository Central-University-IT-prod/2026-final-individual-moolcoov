import { PlayerCard } from "~/entities/player";
import { useFinalPlayers } from "~/features/game/model";
import {
  GameHeader,
  GameTitle,
  PlayersDock,
  PlayersDockEl,
} from "~/features/game/ui";
import { AnimatedPage } from "~/shared/ui";

export const FinalOverviewScreen = () => {
  const players = useFinalPlayers();

  return (
    <AnimatedPage>
      <GameHeader />
      <main className="flex flex-1 items-center justify-center">
        <GameTitle
          className="-mt-[15vh]"
          title="ФИНАЛЬНЫЙ РАУНД"
          description="УЧАСТВУЮТ ИГРОКИ С ПОЛОЖИТЕЛЬНЫМ БАЛАНСОМ"
        />
      </main>
      <div className="mx-8 mb-6">
        <PlayersDock>
          {players?.map((player) => (
            <PlayersDockEl key={player.id}>
              <PlayerCard player={player} />
            </PlayersDockEl>
          ))}
        </PlayersDock>
      </div>
    </AnimatedPage>
  );
};
