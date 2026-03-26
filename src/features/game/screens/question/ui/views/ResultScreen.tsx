import { motion } from "motion/react";
import type { PropsWithChildren } from "react";
import { fadeInOut } from "~/shared/lib/motion";
import { cn } from "~/shared/lib/utils";
import { QuestionMain } from "../widgets/QuestionMain";

interface QuestionResultProps {
  title: string;
  description?: string;
  positive?: boolean;
}

export const ResultScreen = ({
  title,
  description,
  positive = false,
  children,
}: PropsWithChildren<QuestionResultProps>) => {
  return (
    <>
      <motion.div
        className={cn(
          "fixed inset-0 -z-10 h-screen w-screen",
          positive ? "bg-positive" : "bg-negative",
        )}
        {...fadeInOut}
      />
      <QuestionMain>
        <div className="w-full max-w-400 text-center">
          <h1
            className={cn(
              "text-center text-8xl font-bold italic",
              positive
                ? "text-positive-foreground"
                : "text-negative-foreground",
            )}
          >
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                "mt-5 text-3xl font-medium",
                positive
                  ? "text-positive-foreground/60"
                  : "text-negative-foreground/60",
              )}
            >
              {description}
            </p>
          )}
        </div>
      </QuestionMain>
      <div className="flex h-60 items-center justify-center">{children}</div>
    </>
  );
};
