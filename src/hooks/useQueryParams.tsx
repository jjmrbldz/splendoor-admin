import { DefaultFilter } from "@/types";
import usePagination from "./usePagination";
import useSortingProps from "./useSort";
import { useMemo } from "react";
import { parse, stringify } from "qs";
import { useLocation } from "react-router-dom";

function useQueryParams(defaultFilter: DefaultFilter) {
  const {order_by, order_direction, page, limit} = defaultFilter
  const {search} = useLocation();
  const urlSearch = useMemo(() => parse(search.replace("?", "")), [search]);

  const {paginationQuery, paginationProps} = usePagination({page, limit});
  const {sortQuery, sortingProps} = useSortingProps({order_by, order_direction});

  const query = useMemo(() => stringify({
    ...defaultFilter,
    ...urlSearch,
    dateRange: undefined,
    tab: undefined,
  }), [urlSearch, sortQuery, paginationQuery]);

  return {
    paginationProps,
    sortingProps,
    urlSearch,
    query,
  };
}

export default useQueryParams;