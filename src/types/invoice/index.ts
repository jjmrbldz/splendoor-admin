import { issueInvoiceSchema } from "@/lib/validation/invoice";
import z from "zod";

export interface InvoiceDetails {
  id: number;
  requestedCareId: number;
  invoiceNo: number;
  invoiceDate: string;        // ISO datetime
  dueDate: string;            // ISO datetime
  statusId: number;
  totalAmountDue: string;     // string from DB/API

  client: InvoiceClient;
  requestedCarePlan: RequestedCarePlanSummary;
  invoiceItems: InvoiceItem[];
  paymentAmount: string;
  paymentDate: string;
  paymentId: number;
  paymentStatusId: number;
  paymentAttachment: string;
}

export interface InvoiceClient {
  userId: number;
  firstName: string;
  lastName: string;
  gender: string | null;
  relationship: string | null;
  email: string;
  phone: string;
  addressId: number;
  addressLine1: string;
  addressLine2: string;
  cityId: number;
  city: string;
  zipCode: string;
}

export interface RequestedCarePlanSummary {
  id: number;
  statusId: number;
  status: string;
  careTypeId: number;
  careType: string;
  startDate: string;          // ISO datetime
  endDate: string;            // ISO datetime
  rate: string;               // string from DB/API
  paymentTermId: number;
  paymentTerm: string;
  paymentDay: string | null;
}

export interface InvoiceItem {
  id: number;
  invoiceId: number;
  description: string;
  hours: number;
  rate: string;               // decimal string
  amount: string;             // decimal string
}

export type IssueInvoiceInput = z.infer<typeof issueInvoiceSchema>;