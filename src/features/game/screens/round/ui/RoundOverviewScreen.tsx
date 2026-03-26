import { useGameBoard } from "~/features/game/model";
import { GameHeader, GameTitle } from "~/features/game/ui";
import { AnimatedPage } from "~/shared/ui";

export const RoundOverviewScreen = () => {
  const { currentRound } = useGameBoard();

  return (
    <AnimatedPage>
      <GameHeader />
      <main className="flex flex-1 items-center justify-center">
        <GameTitle
          className="-mt-[15vh]"
          title={
            <>
              {currentRound === "round_1" && "ПЕРВЫЙ"}
              {currentRound === "round_2" && "ВТОРОЙ"} РАУНД
            </>
          }
        />
      </main>
    </AnimatedPage>
  );
};
