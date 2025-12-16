import { TableEmptyState, UserAddress, UserEmail, UserStatusBadge } from "@/components"
import UserAvatar from "@/components/ui/user-avatar";
import useTranslate from "@/hooks/useTranslation"
import { formatDate } from "@/lib/utils";
import { APIResponse, PaginatedRes, TablePaginationProps, User } from "@/types";
import {  Box, Group, Text, } from "@mantine/core";
import { DataTable, DataTableColumn } from "mantine-datatable"
import { KeyedMutator } from "swr";

const List = ({
  list,
  isLoading,
  error,
  mutate,
  paginationProps,
}: {
  list: User[];
  isLoading?: boolean;
  error?: boolean;
  mutate: KeyedMutator<APIResponse<PaginatedRes<User>>>;
  paginationProps: TablePaginationProps;
}) => {
  const t = useTranslate();

  const columns: DataTableColumn<User>[] = [
    { 
      accessor: 'firstName',
      title: t('name'),
      render: (record) => (
        <>
        <Group gap={"xs"}>
          <UserAvatar avatar={record.avatar} />
          <Box>
            <Text fz={"sm"} component="span">{`${record.firstName} ${record.lastName} `}</Text>
            <Text fz={"sm"} component="span" c={"dimmed"}>{`(${record.username})`}</Text>
          </Box>
        </Group>
        </>
      ),
      noWrap: true,
    }, 
    { 
      accessor: 'userStatusId',
      title: t('Status'),
      render: ({userStatusId}) => <UserStatusBadge status={userStatusId}  />,
    },
    { 
      accessor: 'phone',
      title: t('Phone'),
    }, 
    { 
      accessor: 'email',
      title: t('Email'),
      render: ({email}) => <UserEmail email={email} />,
    }, 
    { 
      accessor: 'addressLine1',
      title: t('Address'),
      render: (record) => <UserAddress record={record} />,
    }, 
    { 
      accessor: 'dateRegistered',
      title: t('Date registered'),
      render: (record) => formatDate(record.dateRegistered, "MMM. DD, YYYY HH:mm a"),
    }, 
  ];

  return (
    <>
      <DataTable
        // withTableBorder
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