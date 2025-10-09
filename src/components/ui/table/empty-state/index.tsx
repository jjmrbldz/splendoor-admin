import useTranslate from "@/hooks/useTranslation";
import { Button, Stack, Text } from "@mantine/core"
import { DatabaseZap, Inbox } from "lucide-react";

interface Props {
  error: any;
  mutate: any;
}

const EmptyIcon = ({error}: Props['error']) => {
  return error ? <DatabaseZap color="var(--mantine-color-red-4)" size={42} /> : <Inbox size={42} />
}

const EmptyText = ({error, t}: { error: Props['error'], t: (key: string) => string}) => {
  return (
    <Text c={error ? "red.4" : "dimmed"} size="sm">
      {error ? t('Something went wrong.') : t('No records found.')}
    </Text>
  );
}


const TableEmptyState = ({error, mutate}: Props) => {
  const t = useTranslate();
  return (
    <Stack align="center" gap="xs">
        <EmptyIcon error={error} />
        <EmptyText error={error} t={t} />
        <Button
          style={{ pointerEvents: 'all' }}
          onClick={mutate}
          variant="filled" 
          color={error ? "red.4" : undefined}
        >
          {t('Refresh')}
        </Button>
      </Stack>
  )
}

export default TableEmptyState;