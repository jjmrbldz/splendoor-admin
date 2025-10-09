import { PaginationHook } from "@/types";
import { PaginationProps } from "@/types";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";



export const PAGE_SIZES = [5, 10, 15, 20, 50, 100];

const usePagination = ({page, limit}: PaginationProps): PaginationHook => {
  const [searchParam, setSearchParam] = useSearchParams();
  const currLimit = useMemo(() => searchParam.get("limit") ?? limit, [searchParam.get("limit")])
  const currPage = useMemo(() => searchParam.get("page") ?? (String(page) || "1"), [searchParam.get("page")]);

  const handlePagination = (page: number) => {
    searchParam.set("page", page.toString());
    setSearchParam(searchParam);
  }

  const handlePageSizeChange = (recordsPerPage: number) => {
    searchParam.set("page", "1");
    searchParam.set("limit", recordsPerPage.toString());
    setSearchParam(searchParam)
  }

  const paginationProps = (total: number | undefined, totalPages?: number) => ({
    totalRecords: total,
    recordsPerPage: Number(currLimit),
    page: Number(currPage) || 1,
    recordsPerPageOptions: PAGE_SIZES,
    onPageChange: handlePagination,
    onRecordsPerPageChange: handlePageSizeChange,
    totalPages
  });

  const paginationQuery: PaginationProps = {
    page: Number(currPage),
    limit: Number(currLimit)
  }

  return {
    paginationProps,
    paginationQuery,
  };

}

export default usePagination;