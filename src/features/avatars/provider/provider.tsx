import {
  useCallback,
  useEffect,
  useState,
  type FC,
  type PropsWithChildren,
} from "react";
import type { Avatar } from "~/entities/avatar";
import { DEFAULT_AVATARS } from "~/shared/data/avatars";
import type { UUID } from "~/shared/model";
import {
  addAvatar as addAvatarToDB,
  deleteAvatar as deleteAvatarFromDB,
  getAvatars,
} from "../api";
import { AvatarsContext } from "./context";

export const AvatarsProvider: FC<PropsWithChildren> = ({ children }) => {
  const [avatars, setAvatars] = useState<Avatar[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const addAvatar = useCallback(async (avatar: Avatar) => {
    try {
      await addAvatarToDB(avatar);
      setAvatars((prev) => [...prev, avatar]);
    } catch (e) {
      console.error("Failed to add avatar:", e);
      throw e;
    }
  }, []);

  const deleteAvatar = useCallback(async (avatarId: UUID) => {
    try {
      await deleteAvatarFromDB(avatarId);
      setAvatars((prev) => prev.filter((avatar) => avatar.id !== avatarId));
    } catch (e) {
      console.error("Failed to delete avatar:", e);
      throw e;
    }
  }, []);

  const getAvatar = (avatarId: UUID) =>
    avatars.find((avatar) => avatar.id === avatarId) ?? null;

  useEffect(() => {
    let mounted = true;

    getAvatars()
      .then((res) => {
        if (mounted) {
          setAvatars([...DEFAULT_AVATARS, ...res]);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (mounted) {
          console.error("Failed to fetch avatars:", e);
          setError(e instanceof Error ? e : new Error(String(e)));
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <AvatarsContext
      value={{ avatars, loading, error, addAvatar, deleteAvatar, getAvatar }}
    >
      {children}
    </AvatarsContext>
  );
};
