import { DataTableSortStatus } from "mantine-datatable";

export type DefaultFilter = {
  page: number;
  limit: number;
  [key: string]: any;
}

export type TableSortProps = {
  sortStatus: {
    columnAccessor: string;
    direction: "asc" | "desc";
  };
  onSortStatusChange: (prop: DataTableSortStatus) => void;
}

export type SortingProps = {
  order_by: string;
  /** ASC | DESC */
  order_direction: string; 
}

export type PaginationProps = Pick<DefaultFilter, "page" | "limit">;

export type TablePaginationProps = {
  totalRecords: number | undefined;
  recordsPerPage: number;
  page: number;
  onPageChange: (page: number) => void;
  recordsPerPageOptions: number[];
  onRecordsPerPageChange: (recordsPerPage: number) => void;
  totalPages?: number;
}

export type PaginationHook = {
  paginationProps: (total: number, totalPages?: number) => TablePaginationProps;
  paginationQuery: PaginationProps;
};