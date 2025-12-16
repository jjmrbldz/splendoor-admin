import { updatePaymentStatusAPI } from "@/api";
import { APIResponse, InvoiceDetails, PaginatedRes } from "@/types";
import { ActionIcon, Button, Divider, Popover, Stack, Text } from "@mantine/core";
import { useClickOutside, useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { EllipsisVertical } from "lucide-react";
import { useState } from "react";
import { KeyedMutator } from "swr";

interface Props {
  mutate: KeyedMutator<APIResponse<PaginatedRes<InvoiceDetails>>>;
  data: InvoiceDetails
}

export default function PaymentActions({data, mutate}:Props) {
  const [opened, { open, close }] = useDisclosure(false);
  const ref = useClickOutside(close);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, status: string) => {
    e.stopPropagation();
    if (isLoading) return;
    setIsLoading(true);
    try {
      const res = await updatePaymentStatusAPI({paymentStatus: status}, data.paymentId);
      const isSuccess = res.statusCode === 200;

      notifications.show({
        message: res.message,
        color: isSuccess ? 'green' : 'red',
        position: 'top-right'
      });

      if (isSuccess) mutate();
      
    } catch (error: any) {
      notifications.show({
        title: 'Failed!',
        message: `${(error.response && (error.response.data?.message)) || error.message} ${error.description}`,
        color: 'red',
        position: 'top-right'
      });
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Popover width={200} position="bottom" withArrow shadow="md" opened={opened}>
      <Popover.Target>
        <ActionIcon 
          variant="transparent" 
          onClick={(e) => {
            e.stopPropagation();
            open();
          }}
          loading={isLoading}
        >
          <EllipsisVertical />
        </ActionIcon>
      </Popover.Target>
      <Popover.Dropdown ref={ref} onClick={(e) => e.stopPropagation()}>
        <Text size="xs">Mark as</Text>
        <Stack gap={0}>
          <Button variant="subtle" color="dark" onClick={(e) => handleClick(e, "paid")} loading={isLoading}>Paid</Button>
          <Divider />
          <Button variant="subtle" color="dark"onClick={(e) => handleClick(e, "failed")} loading={isLoading}>Failed</Button>
        </Stack>
      </Popover.Dropdown>
    </Popover>
  )
}