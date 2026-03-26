import { AnimatePresence, motion } from "motion/react";
import { GameTitle, usePicker } from "~/features/game";
import { fadeInOut } from "~/shared/lib/motion";
import {
  useAnsweringPlayer,
  useQuestion,
  useQuestionMachine,
} from "../../model";
import { AnswerField } from "../widgets/AnswerField";
import { CatBetting } from "../widgets/CatBetting";
import { PlayersDockCat } from "../widgets/PlayersDockCat";
import { QuestionBottom } from "../widgets/QuestionBottom";
import { QuestionMain } from "../widgets/QuestionMain";
import { QuestionText } from "../widgets/QuestionText";
import { SpecialTitle } from "../widgets/SpecialTitle";

export const CatInBagScreen = () => {
  const [state] = useQuestionMachine();
  const picker = usePicker();
  const answeringPlayer = useAnsweringPlayer();
  const question = useQuestion();

  if (!state) {
    return null;
  }

  return (
    <>
      <QuestionMain>
        <AnimatePresence mode="wait">
          {state.matches({ cat_in_bag: "overview" }) && (
            <SpecialTitle title="КОТ В МЕШКЕ" key={"overview"} />
          )}
          {state.matches({ cat_in_bag: "transfering" }) && (
            <GameTitle
              key={"transfering"}
              title={
                <>
                  ПЕРЕДАЙ ВОПРОС,{" "}
                  <span className={`text-${picker?.color}`}>
                    {picker?.name}
                  </span>
                </>
              }
            />
          )}
          {state.matches({ cat_in_bag: "betting" }) && (
            <GameTitle
              key={"betting"}
              title={
                <>
                  СДЕЛАЙ СТАВКУ,{" "}
                  <span className={`text-${answeringPlayer?.color}`}>
                    {answeringPlayer?.name}
                  </span>
                </>
              }
              description={`ТЕМА: ${question?.theme.title}`}
            />
          )}
          {state.matches({ cat_in_bag: "answering" }) && (
            <QuestionText key={"answering"} />
          )}
        </AnimatePresence>
      </QuestionMain>
      <QuestionBottom>
        <AnimatePresence mode="wait">
          {state.matches({ cat_in_bag: "transfering" }) && (
            <PlayersDockCat key={"transfering"} inDelay={0.2} animateExit />
          )}
          {state.matches({ cat_in_bag: "betting" }) && (
            <motion.div key={"betting"} {...fadeInOut}>
              <CatBetting />
            </motion.div>
          )}
          {state.matches({ cat_in_bag: "answering" }) && (
            <motion.div key={"answering"} {...fadeInOut}>
              <AnswerField />
            </motion.div>
          )}
        </AnimatePresence>
      </QuestionBottom>
    </>
  );
};
