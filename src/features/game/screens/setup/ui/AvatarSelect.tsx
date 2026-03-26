import React from "react";
import { AvatarImage } from "~/entities/avatar";
import { useAvatars, useAvatarUpload } from "~/features/avatars";
import { CrossLineIcon, PlusIcon, XIcon } from "~/shared/icons";
import { cn } from "~/shared/lib/utils";
import type { UUID } from "~/shared/model";
import { Button } from "~/shared/ui";

interface AvatarSelectProps {
  isReady: boolean;
  currentAvatar?: UUID;
  updateAvatar: (newAvatar: UUID) => void;
  takenAvatars: UUID[];
}

export const AvatarSelect = React.memo(
  ({
    isReady,
    currentAvatar,
    updateAvatar,
    takenAvatars,
  }: AvatarSelectProps) => {
    const { avatars, deleteAvatar } = useAvatars();
    const { inputRef, openFileDialog, handleFileChange } = useAvatarUpload();

    return (
      <div className="flex flex-wrap gap-3.5">
        {avatars?.map((avatar) => {
          const isTaken =
            takenAvatars.includes(avatar.id) && currentAvatar !== avatar.id;

          return (
            <div className="relative" key={avatar.id}>
              <button
                className={cn(
                  "bg-muted relative flex size-12 items-center justify-center overflow-hidden rounded-lg border opacity-60 transition-all ease-out active:scale-[0.9] disabled:pointer-events-none disabled:opacity-50",
                  {
                    "opacity-100": currentAvatar === avatar.id,
                    "pointer-events-none": isReady,
                  },
                )}
                onClick={!isReady ? () => updateAvatar(avatar.id) : undefined}
                disabled={isTaken}
              >
                {isTaken && (
                  <CrossLineIcon className="fill-muted absolute inset-0 size-12" />
                )}
                <AvatarImage avatar={avatar} />
              </button>
              {!takenAvatars.includes(avatar.id) &&
                avatar.source === "uploaded" && (
                  <Button
                    variant={"ghost"}
                    size={"icon-sm"}
                    className="absolute -top-4 -right-4 z-10"
                    onClick={() => void deleteAvatar(avatar.id)}
                  >
                    <XIcon className="fill-muted-foreground/50" />
                  </Button>
                )}
            </div>
          );
        })}
        <button
          className="bg-muted flex size-12 items-center justify-center rounded-lg border opacity-70 transition-all ease-out active:scale-[0.9]"
          onClick={() => openFileDialog()}
        >
          <PlusIcon className="fill-muted-foreground size-4" />
        </button>

        <input
          type="file"
          className="hidden"
          ref={inputRef}
          onChange={(e) => void handleFileChange(e)}
          accept="image/jpeg, image/png"
        />
      </div>
    );
  },
);
