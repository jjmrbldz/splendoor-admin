
export interface GetListResponse<T> {
  code: number;
  message: string;
  data: T;
  page: number;
  totalItems: number;
  limit: number;
}

export type PaginationRes = {
  "page": number;
  "limit": number;
  "totalItems": number;
  "totalPages": number;
}

type ListData<T> = {
  [key: string]: T[];
}

export type PaginatedRes<T, K = undefined> = {
  pagination: PaginationRes;
  summary: K;
} & ListData<T>;