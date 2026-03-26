import { motion, stagger } from "motion/react";
import { useState } from "react";
import { GameHeader } from "~/features/game/ui";
import { PlusIcon, XIcon } from "~/shared/icons";
import { fadeInVariants } from "~/shared/lib/motion";
import { AnimatedPage, Button } from "~/shared/ui";
import { AnimateFromCenter } from "~/shared/ui/AnimateFromCenter";
import { useSetupPlayers } from "../model";
import { MAX_PLAYERS, MIN_PLAYERS } from "../model/config";
import { SetupPlayerCard } from "./SetupPlayerCard";

const cardsVariants = {
  hidden: fadeInVariants.hidden,
  visible: {
    ...fadeInVariants.visible,

    transition: {
      delayChildren: stagger(0.15, { startDelay: 1.7 }),
      delay: 1.7,
    },
  },
};

export const SetupScreen = () => {
  const {
    playerForms,
    updatePlayerForm,
    takenAvatars,
    takenColors,
    addPlayer,
    deletePlayer,
  } = useSetupPlayers();

  const [animate, setAnimate] = useState(true);

  const handleAdd = () => {
    addPlayer();
    setAnimate(false);
  };

  const handleDelete = () => {
    deletePlayer();
    setAnimate(false);
  };

  return (
    <AnimatedPage>
      <GameHeader center>
        <AnimateFromCenter delay={1.2} ease="anticipate">
          <h1 className="text-center text-6xl font-bold italic font-stretch-condensed">
            КТО БУДЕТ ИГРАТЬ?
          </h1>
        </AnimateFromCenter>
      </GameHeader>
      <main className="flex flex-1 flex-col items-center gap-10 py-16">
        <div className="-mt-[5vh] flex w-full flex-1 content-center items-center justify-center px-8">
          <motion.div
            variants={cardsVariants}
            initial="hidden"
            animate="visible"
            className="flex max-w-375 flex-wrap content-center items-center justify-center gap-x-10 gap-y-12"
          >
            {playerForms.map((playerForm, i) => (
              <motion.div
                className="relative max-w-110 min-w-90 flex-2"
                key={playerForm.id}
                variants={animate ? fadeInVariants : undefined}
                animate={animate ? undefined : { opacity: 1 }}
              >
                <SetupPlayerCard
                  playerForm={playerForm}
                  updatePlayerForm={updatePlayerForm}
                  takenAvatars={takenAvatars}
                  takenColors={takenColors}
                />
                {i === playerForms.length - 1 &&
                  playerForms.length > MIN_PLAYERS && (
                    <Button
                      variant={"ghost"}
                      size={"icon-sm"}
                      className="absolute -top-4 -right-4 z-10"
                      onClick={handleDelete}
                    >
                      <XIcon className="fill-muted-foreground/50" />
                    </Button>
                  )}
              </motion.div>
            ))}
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <Button
            variant={"ghost"}
            className="text-muted-foreground"
            onClick={handleAdd}
            disabled={playerForms.length >= MAX_PLAYERS}
          >
            <PlusIcon data-icon="inline-start" />
            ДОБАВИТЬ ИГРОКА
          </Button>
        </motion.div>
      </main>
    </AnimatedPage>
  );
};
