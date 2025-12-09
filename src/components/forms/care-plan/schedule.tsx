import { SelectUsers } from "@/components/ui"
import { useCarePlanFormContext } from "@/context"
import { formatDate, getDayLabel } from "@/lib/utils"
import { Group, Stack, Text } from "@mantine/core"
import { TimePicker } from "@mantine/dates"


export default function CarePlanSchedule() {
  const form = useCarePlanFormContext()

  return (
    <Stack>
      {form.getValues().schedule?.map((sched, index) => (
        <Stack key={index} gap={2}>
          <Text fw={500}>
            {sched.dayOfWeek && getDayLabel(sched.dayOfWeek)}
            {sched.date && formatDate(sched.date, "MMM. DD, YYYY")}
          </Text>
          {sched.timeSlots.map((_slot, i) => (
            <Group key={i} wrap="nowrap">
              <TimePicker 
                label="From" 
                withSeconds 
                withDropdown 
                format="12h" 
                {...form.getInputProps(`schedule.${index}.timeSlots.${i}.from`)}
                disabled
                w={"100%"}
              />
              <TimePicker 
                label="To" 
                withSeconds 
                withDropdown 
                format="12h" 
                {...form.getInputProps(`schedule.${index}.timeSlots.${i}.to`)}
                disabled
                w={"100%"}
              />
              <SelectUsers 
                {...form.getInputProps(`schedule.${index}.timeSlots.${i}.caregiverId`)}
                w={"100%"}
              />
            </Group>
          ))}
        </Stack>
      ))}
    </Stack>
  )
}