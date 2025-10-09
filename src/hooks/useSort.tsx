
import { SortingProps } from "@/types";
import { DataTableSortStatus } from "mantine-datatable";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

const useSortingProps = ({order_by, order_direction}: SortingProps) => {
  const [searchParam, setSearchParam] = useSearchParams();
  const columnAccessor = useMemo(() => searchParam.get("order_by") ?? (order_by ? order_by : "id"), [searchParam.get("order_by")]);
  const direction = useMemo(() => searchParam.get("order_direction") ?? (order_direction ? order_direction : "DESC"), [searchParam.get("order_direction")]);

  const handleSortChange = (prop: DataTableSortStatus) => {
    searchParam.set("order_by", prop.columnAccessor);
    searchParam.set("order_direction", prop.direction?.toLocaleUpperCase());
    setSearchParam(searchParam)
  }

  const sortQuery = useMemo(() => ({
    order_by: columnAccessor,
    order_direction: direction
  }), [columnAccessor, direction]);

  const sortingProps = useMemo(() => ({
    sortStatus: {
      columnAccessor, 
      direction: direction?.toLowerCase() as "asc" | "desc"
    },
    onSortStatusChange: (prop: DataTableSortStatus) =>  handleSortChange(prop)
  }), [sortQuery]);

  return {sortQuery, sortingProps}
}

export default useSortingProps;