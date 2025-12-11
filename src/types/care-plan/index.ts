import { carePlanSchema } from "@/lib/validation/care-plan";
import z from "zod";

// 🔹 Concerning Care Person
export interface RequestedCareConcerningCare {
  userId: number;
  firstName: string;
  lastName: string;
  birthday: string;
  gender: string | null;
  relationship: string | null;
  addressId: number;
  addressLine1: string;
  addressLine2: string | null;
  stateCode: string | null;
  cityId: number;
  city: string;
  zipCode: string;
}

// 🔹 Client Info
export interface RequestedCareClient {
  userId: number;
  firstName: string;
  lastName: string;
  gender: string | null;
  relationship: string | null;
  email: string | null;
  phone: string | null;
}

// 🔹 Care Need
export interface RequestedCareNeed {
  id: number;
  requestedCareId: number;
  careNeedLabel: string;
  severityLabel: string;
  rate: string; // from API as string: "0.00"
}
export interface CareNeed {
  careNeedId: number;
  requestedCareId: number;
  careNeedLabel: string;
  severityLabel: string;
  rate: string; // from API as string: "0.00"
}

// 🔹 Care Service
export interface RequestedCareService {
  id: number;
  requestedCareId: number;
  serviceLabel: string;
  rate: string; // from API as string: "0.00"
}

export interface CareService {
  serviceId: number;
  requestedCareId: number;
  serviceLabel: string;
  rate: string; // from API as string: "0.00"
}

export interface CarePlanInvoice {
  id: number;
  requestedCareId: number;
  invoiceNo: number;
  invoiceDate: string;
  dueDate: string;
  statusId: number;
  totalAmountDue: string;
}

// 🔹 Care Schedule
export interface RequestedCareSchedule {
  id: number;
  requestedCareId: number;
  date: string | null;     // ISO date string or null
  dayOfWeek: number;       // 1-7 or 0-6 depending on your convention
  caregiverId: number | null;
  fromTime: string;        // "HH:mm:ss"
  toTime: string;          // "HH:mm:ss"
}

export interface Schedule {
  id: number;
  requestedCareId: number;
  date: string | null;     // ISO date string or null
  dayOfWeek: number;       // 1-7 or 0-6 depending on your convention
  caregiverId: number | null;
  fromTime: string;        // "HH:mm:ss"
  toTime: string;          // "HH:mm:ss"
}

// 🔹 Main Requested Care object
export interface RequestedCare {
  id: number;
  statusId: number;
  status: string;
  careTypeId: number;
  careType: string;
  startDate: string;        // ISO datetime string
  endDate: string | null;   // ISO or null
  rate: string;
  paymentTermId: number;
  paymentTerm: string;
  paymentDay: number;
  goals: string | null;
  otherRemarks: string | null;

  concerningCare: RequestedCareConcerningCare;
  client: RequestedCareClient;

  createdAt: string;        // ISO datetime string

  careNeeds: CareNeed[];
  careServices: CareService[];
  careSchedule: Schedule[];
  invoice: CarePlanInvoice[];
  attachments: {
    attachment1: string;
    attachment2: string;
    attachment3: string;
  }
}

export type CarePlanSchema = z.infer<typeof carePlanSchema>;

export interface RawSchedule {
  id: number;
  requestedCareId: number;
  date: string | null;
  dayOfWeek: number | null;
  caregiverId: number | null;
  fromTime: string | null;
  toTime: string | null;
}

export interface GroupedSchedule {
  // id: number | null;
  date: string | null;
  dayOfWeek: number | null;
  timeSlots: { id: number | null; from: string | null; to: string | null, caregiverId: string | null }[];
}
