import { Flex, LoadingOverlay, Text } from "@mantine/core";
import { DatabaseZap, Inbox } from "lucide-react";
import useTranslate from "../../../hooks/useTranslation";
import { Td, Tr } from "../table";

export default function RecordState({
  state
} : {
  state: "error" | "empty" | "loading";
}) {
  const t = useTranslate();

  const message = t(state === 'empty' ? "No records found" : "Error retrieving records.");
  const icon = state === 'empty'
  ? <Inbox size={42} /> : <DatabaseZap size={42} />;

  return (
    <Tr>
      <Td colSpan={100}>
        {state === 'loading'
          ? <LoadingOverlay visible={state === 'loading'} zIndex={1000} overlayProps={{ radius: "sm", blur: 2 }} />
          : (
            <Flex p={'xl'} direction={"column"} c={state === 'error' ? "red" : "dimmed"} gap={'xs'} align={"center"}>
              {icon}
              <Text size="sm" fw={500} mb={'md'}>{message}</Text>
            </Flex>
          )
        }
      </Td>
    </Tr>
  );
};
