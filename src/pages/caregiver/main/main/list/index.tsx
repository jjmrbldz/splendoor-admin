import { EditRowButton, NumberFormatter, TableEmptyState, UserAddress, UserEmail, UserStatusBadge } from "@/components"
import UserAvatar from "@/components/ui/user-avatar";
import useTranslate from "@/hooks/useTranslation"
import { APIResponse, PaginatedRes, TablePaginationProps, User } from "@/types";
import {  Box, Group, Text, } from "@mantine/core";
import { Mars, Venus } from "lucide-react";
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
      accessor: 'employeeNumber',
      title: t('Employee No.'),
    }, 
    { 
      accessor: 'firstName',
      title: t('name'),
      render: (record) => (
        <>
        <Group gap={"xs"}>
          <UserAvatar avatar={record.avatar} />
          <Box>
            <Text fz={"sm"} component="span">{`${record.firstName} ${record.lastName} `}</Text>
            <Text fz={"sm"} component="span" c={"dimmed"}>{`(${record.nickname})`}</Text>
          </Box>
          {record.gender === "Female" ? (
            <Venus color="var(--mantine-color-pink-5)" />
          ) : (
            <Mars color="var(--mantine-color-blue-5)" />
          )}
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
      accessor: 'rate',
      title: t('Rate'),
      render: ({rate}) => <NumberFormatter value={rate} prefix="$ " suffix="/hr"   thousandSeparator style={{fontWeight: "medium"}} />,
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
      accessor: 'actions',
      title: t('Actions'),
      textAlign: 'center',
      render: (record) => (
        <Group gap={'xs'} justify="center" wrap="nowrap">
          <EditRowButton path={`edit/${record.id}`} />
          {/* <ActionIcon variant="outline" radius="xl" color="blue" children={<Pencil size={14} />} onClick={() => handleOpen(record)} /> */}
          {/* <DeleteRowButton id={record.id} deleteAPI={deleteLevelAPI} successCallback={mutate} /> */}
        </Group>
      )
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