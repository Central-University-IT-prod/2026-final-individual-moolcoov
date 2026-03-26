import type { UUID } from "~/shared/model";
import type { PlayerCode } from "./code";
import type { PlayerColor } from "./color";

export interface Player {
  id: number;
  name: string;
  color: PlayerColor;
  avatarId: UUID;
  balance: number;
  code: PlayerCode;
}
