import { RequestedCare } from "@/types";
import { Box, Flex, Grid, Text } from "@mantine/core";
import * as utils from "@/lib/utils";
import { InvoiceStatusBadge } from "./badge";
import NumberFormatter from "./number-formatter";
import { Link } from "react-router-dom";
import { ReceiptText } from "lucide-react";

export default function InvoiceDetails({data}: {data: RequestedCare}) {

  return (
    <Grid align="start">
      <Grid.Col span={3}>
        <Box className="">
          <Text c={"dimmed"} fw={500}>Payment Term</Text>
          <Text>{data.paymentTerm}</Text>
        </Box>
      </Grid.Col>
      <Grid.Col span={4}>
        <Box className="">
          <Flex gap={2}>
            <Text c={"dimmed"} fw={500} style={{textWrap: "nowrap"}}>Latest Invoice</Text>
            {data.invoice?.[0] && (
              <InvoiceStatusBadge status={data.invoice[0].statusId} />
            )}
          </Flex>
          <Text>
            <NumberFormatter value={data.invoice?.[0]?.invoiceNo} prefix="#" />
            {" "}
            -
            {" "}
            {utils.formatDate(data.invoice?.[0]?.invoiceDate, "MMM. DD, YYYY")}
            <Link to={`/invoice/issue/${data.id}`} >
              <Flex align={"center"} gap={2}>
                <ReceiptText size={18} color="var(--mantine-color-blue-5)" />
                <Text c={"blue"} fz={"sm"} lh={1}>Issue Invoice</Text>
              </Flex>
            </Link>
          </Text>
        </Box>
      </Grid.Col>
      <Grid.Col span={3}>
        <Box className="">
          <Text c={"dimmed"} fw={500}>Amount Due</Text>
          <NumberFormatter value={data.invoice?.[0]?.totalAmountDue} prefix="$ " thousandSeparator style={{fontWeight: 500}} /> 
        </Box>
      </Grid.Col>
      <Grid.Col span={2}>
        <Box className="">
          <Text c={"dimmed"} fw={500}>Due on</Text>
          {utils.formatDate(data.invoice?.[0]?.dueDate, "MMM. DD, YYYY")}
        </Box>
      </Grid.Col>
    </Grid>
  )
}