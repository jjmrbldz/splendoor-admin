import { CreateButton, PageTitle } from "@/components"
import { Group, Stack } from "@mantine/core";
import List from "./list";
import useTranslate from "@/hooks/useTranslation";
import { PlusCircle } from "lucide-react";
import Filter from "./filter";
import { getClientsAPI } from "@/api/client";


const ClientList = () => {
  const t = useTranslate();
  const {
    swr: { data, isLoading, error, mutate },
    urlSearch,
    paginationProps,
    
  } = getClientsAPI();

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

export default ClientList;