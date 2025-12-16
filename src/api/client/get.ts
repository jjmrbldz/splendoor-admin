import useQueryParams from "@/hooks/useQueryParams";
import axiosInstance from "@/lib/axios";
import { PAGE_LIMIT } from "@/lib/constants";
import { APIResponse, PaginatedRes, User } from "@/types";
import { AxiosResponse } from "axios";
import useSWR from "swr";

export const getClientsAPI = (filters?: object) => {
  
  const queryParams = {
    search: "",
    page: 1,
    limit: PAGE_LIMIT,
    ...filters
  };

  const {query, urlSearch, sortingProps, paginationProps} = useQueryParams(queryParams);

  const fetcher = async ([endpoint]: [string, string]) => {
    const res = await axiosInstance.get<undefined, AxiosResponse<APIResponse<PaginatedRes<User>>>>(`${endpoint}?${query}`);
    
    return res.data;
  }

  const swr = useSWR([`/user/client-list`, query], fetcher);

  return {swr, urlSearch, sortingProps, paginationProps }
}