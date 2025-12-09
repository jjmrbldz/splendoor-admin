import { Schedule } from "@/types";
import { List, Text } from "@mantine/core";
import * as utils from "@/lib/utils";

export default function ScheduleList({data}: {data: Schedule[]}) {

  return (
    <div className="">
      <Text c={"dimmed"} fw={500}>Schedule</Text>
      <List>
        {data?.map((item) => (
          <List.Item fz={"sm"}>{utils.getDayLabel(item.dayOfWeek)}, {utils.formatTime(item.fromTime)} - {utils.formatTime(item.toTime)} ({utils.getHourDuration(item.fromTime, item.toTime)})</List.Item>
        ))}
      </List>
    </div>
  )
}