import useTranslate from "@/hooks/useTranslation";
import { PaymentSummary } from "@/types";
import { Box, Card, Grid, Group, Loader, Text, Title } from "@mantine/core"
import { BanknoteX, HandCoins } from "lucide-react"
import NumberFormatter from "./number-formatter";


const PaymentStats = ({
  summary,
  isLoading
} : {
  summary: PaymentSummary;
  isLoading: boolean;
}) => {
  const t = useTranslate();

  return (
    <Grid columns={12}>
      <Grid.Col span={2}>  
        <Card radius={"md"} shadow="none" withBorder>
          <Group>
            <HandCoins color='var(--mantine-color-green-5)' />
            <Box>
              <Text fw={700} c="dimmed">{t("Total Paid")}</Text>
              <Title order={5}>
                {isLoading ? 
                  (<Loader size={20} />) : 
                  (<NumberFormatter value={summary?.totalPaid} thousandSeparator />)
                }
              </Title>
            </Box>
          </Group>
        </Card>
      </Grid.Col>
      <Grid.Col span={2}>
        <Card radius={"md"} shadow="none" withBorder>
          <Group>
            <BanknoteX color='var(--mantine-color-yellow-5)' />
            <Box>
              <Text fw={700} c="dimmed">{t("Total Unpaid")}</Text>
              <Title order={5}>
                {isLoading ? 
                  (<Loader size={20} />) : 
                  (<NumberFormatter value={summary?.totalUnpaid} thousandSeparator />)
                }
              </Title>
            </Box>
          </Group>
        </Card>
      </Grid.Col>
    </Grid>
  )
}

export default PaymentStats