import { motion, type Easing, type MotionStyle } from "motion/react";
import { useEffect, useState, type ComponentProps } from "react";
import { cn } from "../lib/utils";

interface AnimateFromCenterProps extends ComponentProps<typeof motion.div> {
  duration?: number;
  delay?: number;
  ease?: Easing | Easing[];

  top?: string | number;

  from?: MotionStyle;
  to?: MotionStyle;

  fromClassName?: string;
  toClassName?: string;
}

export function AnimateFromCenter({
  children,
  transition,

  duration = 0.8,
  delay,
  ease = "anticipate",

  top = "45%",

  from,
  to,

  fromClassName,
  toClassName,

  className,

  ...props
}: AnimateFromCenterProps) {
  const [centered, setCentered] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setCentered(false), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      layout
      style={
        centered
          ? {
              position: "fixed",
              top: top,
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 9999,
              ...from,
            }
          : { ...to }
      }
      transition={{ layout: { duration, delay, ease }, ...transition }}
      className={cn(centered ? fromClassName : toClassName, className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
