import { PageTitle } from "@/components"
import { Stack } from "@mantine/core";
import List from "./list";
import { getCarePlansAPI } from "@/api";
import Filter from "./filter";


const RequestedCareList = () => {
  const {
    swr: { data, isLoading, error, mutate },
    urlSearch,
    paginationProps,
    
  } = getCarePlansAPI();

  return (
    <>
      <PageTitle />
      <Stack gap={"xl"} my={"xl"}>
        <Filter {...{ urlSearch }} />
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

export default RequestedCareList;