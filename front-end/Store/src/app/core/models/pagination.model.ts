export interface PaginatedResult<T> {
  page: number;
  limit: number;
  totalPages: number;
  totalResult: number;
  result: T[];
}
