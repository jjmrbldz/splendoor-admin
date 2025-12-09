import { zod4Resolver } from "mantine-form-zod-resolver";
import z from "zod";

export const careScheduleSchema = z.object({
  "id": z.number(),
  "requestedCareId": z.number(),
  "date": z.string().nullish(),
  "dayOfWeek": z.number().nullish(),
  "caregiverId": z.coerce.number().nullish(),
  "fromTime": z.string(),
  "toTime": z.string(),
})

export const careNeedsSchema = z.object({
  careNeedId: z.number().nullish(),
  careNeed: z.string().nullish(),
  severity: z.string().nullish(),
});
export const servicesSchema = z.object({
  serviceId: z.number().nullish(),
  service: z.string().nullish(),
  selected: z.boolean().nullish(),
});

const time = z.string().nullish();

export const timeSlot = z.object({
  caregiverId: z.string().nullish(),
  from: time,
  to: time
})

export const careSchedule = z.object({
  id: z.number().nullish(),
  date: z.string().nullish(),
  dayOfWeek: z.number().nullish(),
  timeSlots: z.array(timeSlot)
});

export const carePlanSchema = z.object({
  statusId: z.string(),
  rate: z.number(),
  careNeeds: z.array(careNeedsSchema),
  services: z.array(servicesSchema).nullish(),
  schedule: z.array(careSchedule),
})


export const carePlanResolver = zod4Resolver(carePlanSchema);