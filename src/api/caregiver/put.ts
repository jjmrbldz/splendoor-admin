import axiosInstance from "@/lib/axios";
import { APIResponse, TCaregiverBody } from "@/types";
import { AxiosResponse } from "axios";



export const updateCaregiverAPI = async (payload: TCaregiverBody, id?: string) => {

  const res = await axiosInstance.put<undefined, AxiosResponse<APIResponse>>(
    `/user/update-caregiver/${id}`, 
    {
      ...payload,
      userStatusId: Number(payload.userStatusId),
      cityId: Number(payload.cityId),
      stateId: Number(payload.stateId),
      emergencyContact: {
        ...payload.emergencyContact,
        cityId: Number(payload.cityId),
        stateId: Number(payload.stateId),
      },

    }
  );
    
  return res.data;
}