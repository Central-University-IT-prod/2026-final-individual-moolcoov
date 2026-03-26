import { GameHeader, GameTitle } from "~/features/game/ui";
import { AnimatedPage } from "~/shared/ui";

export const FinalCancelledScreen = () => {
  return (
    <AnimatedPage className="bg-negative">
      <GameHeader />
      <main className="flex flex-1 items-center justify-center">
        <GameTitle
          className="-mt-[20vh]"
          variant="negative"
          title="ФИНАЛЬНЫЙ РАУНД ОТМЕНЕН"
          description="НЕТ ИГРОКОВ С ПОЛОЖИТЕЛЬНЫМ БАЛАНСОМ"
        />
      </main>
    </AnimatedPage>
  );
};
