import { CreateButton, PageTitle } from "@/components"
import { Group, Stack } from "@mantine/core";
import List from "./list";
import { getCaregiversAPI } from "@/api";
import useTranslate from "@/hooks/useTranslation";
import { PlusCircle } from "lucide-react";
import Filter from "./filter";


const CaregiverList = () => {
  const t = useTranslate();
  const {
    swr: { data, isLoading, error, mutate },
    urlSearch,
    paginationProps,
    
  } = getCaregiversAPI();

  return (
    <>
      <PageTitle 
        actions={
          <Group gap={'xs'}>
            <CreateButton variant="filled" path="create" leftSection={<PlusCircle size={18} />}>{t('Onboard a Caregiver')}</CreateButton>
          </Group>
        } 
      />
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

export default CaregiverList;