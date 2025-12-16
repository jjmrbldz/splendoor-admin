import useQueryParams from "@/hooks/useQueryParams";
import axiosInstance from "@/lib/axios";
import { PAGE_LIMIT } from "@/lib/constants";
import { APIResponse, PaginatedRes, PaymentSummary, PaymentTransaction } from "@/types";
import { AxiosResponse } from "axios";
import useSWR from "swr";

export const getIPaymentTransactionsAPI = (filters?: object) => {
  
  const queryParams = {
    page: 1,
    limit: PAGE_LIMIT,
    ...filters
  };

  const {query, urlSearch, sortingProps, paginationProps} = useQueryParams(queryParams);

  const fetcher = async ([endpoint, query]: [string, string]) => {
    const res = await axiosInstance.get<undefined, AxiosResponse<APIResponse<PaginatedRes<PaymentTransaction, PaymentSummary>>>>(`${endpoint}?${query}`);
    
    return res.data;
  }

  const swr = useSWR([`/payment/list`, query], fetcher);

  return {swr, urlSearch, sortingProps, paginationProps }
}
