import type { Player } from "~/entities/player";
import { isValidName, normalizeName } from "~/entities/player";
import type { CreatePlayerForm } from "./types";

export const mapFormToPlayer = (playerForm: CreatePlayerForm): Player => ({
  id: playerForm.id,
  name: isValidName(playerForm.name)
    ? normalizeName(playerForm.name)
    : `ИГРОК ${playerForm.id + 1}`,
  color: playerForm.color,
  avatarId: playerForm.avatarId,
  code: playerForm.code,
  balance: 0,
});
