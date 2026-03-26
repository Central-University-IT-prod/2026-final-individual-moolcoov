import { motion } from "motion/react";
import type { ComponentProps } from "react";
import { fadeInVariants } from "../lib/motion";
import { cn } from "../lib/utils";

type AnimatedPageProps = ComponentProps<typeof motion.div>;

export const AnimatedPage = ({
  children,
  className,
  ...props
}: AnimatedPageProps) => {
  return (
    <motion.div
      className={cn("flex flex-1 flex-col gap-10", className)}
      variants={fadeInVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      transition={{ ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
};
