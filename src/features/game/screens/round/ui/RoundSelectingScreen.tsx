import { motion } from "motion/react";
import { PlayerCard } from "~/entities/player";
import {
  GameHeader,
  PlayerBalanceEditor,
  PlayersDock,
  PlayersDockEl,
  useGameBoard,
  usePicker,
  usePlayers,
} from "~/features/game";
import { AnimatedPage } from "~/shared/ui";
import { AnimateFromCenter } from "~/shared/ui/AnimateFromCenter";
import { RoundBoard } from "./RoundBoard";

export const RoundSelectingScreen = () => {
  const picker = usePicker();
  const players = usePlayers();

  const { currentRound } = useGameBoard();

  return (
    <AnimatedPage>
      <GameHeader>
        <p className="text-muted-foreground flex-1 text-xl font-medium italic font-stretch-extra-condensed">
          {currentRound === "round_1" && <>ПЕРВЫЙ РАУНД</>}
          {currentRound === "round_2" && <>ВТОРОЙ РАУНД</>}
        </p>

        {picker && (
          <AnimateFromCenter
            delay={0.6}
            fromClassName="text-7xl"
            toClassName="text-5xl"
          >
            <h2 className="font-bold italic font-stretch-extra-condensed">
              ВЫБИРАЕТ{" "}
              <span className={`text-${picker.color}`}>{picker.name}</span>
            </h2>
          </AnimateFromCenter>
        )}
      </GameHeader>
      <motion.main
        className="flex flex-1 items-center justify-center px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <RoundBoard />
      </motion.main>
      <div className="px-8 pb-6">
        <PlayersDock inDelay={1.2}>
          {players?.map((player) => (
            <PlayersDockEl key={player.id}>
              <PlayerCard player={player}>
                <PlayerBalanceEditor player={player} />
              </PlayerCard>
            </PlayersDockEl>
          ))}
        </PlayersDock>
      </div>
    </AnimatedPage>
  );
};
