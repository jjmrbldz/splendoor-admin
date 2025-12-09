import { CareService } from "@/types";
import { Group, List, Text } from "@mantine/core";

export default function CareServiceList({data}: {data: CareService[]}) {

  return (
    <div className="">
      <Text c={"dimmed"} fw={500}>Care needs</Text>
      <List>
        {data?.map((item) => (
          <List.Item fz={"sm"}>
            <Group>
              {item.serviceLabel}
            </Group>
          </List.Item>
        ))}
      </List>
    </div>
  )
}