import { formatDate } from "@/lib/utils";
import { Schedule } from "@/types";
import { Text } from "@mantine/core";

interface CarePlanDateRangeProps {
  startDate?: string;
  endDate?: string | null;
  careTypeId: number;
  careSchedule?: Schedule[];
}

export default function CarePlanDateRange({
  startDate,
  endDate,
  careTypeId,
  careSchedule = [],
}: CarePlanDateRangeProps) {

  // Custom Dates (Care Type 2)
  if (careTypeId === 2 && careSchedule.length > 0) {
    const customStart = careSchedule[0].date;
    const customEnd = careSchedule[careSchedule.length - 1].date;

    return (
      <Text fz={"sm"} component="span" style={{textWrap: "nowrap"}}>
        {formatDate(customStart!, "MMM. DD, YYYY")} —{" "}
        {formatDate(customEnd!, "MMM. DD, YYYY")}
      </Text>
    );
  }

  // Normal Dates
  return (
    <Text fz={"sm"} component="span" style={{textWrap: "nowrap"}}>
      {formatDate(startDate!, "MMM. DD, YYYY")} —{" "}
      {endDate ? formatDate(endDate, "MMM. DD, YYYY") : "TBD"}
    </Text>
  );
}
