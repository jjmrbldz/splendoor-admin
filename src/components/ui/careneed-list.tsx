import { CareNeed } from "@/types";
import { Group, List, Text } from "@mantine/core";

export default function CareNeedList({data}: {data: CareNeed[]}) {

  return (
    <div className="">
      <Text c={"dimmed"} fw={500}>Care needs</Text>
      <List>
        {data?.map((item) => (
          <List.Item fz={"sm"}>
            <Group>
              {item.careNeedLabel} <Text c={"dimmed"}> - {item.severityLabel}</Text>
            </Group>
          </List.Item>
        ))}
      </List>
    </div>
  )
}