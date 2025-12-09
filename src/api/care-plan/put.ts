import axiosInstance from "@/lib/axios";
import { APIResponse, CarePlanSchema } from "@/types";
import { AxiosResponse } from "axios";

export const updateCarePlanAPI = async (payload: CarePlanSchema, id?: string) => {

  const res = await axiosInstance.put<undefined, AxiosResponse<APIResponse>>(
    `/care-plan/update/${id}`, payload
  );
    
  return res.data;
}