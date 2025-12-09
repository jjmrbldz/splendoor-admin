import useQueryParams from "@/hooks/useQueryParams";
import axiosInstance from "@/lib/axios";
import { PAGE_LIMIT } from "@/lib/constants";
import { APIResponse, PaginatedRes, User } from "@/types";
import { AxiosResponse } from "axios";
import { stringify } from "qs";
import useSWR from "swr";

export const getCaregiversAPI = (filters?: object) => {
  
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

  const swr = useSWR([`/user/caregiver-list`, query], fetcher);

  return {swr, urlSearch, sortingProps, paginationProps }
}

export const getCaregiverAPI = (id?: string) => {


  const fetcher = async (endpoint: string) => {
    const res = await axiosInstance.get<undefined, AxiosResponse<APIResponse<User>>>(`${endpoint}`);
    
    return res.data;
  }

  const swr = useSWR(`/user/caregiver/${id}`, id ? fetcher : null, {
    revalidateOnFocus: false,
    revalidateIfStale: false,
    revalidateOnMount: true,
  });

  return { swr }
}

export const getAllCaregiversAPI = async () => {
  
  const queryParams = {
    search: "",
    page: 1,
    limit: PAGE_LIMIT,
  };

  const res = await axiosInstance.get<undefined, AxiosResponse<APIResponse<PaginatedRes<User>>>>(`/user/caregiver-list?${stringify(queryParams)}`);

  return res.data;
}