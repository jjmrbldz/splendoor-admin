import axiosInstance from "@/lib/axios";
import { APIResponse, UpDatePaymentBody } from "@/types";
import { AxiosResponse } from "axios";

export const updatePaymentStatusAPI = async (payload: UpDatePaymentBody, id?: number) => {

  const res = await axiosInstance.patch<undefined, AxiosResponse<APIResponse>>(
    `/payment/update-manual/${id}`, payload);
    
  return res.data;
}