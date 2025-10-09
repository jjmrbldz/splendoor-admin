import { TProp } from "@/types";
import { ComboboxData } from "@mantine/core";

export const addDeductOptions = (t: TProp): ComboboxData => ([
  {label: t('Add'), value: 'add'},
  {label: t('Deduct'), value: 'deduct'},
])