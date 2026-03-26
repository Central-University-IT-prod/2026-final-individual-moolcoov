import React from "react";
import {
  type PlayerColor,
  PLAYER_COLORS,
  getColorClass,
} from "~/entities/player";
import { CrossLineIcon } from "~/shared/icons";
import { cn } from "~/shared/lib/utils";

interface ColorSelectProps {
  currentColor: PlayerColor;
  updateColor: (newColor: PlayerColor) => void;
  takenColors: PlayerColor[];
  isReady: boolean;
}

export const ColorSelect = React.memo(
  ({ currentColor, updateColor, takenColors, isReady }: ColorSelectProps) => {
    return (
      <div className="flex flex-wrap gap-4 px-1">
        {PLAYER_COLORS.map((color) => {
          const isTaken = takenColors.includes(color) && color !== currentColor;

          return (
            <button
              key={color}
              className={cn(
                "aspect-square w-8.75 rounded-lg opacity-80 outline-2 outline-offset-4 transition-all ease-out active:scale-[0.85] disabled:pointer-events-none disabled:opacity-50",
                getColorClass(color),
                {
                  "opacity-100": color === currentColor,
                  "outline-transparent": color != currentColor,
                  "pointer-events-none": isReady,
                },
              )}
              onClick={!isReady ? () => updateColor(color) : undefined}
              disabled={isTaken}
            >
              {isTaken && (
                <CrossLineIcon className={"fill-background size-8.75"} />
              )}
            </button>
          );
        })}
      </div>
    );
  },
);
