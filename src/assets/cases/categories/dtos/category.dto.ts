export interface CategoryDTO {
  id: string;
  name: string;
  icon?: string | null;
  displayOrder: number;
  active: boolean;
}

// Dados enviados no cadastro/edição (tudo menos o id)
export type CategoryInput = Omit<CategoryDTO, "id">;
