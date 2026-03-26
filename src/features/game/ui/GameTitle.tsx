import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeInOut } from "~/shared/lib/motion";
import { cn } from "~/shared/lib/utils";

interface CallTitleProps {
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  variant?: "neutral" | "positive" | "negative";
}

export const GameTitle = ({
  title,
  description,
  variant,
  className,
}: CallTitleProps) => {
  return (
    <motion.div
      className={cn("w-full max-w-400 text-center", className)}
      {...fadeInOut}
    >
      <h1
        className={cn(
          "text-7xl font-bold text-balance italic font-stretch-semi-condensed",
          {
            "text-positive-foreground": variant === "positive",
            "text-negative-foreground": variant === "negative",
          },
        )}
      >
        {title}
      </h1>
      {description && (
        <p
          className={cn(
            "text-muted-foreground mt-5 text-3xl font-medium text-balance",
            {
              "text-positive-foreground/60": variant === "positive",
              "text-negative-foreground/60": variant === "negative",
            },
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};
