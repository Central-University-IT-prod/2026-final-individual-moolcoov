import { PlayerCard } from "~/entities/player";
import { normalizeAnswer } from "~/entities/question";
import {
  useFinalAnswers,
  useFinalPlayers,
  useFinalRound,
  useGameMachine,
} from "~/features/game/model";
import {
  GameHeader,
  PlayerBalanceEditor,
  PlayersDock,
  PlayersDockEl,
} from "~/features/game/ui";
import { SpacebarIcon } from "~/shared/icons";
import { cn } from "~/shared/lib/utils";
import { AnimatedPage, Button, Hotkey, Kbd } from "~/shared/ui";

export const FinalResultsScreen = () => {
  const [, send] = useGameMachine();
  const players = useFinalPlayers();
  const answers = useFinalAnswers();
  const final = useFinalRound();

  const handleContinue = () => {
    send?.({ type: "game.continue" });
  };

  return (
    <AnimatedPage>
      <GameHeader center>
        <h1 className="text-center text-4xl font-bold italic font-stretch-semi-condensed lg:text-5xl xl:text-6xl">
          ФИНАЛЬНЫЙ РАУНД ЗАВЕРШЕН
        </h1>
      </GameHeader>
      <main className="-mt-[7vh] flex flex-1 flex-col items-center justify-center gap-16">
        <h1 className="mt-5 text-4xl font-medium">
          ПРАВИЛЬНЫЙ ОТВЕТ: {final?.question.answers[0]}
        </h1>

        <PlayersDock>
          {players?.map((player) => {
            const correct = final?.question.answers.some(
              (answer) =>
                normalizeAnswer(answers?.[player.id] ?? "") ===
                normalizeAnswer(answer),
            );

            return (
              <PlayersDockEl key={player.id}>
                <PlayerCard player={player}>
                  <PlayerBalanceEditor player={player} />
                </PlayerCard>
                <p
                  className={cn("text-2xl font-medium", {
                    "text-positive-foreground": correct,
                    "text-negative-foreground": !correct,
                  })}
                >
                  ОТВЕТ: {answers?.[player.id]}
                </p>
              </PlayersDockEl>
            );
          })}
        </PlayersDock>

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
