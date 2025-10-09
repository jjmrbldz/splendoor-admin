import useTranslate from "@/hooks/useTranslation"
import { DateTimePicker } from "@mantine/dates"
import { UseFormReturnType } from "@mantine/form"
import { Dayjs } from "dayjs";

interface DateTimeFormProps { 
  start?: Dayjs | null; 
  end?: Dayjs | null 
  start_date?: Dayjs | null 
  end_date?: Dayjs | null 
}

interface DateTimePickerRangeProps<T extends DateTimeFormProps> {
  form: UseFormReturnType<T>;
  startDateField?: string;
  endDateField?: string;
  withTime?: boolean;
}

const DateTimePickerRange = <T extends DateTimeFormProps>({ form, startDateField = "start", endDateField = "end", withTime = true }: DateTimePickerRangeProps<T>) => {
  const t = useTranslate();

  return (
    <>
      <DateTimePicker
        label={t('Start Date')}
        placeholder={t("Pick date and time")}
        valueFormat={withTime ? "YYYY-MM-DD HH:mm:ss" : "YYYY-MM-DD"}
        timePickerProps={withTime ?{
          withDropdown: true,
          popoverProps: { withinPortal: false },
          format: '24h',
          withSeconds: true,
        } : {disabled: true}}
        {...form.getInputProps(startDateField)}
        w={185}
        clearable
      />
      <DateTimePicker
        label={t('End Date')}
        placeholder={t("Pick date and time")}
        valueFormat={withTime ? "YYYY-MM-DD HH:mm:ss" : "YYYY-MM-DD"}
        timePickerProps={withTime ?{
          withDropdown: true,
          popoverProps: { withinPortal: false },
          format: '24h',
          withSeconds: true,
        } : {disabled: true}}
        {...form.getInputProps(endDateField)}
        w={185}
        clearable
      />
    </>
  )
}

export default DateTimePickerRange;