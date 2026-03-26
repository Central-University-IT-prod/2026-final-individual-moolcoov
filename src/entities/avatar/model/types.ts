import type { UUID } from "~/shared/model";

export interface Avatar {
  id: UUID;
  url?: string;
  data?: Blob;
  size?: number;
  source: "builtin" | "uploaded";
}
