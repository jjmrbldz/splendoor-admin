import z4 from "zod/v4";
import { UserStatusId } from "../user-status";
import { CaregiverBody } from "@/lib/validation";

export interface User {
  id: number;
  username: string;
  avatar: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  middleName:string;
  nickname: string;
  rate: number;
  userStatusId: UserStatusId;
  phone: string;
  gender: string;
  email: string;
  addressId: number;
  addressLine1: string;
  addressLine2: string;
  cityId: number;
  city: string;
  "stateId": number;
  state: string;
  stateCode: string;
  "countryId": number;
  country: string;
  countryCode: string;
  zipCode: string;
  dateRegistered: string;
  createdBy: string;
  "attachments": {
      "attachment1": string;
      "attachment2": string;
      "attachment3": string;
      "attachment4": string;
      "attachment5": string;
      "attachment6": string;
  };
  "emergencyContact": {
    "fullName": string;
    "relationship": string;
    "contact": string;
    addressId: number;
    "addressLine1": string;
    "addressLine2": string;
    "cityId": number;
    "city": string;
    "stateId": number;
    "state": string;
    "stateCode": string;
    "countryId": number;
    "country": string;
    "countryCode": string;
    "zipCode": string;
  }
}

export type TCaregiverBody = z4.infer<typeof CaregiverBody>;

export interface UserData {
  id: number;
  tu_username: string;
  tu_password: string;
  tu_real_name: string;
  tu_nickname: string;
  tu_email: string;
  tu_level: number;
  tl_level_name: string;
  tu_status: number;
  tu_phone: string;
  tu_account_number: string | null;
  tu_bank_name: string | null;
  tu_reg_datetime: string | null;
  tu_approved_datetime: string | null;
  tu_withdrawn_datetime: string | null;
  tu_last_login: string | null;
  tu_reg_ip: string | null;
  tu_last_login_ip: string | null;
  tu_grade: number;
  tu_balance: number | null;
  tu_point: number | null;
  tu_referral_username: string | null;
  tu_group: string;
  tu_token: string | null;
  tu_exp: number | null;
  tu_email_optin: number | null;
  tu_is_blocked: number;
  tu_is_withdrawn: number;
  tu_note: string | null;
  tu_note_2: string | null;
  tu_note_3: string | null;
}

export interface UserSummary {
  "total_members": number;
  "blocked_members": number;
  "withdrawn_members": number;
}