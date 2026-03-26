import { AnimatePresence, motion } from "motion/react";
import { fadeInOut } from "~/shared/lib/motion";
import { useQuestionMachine } from "../../model";
import { AnswerField } from "../widgets/AnswerField";
import { PlayersDockRegular } from "../widgets/PlayersDockRegular";
import { QuestionBottom } from "../widgets/QuestionBottom";
import { QuestionMain } from "../widgets/QuestionMain";
import { QuestionText } from "../widgets/QuestionText";

export const RegularScreen = () => {
  const [state] = useQuestionMachine();

  if (!state) {
    return null;
  }

  return (
    <>
      <QuestionMain>
        <QuestionText />
      </QuestionMain>
      <QuestionBottom>
        <AnimatePresence mode="wait">
          {state.matches({ regular: "counting" }) && (
            <PlayersDockRegular key={"players"} animateExit outDelay={1} />
          )}
          {state.matches({ regular: "answering" }) && (
            <motion.div key={"answering"} {...fadeInOut}>
              <AnswerField />
            </motion.div>
          )}
        </AnimatePresence>
      </QuestionBottom>
    </>
  );
};
