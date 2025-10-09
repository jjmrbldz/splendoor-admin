import axiosInstance from "@/lib/axios"
import { APIResponse, LoginRes } from "@/types";
import { AxiosResponse } from "axios";

export const refreshTokenAPI = async (payload: { refresh_token: string; }) => {
  return await axiosInstance.post<undefined, AxiosResponse<APIResponse<LoginRes>>>('/token/refresh', payload);
}