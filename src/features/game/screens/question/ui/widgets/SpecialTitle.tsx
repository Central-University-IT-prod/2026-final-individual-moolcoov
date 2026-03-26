import { motion } from "motion/react";
import { fadeOut } from "~/shared/lib/motion";

export const SpecialTitle = ({
  title,
  delay = 0,
}: {
  title: string;
  delay?: number;
}) => {
  return (
    <motion.div className="flex flex-col gap-8" {...fadeOut}>
      {[0, 1, 2].map((i) => (
        <motion.h1
          key={i}
          className="text-7xl font-bold italic font-stretch-semi-condensed"
          initial={{ y: "40%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ ease: "easeOut", delay: delay + i * 0.1 }}
        >
          {title}
        </motion.h1>
      ))}
    </motion.div>
  );
};
