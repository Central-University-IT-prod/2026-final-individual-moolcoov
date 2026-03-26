import { openDB } from "idb";
import { AVATARS_STORE } from "./constants";

const DB_NAME = "jeopardyDB";
const VERSION = 1;

export const getDB = async () => {
  return openDB(DB_NAME, VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(AVATARS_STORE)) {
        db.createObjectStore(AVATARS_STORE, {
          keyPath: "id",
        });
      }
    },
  });
};
