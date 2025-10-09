import axiosInstance from "@/lib/axios";
import { APIResponse, TCaregiverBody } from "@/types";
import { AxiosResponse } from "axios";


export const onboardCaregiverAPI = async (payload: TCaregiverBody) => {

  const res = await axiosInstance.post<undefined, AxiosResponse<APIResponse>>(
    `/user/onboard-caregiver`, 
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