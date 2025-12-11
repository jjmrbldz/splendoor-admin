import { zod4Resolver } from "mantine-form-zod-resolver";
import z from "zod";

export const invoiceItemSchema = z.object({
  description: z.string().min(1, "Description is required"),
  hours: z.coerce.number().int().nonnegative(),
  rate: z.coerce.string().regex(/^\d+(\.\d+)?$/, "Rate must be a valid decimal"),
  amount: z.coerce.string().regex(/^\d+(\.\d+)?$/, "Amount must be a valid decimal"),
});

export const issueInvoiceSchema = z.object({
  invoiceNo: z.number().int().positive(),
  requestedCareId: z.number().int().positive(),
  invoiceDate: z.coerce.date(),
  dueDate: z.coerce.date(),

  invoiceStatusId: z.number().int().positive(),

  totalAmountDue: z.coerce.string().regex(/^\d+(\.\d+)?$/, "Total amount must be a decimal"),

  invoiceItems: z
    .array(invoiceItemSchema)
    .nonempty("Invoice must have at least 1 invoice item"),
});


export const invoiceResolver = zod4Resolver(issueInvoiceSchema);