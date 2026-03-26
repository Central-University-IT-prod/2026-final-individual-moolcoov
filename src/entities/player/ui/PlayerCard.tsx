import { animate } from "motion";
import { motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, type ComponentProps } from "react";
import { AvatarImage } from "~/entities/avatar";
import { useAvatars } from "~/features/avatars";
import { LottieCoinIcon } from "~/shared/icons";
import { cn } from "~/shared/lib/utils";
import { getColorClass, type Player } from "../model";

interface PlayerCardProps extends ComponentProps<"div"> {
  player: Player;
  direction?: "horizontal" | "vertical";
  animateFrom?: number;
}

export const PlayerCard = ({
  player,
  direction = "horizontal",
  className,
  animateFrom,
  children,
  ...props
}: PlayerCardProps) => {
  const { getAvatar } = useAvatars();

  const avatar = player.avatarId ? getAvatar(player.avatarId) : null;

  return (
    <div
      className={cn(
        "flex items-center gap-6",
        {
          "flex-col": direction === "vertical",
        },
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "aspect-square w-20 min-w-20 overflow-hidden rounded-lg p-1",
          getColorClass(player.color),
          {
            "w-18": direction === "vertical",
          },
        )}
      >
        {avatar && (
          <AvatarImage
            avatar={avatar}
            className="aspect-square rounded object-cover"
          />
        )}
      </div>
      <div
        className={cn("flex w-full flex-col gap-2 overflow-hidden", {
          "items-center gap-3": direction === "vertical",
        })}
      >
        <h3 className="overflow-hidden text-5xl font-semibold text-ellipsis italic font-stretch-semi-condensed">
          {player.name}
        </h3>
        <div
          className={cn(
            "flex h-9 w-full items-center gap-2 overflow-x-hidden",
            {
              "justify-center": direction === "vertical",
            },
          )}
        >
          <LottieCoinIcon className="size-8 min-w-8" />
          <BalanceText
            balance={player.balance}
            className={cn("text-3xl", {
              "flex-1": direction === "horizontal",
            })}
            animateFrom={animateFrom}
          />
          {children}
        </div>
      </div>
    </div>
  );
};

interface BalanceTextProps extends React.ComponentProps<typeof motion.pre> {
  balance: number;
  animateFrom?: number;
}

export const BalanceText = ({
  balance,
  className,
  animateFrom,
  ...props
}: BalanceTextProps) => {
  const count = useMotionValue(animateFrom ?? balance);
  const rounded = useTransform(() => Math.round(count.get()));

  useEffect(() => {
    if (animateFrom === undefined) {
      return;
    }

    const controls = animate(count, balance, { duration: 2, delay: 1 });

    return () => controls.stop();
  }, [balance, animateFrom, count]);

  return (
    <motion.span
      className={cn(
        "text-coin-foreground overflow-hidden font-medium text-ellipsis italic font-stretch-semi-condensed",
        {
          "text-negative-foreground": balance < 0,
        },
        className,
      )}
      title={balance.toString()}
      {...props}
    >
      {animateFrom === undefined ? balance : rounded}
    </motion.span>
  );
};
