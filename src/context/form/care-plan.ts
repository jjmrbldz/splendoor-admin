import { CarePlanSchema } from "@/types";
import { createFormContext } from "@mantine/form";

export const [CarePlanFormProvider, useCarePlanFormContext, useCarePlanForm] =
  createFormContext<CarePlanSchema>();