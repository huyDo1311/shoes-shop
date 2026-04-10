import type { Category } from "@/types/category.type"
import type { SuccessResponse } from "@/types/utils.type"
import http from "@/utils/http"


const URL_CATEGORY = 'categories'

const categoryApi = {
  getCategories: () => http.get<SuccessResponse<Category[]>>(URL_CATEGORY),
  createCategory: (body: { categoryName: string }) => http.post<SuccessResponse<Category>>(URL_CATEGORY, body),
  updateCategory: (id: string | number, body: { categoryName: string }) => http.put<SuccessResponse<Category>>(`${URL_CATEGORY}/${id}`, body),
  deleteCategory: (id: string | number) => http.delete<SuccessResponse<any>>(`${URL_CATEGORY}/${id}`)
}

export default categoryApi