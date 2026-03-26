import React from "react";
import type { Avatar } from "../model";

interface AvatarImageProps extends React.ComponentProps<"img"> {
  avatar: Avatar;
}

export const AvatarImage = ({ avatar, ...props }: AvatarImageProps) => {
  const src = React.useMemo(
    () =>
      avatar.source === "builtin"
        ? avatar.url!
        : URL.createObjectURL(avatar.data!),
    [avatar.data, avatar.source, avatar.url],
  );

  return <img src={src} alt={`Аватарка ${avatar.id}`} {...props} />;
};
