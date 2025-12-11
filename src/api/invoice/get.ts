import useQueryParams from "@/hooks/useQueryParams";
import axiosInstance from "@/lib/axios";
import { PAGE_LIMIT } from "@/lib/constants";
import { APIResponse, InvoiceDetails, PaginatedRes } from "@/types";
import { AxiosResponse } from "axios";
import useSWR from "swr";

export const getInvoicesAPI = (filters?: object) => {
  
  const queryParams = {
    // search: "",
    page: 1,
    limit: PAGE_LIMIT,
    ...filters
  };

  const {query, urlSearch, sortingProps, paginationProps} = useQueryParams(queryParams);

  const fetcher = async ([endpoint, query]: [string, string]) => {
    const res = await axiosInstance.get<undefined, AxiosResponse<APIResponse<PaginatedRes<InvoiceDetails>>>>(`${endpoint}?${query}`);
    
    return res.data;
  }

  const swr = useSWR([`/invoice/list`, query], fetcher);

  return {swr, urlSearch, sortingProps, paginationProps }
}

// export const getCarePlanAPI = (id?: string) => {

//   const fetcher = async (endpoint: string) => {
//     const res = await axiosInstance.get<undefined, AxiosResponse<APIResponse<RequestedCare>>>(`${endpoint}`);
    
//     return res.data;
//   }

//   return useSWR(`/care-plan/${id}`, id ? fetcher : null, {
//     revalidateOnFocus: false,
//     revalidateIfStale: false,
//     revalidateOnMount: true,
//   });
// }
