import { PageTitle } from "@/components"
import { Stack } from "@mantine/core";
import List from "./list";
import { getReviewsAPI } from "@/api/reviews";


const ReviewList = () => {
  const {
    swr: { data, isLoading, error, mutate },
    // urlSearch,
    paginationProps,
    
  } = getReviewsAPI();

  return (
    <>
      <PageTitle />
      <Stack gap={"xl"} my={"xl"}>
        {/* <Filter {...{ urlSearch }} /> */}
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

export default ReviewList;