import { zod4Resolver } from "mantine-form-zod-resolver";
import z from "zod/v4";

export const CaregiverBody = z.object({
  employeeNumber: z.string().min(1, "Employee number is required."),
  birthday: z.string().min(1, "Birthdate is required."),
  rate: z.coerce.number().int().positive("Rate is required and must be > 0"),
  lastName: z.string().min(1, "Last name is required."),
  userStatusId: z.string(),
  middleName: z.string(),
  firstName: z.string().min(1, "First name is required."),
  nickname: z.string(),
  gender: z.string().min(1, "Gender must be male or female only"),
  bloodType: z.string().min(1, "Blood type is required."),
  phone: z.string()
    .regex(/^\d+$/, "Only numbers are allowed")
    .length(11, "Phone must be 11 digits"),
  email: z.email(),
  avatar: z.string(),
  addressLine1: z.string().min(1, "Address is required."),
  addressLine2: z.string(),
  cityId: z.string().min(1, "City is required"),
  stateId: z.string().min(1, "State is required"),
  countryId: z.number().int().min(1, "Country is required"),
  zipCode: z.string().min(1, "Zip code is required."),
  otherRemarks: z.string().nullish(),
  emergencyContact: z.object({
    fullName: z.string().min(1, "Name is required."),
    relationship: z.string().min(1, "Relationship is required."),
    contact: z.string()
      .regex(/^\d+$/, "Only numbers are allowed")
      .length(11, "Phone must be 11 digits"),
    sameAsAddressAbove: z.boolean().optional(),
    addressLine1: z.string().min(1, "Address is required."),
    addressLine2: z.string(),
    cityId: z.string().min(1, "City is required"),
    stateId: z.string().min(1, "State is required"),
    countryId: z.number().int().min(1, "Country is required"),
    zipCode: z.string().min(1, "Zip code is required."),
  }),
  attachments: z.object({
    attachment1: z.string(),
    attachment2: z.string(),
    attachment3: z.string(),
    attachment4: z.string(),
    attachment5: z.string(),
    attachment6: z.string(),
  }),
});

export const caregiverResolver = zod4Resolver(CaregiverBody);
