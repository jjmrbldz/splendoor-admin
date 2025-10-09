import axiosInstance from "@/lib/axios"
import { APIResponse, LoginRes } from "@/types";
import { AxiosResponse } from "axios";

export const loginAPI = async (payload: {username: string; password: string}) => {
  return await axiosInstance.post<undefined, AxiosResponse<APIResponse<LoginRes>>>('/auth/login', payload);
}