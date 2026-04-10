
import type { Brand } from '@/types/brand.type';
import type { SuccessResponse } from '@/types/utils.type';
import http from '@/utils/http';



const URL_BRAND = 'brands'

const brandApi = {
  getBrand: () => http.get<SuccessResponse<Brand[]>>(URL_BRAND),
  createBrand: (body: { brandName: string }) => http.post<SuccessResponse<Brand>>(URL_BRAND, body),
  updateBrand: (id: string | number, body: { brandName: string }) => http.put<SuccessResponse<Brand>>(`${URL_BRAND}/${id}`, body),
  deleteBrand: (id: string | number) => http.delete<SuccessResponse<any>>(`${URL_BRAND}/${id}`)
}

export default brandApi