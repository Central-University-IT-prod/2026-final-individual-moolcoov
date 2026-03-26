import type { PlayerCode, PlayerColor } from "~/entities/player";
import type { UUID } from "~/shared/model";

export interface CreatePlayerForm {
  id: number;
  name: string;
  color: PlayerColor;
  avatarId: UUID;
  isReady: boolean;
  code: PlayerCode;
}
