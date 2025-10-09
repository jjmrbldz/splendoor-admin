import { DefaultFilter, PaginationProps } from "@/types";
import { useMemo, useState } from "react";
import { PAGE_SIZES } from "./usePagination";
import { DataTableSortStatus } from "mantine-datatable";


const useFilterStateParams = (defaultFilter: DefaultFilter) => {
  const [filter, setFilter] = useState({...defaultFilter});

  // PAGINATION
  const limit = useMemo(() => filter.limit, [filter.limit]);
  const currPage = useMemo(() => filter.page, [filter.page]);

  const handlePagination = (page: number) => {
    setFilter((prev) => ({...prev, page}));
  }

  const handlePageSizeChange = (recordsPerPage: number) => {
    setFilter((prev) => ({
      ...prev, 
      page: 1,
      limit: recordsPerPage
    }));
  }

  const paginationProps = (total: number | undefined, totalPages?: number) => ({
    totalRecords: total,
    recordsPerPage: Number(limit),
    page: Number(currPage) || 1,
    recordsPerPageOptions: PAGE_SIZES,
    onPageChange: handlePagination,
    onRecordsPerPageChange: handlePageSizeChange,
    totalPages
  });

  const paginationState: PaginationProps = {
    page: Number(currPage),
    limit: Number(limit)
  }

  // SORTING
  const columnAccessor = useMemo(() => filter.order_by ?? (filter.order_by ? filter.order_by : "id"), [filter.order_by]);
  const direction = useMemo(() => filter.order_direction ?? (filter.order_direction ? filter.order_direction : "DESC"), [filter.order_direction]);

  const handleSortChange = (prop: DataTableSortStatus) => {
    setFilter((prev) => ({
      ...prev, 
      order_by: prop.columnAccessor,
      order_direction: prop.direction
    }));
  }

  const sortState = useMemo(() => ({
    order_by: columnAccessor,
    order_direction: direction
  }), [columnAccessor, direction]);

  const sortingProps = useMemo(() => ({
    sortStatus: {
      columnAccessor, 
      direction: direction?.toLowerCase() as "asc" | "desc"
    },
    onSortStatusChange: (prop: DataTableSortStatus) =>  handleSortChange(prop)
  }), [sortState]);

  const filterState = useMemo(() => ({
    ...defaultFilter,
    ...filter,
    dateRange: undefined,
  }), [filter, sortState, paginationState]);

  return {
    paginationProps,
    paginationState,
    sortState,
    sortingProps,
    filterState,
    setFilter
  };
}

export default useFilterStateParams;