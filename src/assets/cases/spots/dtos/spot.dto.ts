export interface SpotDTO {
  id: string;
  name: string;
  active: boolean;
}

export type SpotInput = Omit<SpotDTO, "id">;
