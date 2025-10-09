import axiosInstance from "@/lib/axios"
import { APIResponse } from "@/types";
import { AxiosResponse } from "axios";


export const uploadAPI = async (formData: FormData) => {
  const res = await axiosInstance.post<undefined, AxiosResponse<APIResponse<string>>>('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
}