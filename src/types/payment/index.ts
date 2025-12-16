export interface UpDatePaymentBody {
  paymentStatus: string;
}

export interface PaymentTransaction {
  id: number;
  invoiceNo: number;
  currency: string;
  amount: string; // kept as string since it's coming as "998.70"
  attachment?: string;
  statusId: number;
  date: string; // ISO datetime string
  paymentMethod: string;
  client: Client;
}

export interface Client {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface PaymentSummary {
  "totalPaid": string;
  "totalUnpaid": string;
}