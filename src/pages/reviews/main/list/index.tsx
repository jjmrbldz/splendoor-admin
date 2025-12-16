import { TableEmptyState } from "@/components"
import useTranslate from "@/hooks/useTranslation"
import { formatDate } from "@/lib/utils";
import { APIResponse, Review, PaginatedRes, TablePaginationProps } from "@/types";
import {  Box,  Flex,  Group, Text } from "@mantine/core";
import { DataTable, DataTableColumn } from "mantine-datatable"
import { KeyedMutator } from "swr";
import { Star } from "lucide-react";

const List = ({
  list,
  isLoading,
  error,
  mutate,
  paginationProps,
}: {
  list: Review[];
  isLoading?: boolean;
  error?: boolean;
  mutate: KeyedMutator<APIResponse<PaginatedRes<Review>>>;
  paginationProps: TablePaginationProps;
}) => {
  const t = useTranslate();

  const columns: DataTableColumn<Review>[] = [
    { 
      accessor: 'client.firstName',
      title: t('Author'),
      render: ({client}) => (
        <>
        <Group gap={"xs"} wrap="nowrap">
          <Box>
            <Text fz={"sm"} component="span" style={{textWrap: "nowrap"}}>{`${client.firstName} ${client.lastName} `}</Text>
          </Box>
        </Group>
        </>
      ),
    }, 
    { 
      accessor: 'rating',
      title: t('Rating'),
      render: ({rating}) => (
        <Flex gap={"xs"}>
          <Star color="var(--mantine-color-yellow-6)" fill="var(--mantine-color-yellow-6)" size={20} />
          {rating}
        </Flex>
      )
    },
    { 
      accessor: 'content',
      title: t('Content'),
    },
    { 
      accessor: 'caregiver.firstName',
      title: t('Caregiver'),
      render: ({caregiver}) => (
        <>
        <Group gap={"xs"} wrap="nowrap">
          <Box>
            <Text fz={"sm"} component="span" style={{textWrap: "nowrap"}}>{`${caregiver.firstName} ${caregiver.lastName} `}</Text>
          </Box>
        </Group>
        </>
      ),
    }, 
    { 
      accessor: 'createdAt',
      title: t('Date posted'),
      render: ({createdAt}) => formatDate(createdAt, "MMM. DD, YYYY HH:mm:ss"),
      noWrap: true,
    },      
  ];

  return (
    <>
      <DataTable
        // withTableBorder
        // withColumnBorders
        // striped
        verticalSpacing="md"
        backgroundColor={{light: "white", dark: "dark.6"}}
        highlightOnHover
        columns={columns}
        minHeight={300}
        records={list}
        fetching={isLoading}
        emptyState={<TableEmptyState error={error} mutate={mutate} />}
        totalRecords={paginationProps.totalRecords}
        recordsPerPage={paginationProps.recordsPerPage}
        page={paginationProps.page || 1}
        onPageChange={paginationProps.onPageChange}
        recordsPerPageOptions={paginationProps.recordsPerPageOptions}
        onRecordsPerPageChange={paginationProps.onRecordsPerPageChange}
      />
    </>
  )
};


export default List;