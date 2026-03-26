import { motion } from "motion/react";
import { fadeInOut } from "~/shared/lib/motion";
import { useQuestion } from "../../model";

export const QuestionText = () => {
  const question = useQuestion();

  return (
    <motion.div className="w-full max-w-400" {...fadeInOut}>
      <h1 className="text-center text-7xl leading-22 font-bold text-balance">
        {question?.title}
      </h1>
    </motion.div>
  );
};
