import { PageTitle } from "@/components"
import { Stack } from "@mantine/core";
import List from "./list";
import { getIPaymentTransactionsAPI } from "@/api";
import PaymentStats from "@/components/ui/payment-summary";


const PaymentTransactionList = () => {
  const {
    swr: { data, isLoading, error, mutate },
    // urlSearch,
    paginationProps,
    
  } = getIPaymentTransactionsAPI();

  return (
    <>
      <PageTitle />
      <Stack gap={"xl"} my={"xl"}>
        {/* <Filter {...{ urlSearch }} /> */}
        <PaymentStats summary={data?.data.summary!} isLoading={isLoading} />
        <List
          {...{
            list: data?.data?.list || [],
            isLoading,
            error,
            mutate,
            paginationProps: paginationProps(data?.data?.pagination?.totalItems || 0),
          }}
        />
      </Stack>
    </>
  )
}

export default PaymentTransactionList;