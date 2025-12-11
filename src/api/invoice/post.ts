import axiosInstance from "@/lib/axios";
import { APIResponse, IssueInvoiceInput } from "@/types";
import { AxiosResponse } from "axios";


export const issueInvoiceAPI = async (payload: IssueInvoiceInput) => {

  const res = await axiosInstance.post<undefined, AxiosResponse<APIResponse>>(
    `/invoice/issue`, 
    payload
  );
    
  return res.data;
}