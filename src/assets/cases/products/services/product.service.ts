import { api } from '@/lib/axios'
import type { ProductDTO, ProductInput } from '../dtos/product.dto'

const ENDPOINT = '/products'

export const ProductService = {
  async listAll(categoryId?: string): Promise<ProductDTO[]> {
    const result = await api.get<ProductDTO[]>(ENDPOINT, {
      params: { categoryId },
    })
    return result.data
  },

  // O CMS lista também os produtos inativos
  async listAllWithInactive(): Promise<ProductDTO[]> {
    const result = await api.get<ProductDTO[]>(ENDPOINT, {
      params: { includeInactive: true },
    })
    return result.data
  },

  async create(data: ProductInput): Promise<ProductDTO> {
    const result = await api.post<ProductDTO>(ENDPOINT, data)
    return result.data
  },

  async update(id: string, data: ProductInput): Promise<ProductDTO> {
    const result = await api.patch<ProductDTO>(`${ENDPOINT}/${id}`, data)
    return result.data
  },

  async remove(id: string): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`)
  },
}
