import { TProp } from "@/types";
import { ComboboxData } from "@mantine/core";

export const activeInactiveOptions = (t: TProp): ComboboxData => ([
  {label: t('Active'), value: '1'},
  {label: t('Inactive'), value: '0'},
])