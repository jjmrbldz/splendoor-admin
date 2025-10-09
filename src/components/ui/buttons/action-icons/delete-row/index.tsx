import { useState } from "react";
import { ActionIcon, Button, Group, Popover, Text, Tooltip } from "@mantine/core";
import { useClickOutside, useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { Trash } from "lucide-react";
import { APIResponse } from "@/types";
import useTranslate from "@/hooks/useTranslation";

interface Props {
  id?: number;
  icon?: React.ReactNode;
  color?: string;
  deleteAPI: (id?: number) => Promise<APIResponse>;
  successCallback?: () => void;
}


const DeleteRowButton = ({ id, icon = <Trash size={14} />, color = "red", deleteAPI, successCallback }: Props) => {
  const t = useTranslate();
  const [loading, setLoading] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);
  const ref = useClickOutside(close);

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await deleteAPI(id);
      const isSuccess = res.statusCode === 200;
      notifications.show({
        message: res.message,
        color: isSuccess ? 'green' : 'red',
        position: 'top-right'
      });
      if (isSuccess && successCallback) {
        successCallback();
      }
    } catch (error: any) {
      console.error(error);
      notifications.show({
        title: "Failed!",
        message: error.message,
        color: "orange",
        position: "top-right",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Popover 
      opened={opened}
      width={300} 
      position="bottom" 
      withArrow 
      shadow="md"
      clickOutsideEvents={['mouseup', 'touchend']}
    >
      <Popover.Target>
        <Tooltip label={t("Delete record")}>
          <ActionIcon
            variant="outline"
            radius="xl"
            color={color}
            children={icon}
            loading={loading}
            onClick={open}
          />
        </Tooltip>
      </Popover.Target>
      <Popover.Dropdown ref={ref}>
        <Text size="xs" mb={'xs'}>{t("Are you sure you want to delete this record?")}</Text>
        <Group gap={'xs'} justify="end" wrap="nowrap">
          <Button variant="light" size="xs" color="secondary" onClick={close}>{t("Cancel")}</Button>
          <Button variant="light" size="xs" color="red" onClick={handleDelete} loading={loading}>{t("Confirm")}</Button>
        </Group>
      </Popover.Dropdown>
    </Popover>
  )
}

export default DeleteRowButton;