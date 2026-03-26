import React from "react";
import {
  getCodeLabel,
  isNameTooLong,
  isValidName,
  type PlayerColor,
} from "~/entities/player";
import { cn } from "~/shared/lib/utils";
import type { UUID } from "~/shared/model";
import {
  Button,
  Hotkey,
  Kbd,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/shared/ui";
import type { CreatePlayerForm } from "../model";
import { AvatarSelect } from "./AvatarSelect";
import { ColorSelect } from "./ColorSelect";

interface SetupPlayerCardProps {
  playerForm: CreatePlayerForm;
  updatePlayerForm: (id: number, updates: Partial<CreatePlayerForm>) => void;
  takenColors: PlayerColor[];
  takenAvatars: UUID[];
}

export const SetupPlayerCard = React.memo(
  ({
    playerForm,
    updatePlayerForm,
    takenColors,
    takenAvatars,
  }: SetupPlayerCardProps) => {
    const updateName = React.useCallback(
      (newName: string) => {
        updatePlayerForm(playerForm.id, { name: newName });
      },
      [playerForm.id, updatePlayerForm],
    );

    const updateAvatar = React.useCallback(
      (newAvatar: UUID) => {
        updatePlayerForm(playerForm.id, { avatarId: newAvatar });
      },
      [updatePlayerForm, playerForm.id],
    );

    const updateColor = React.useCallback(
      (newColor: PlayerColor) => {
        updatePlayerForm(playerForm.id, { color: newColor });
      },
      [updatePlayerForm, playerForm.id],
    );

    const toggleReady = React.useCallback(() => {
      updatePlayerForm(playerForm.id, { isReady: !playerForm.isReady });
    }, [updatePlayerForm, playerForm.id, playerForm.isReady]);

    return (
      <div className="w-full">
        <AvatarSelect
          isReady={playerForm.isReady}
          currentAvatar={playerForm.avatarId}
          updateAvatar={updateAvatar}
          takenAvatars={takenAvatars}
        />
        <input
          id={`player-name-${playerForm.id}`}
          placeholder={`ИГРОК ${playerForm.id + 1}`}
          className={cn(
            "mt-4.5 w-full indent-0.5 text-6xl font-bold italic font-stretch-condensed placeholder:transition-colors focus-visible:outline-0",
            {
              "placeholder:text-foreground": playerForm.isReady,
            },
          )}
          value={playerForm.name}
          onChange={(e) => updateName(e.currentTarget.value)}
          disabled={playerForm.isReady}
        />
        <div className="mt-6">
          <ColorSelect
            isReady={playerForm.isReady}
            currentColor={playerForm.color}
            updateColor={updateColor}
            takenColors={takenColors}
          />
        </div>
        <Hotkey code={playerForm.code} onTrigger={toggleReady}>
          <Tooltip>
            <TooltipTrigger asChild>
              <div>
                <Button
                  variant={playerForm.isReady ? "default" : "secondary"}
                  size={"lg"}
                  className="relative mt-5 w-full"
                  onClick={toggleReady}
                  disabled={
                    playerForm.name != "" && !isValidName(playerForm.name)
                  }
                >
                  Я ГОТОВ{" "}
                  <Kbd className="absolute right-3">
                    {getCodeLabel(playerForm.code)}
                  </Kbd>
                </Button>
              </div>
            </TooltipTrigger>
            {playerForm.name != "" && !isValidName(playerForm.name) && (
              <TooltipContent side="bottom">
                Имя слишком{" "}
                {isNameTooLong(playerForm.name) ? "длинное" : "короткое"}
              </TooltipContent>
            )}
          </Tooltip>
        </Hotkey>
      </div>
    );
  },
);
