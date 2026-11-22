import type { CategoryDTO } from "@/assets/cases/categories/dtos/category.dto";

export interface ProductDTO {
  id: string;
  name: string;
  description?: string | null;
  price: number | string; // numeric do Postgres chega como string ("6.50")
  picture?: string | null;
  vegetarian: boolean;
  isNew: boolean;
  active: boolean;
  category: CategoryDTO | null;
}

// Dados enviados no cadastro/edição: a API recebe o id da categoria
export interface ProductInput {
  name: string;
  description: string | null;
  price: number;
  picture: string | null;
  categoryId: string;
  vegetarian: boolean;
  isNew: boolean;
  active: boolean;
}
