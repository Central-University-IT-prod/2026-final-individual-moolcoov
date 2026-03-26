import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useMultiplier } from "~/features/game/model";
import { GameHeader } from "~/features/game/ui";
import { fadeInOut } from "~/shared/lib/motion";
import { cn } from "~/shared/lib/utils";
import { useQuestion, useQuestionMachine } from "../../model";

export const QuestionHeader = () => {
  const [state] = useQuestionMachine();
  const question = useQuestion();
  const multiplier = useMultiplier();

  return (
    <GameHeader>
      <div className="flex-1">
        <p className="text-muted-foreground text-xl font-medium italic font-stretch-extra-condensed">
          {question?.type === "regular" && (
            <>
              {question.theme.title} — {question.price * multiplier}
            </>
          )}
          {question?.type === "cat-in-bag" && "КОТ В МЕШКЕ"}
          {question?.type === "auction" && "АУКЦИОН"}
        </p>
      </div>
      <AnimatePresence mode="wait">
        {state?.matches({ regular: "counting" }) && (
          <motion.div key="counting" {...fadeInOut}>
            <QuestionTimer time={30} />
          </motion.div>
        )}
        {state?.matches({ final: "answering" }) && (
          <motion.div key="answering" {...fadeInOut}>
            <QuestionTimer time={60} />
          </motion.div>
        )}
      </AnimatePresence>
    </GameHeader>
  );
};

const QuestionTimer = ({ time }: { time: number }) => {
  const [, send] = useQuestionMachine();
  const [seconds, setSeconds] = useState(time);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((prev) => {
        if (prev === 0) {
          clearInterval(intervalId);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (seconds > 0) {
      return;
    }

    const t = setTimeout(() => {
      send?.({ type: "question.timeout" });
    }, 1000);

    return () => clearTimeout(t);
  }, [send, seconds]);

  return (
    <h2
      className={cn(
        "text-muted-foreground text-center text-7xl font-bold italic font-stretch-condensed transition",
        {
          "text-negative-foreground": seconds <= 10,
        },
      )}
      style={seconds <= 10 ? { scale: 1 + (10 - seconds) * 0.01 } : undefined}
    >
      00:{seconds < 10 ? `0${seconds}` : seconds}
    </h2>
  );
};
