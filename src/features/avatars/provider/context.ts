import { createContext, use } from "react";
import type { Avatar } from "~/entities/avatar";
import type { UUID } from "~/shared/model";

interface AvatarsContextType {
  avatars: Avatar[];
  loading: boolean;
  error: Error | null;
  addAvatar: (avatar: Avatar) => Promise<void>;
  deleteAvatar: (avatarId: UUID) => Promise<void>;
  getAvatar: (avatarId: UUID) => Avatar | null;
}

export const AvatarsContext = createContext<AvatarsContextType | null>(null);

export const useAvatars = () => {
  const ctx = use(AvatarsContext);
  if (!ctx) throw new Error("useAvatars must be used within AvatarsProvider");
  return ctx;
};
