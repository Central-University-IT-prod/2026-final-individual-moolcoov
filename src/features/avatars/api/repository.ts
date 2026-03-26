import type { Avatar } from "~/entities/avatar";
import { AVATARS_STORE, canStoreFile, getDB } from "~/shared/api";
import type { UUID } from "~/shared/model";

export const getAvatars = async () => {
  const db = await getDB();
  return db.getAll(AVATARS_STORE) as Promise<Avatar[]>;
};

export const addAvatar = async (avatar: Avatar) => {
  const db = await getDB();

  if (!(await canStoreFile(avatar.size!))) {
    throw Error("Not enough space");
  }

  return db.add(AVATARS_STORE, avatar);
};

export const deleteAvatar = async (avatarId: UUID) => {
  const db = await getDB();
  await db.delete(AVATARS_STORE, avatarId);
};
