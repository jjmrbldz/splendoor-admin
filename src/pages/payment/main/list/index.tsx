import { CustomImage, NumberFormatter, PaymentStatusBadge, TableEmptyState, UserEmail } from "@/components"
import useTranslate from "@/hooks/useTranslation"
import { formatDate } from "@/lib/utils";
import { APIResponse, PaginatedRes, TablePaginationProps, PaymentTransaction, PaymentSummary } from "@/types";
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
  list: PaymentTransaction[];
  isLoading?: boolean;
  error?: boolean;
  mutate: KeyedMutator<APIResponse<PaginatedRes<PaymentTransaction, PaymentSummary>>>;
  paginationProps: TablePaginationProps;
}) => {
  const t = useTranslate();

  const columns: DataTableColumn<PaymentTransaction>[] = [
    { 
      accessor: 'statusId',
      title: t('Status'),
      render: ({statusId}) => <PaymentStatusBadge status={statusId}  />,
    },
    { 
      accessor: 'client.firstName',
      title: t('Name'),
      render: (record) => (
        <>
        <Group gap={"xs"}>
          <Box>
            <Text fz={"sm"} component="span">{`${record.client.firstName} ${record.client.lastName} `}</Text>
          </Box>
        </Group>
        </>
      ),
      noWrap: true,
    }, 
    { 
      accessor: 'client.email',
      title: t('Email'),
      render: ({client}) => <UserEmail email={client.email} />,
    }, 
    
    { 
      accessor: 'client.phone',
      title: t('Phone'),
    }, 
    { 
      accessor: 'paymentMethod',
      title: t('Payment method'),
    }, 
    { 
      accessor: 'attachment',
      title: t('Proof of payment'),
      render: ({attachment}) => attachment ? <CustomImage file={attachment} /> : "-"
    },
    { 
      accessor: 'amount',
      title: t('Amount'),
      textAlign: 'center',
      render: ({amount, currency}) => amount ? <NumberFormatter value={amount} prefix={`${currency} `} thousandSeparator style={{fontWeight: 500, textWrap: "nowrap"}} /> : "-",
    },
    { 
      accessor: 'date',
      title: t('Date'),
      render: (record) => formatDate(record.date, "MMM. DD, YYYY HH:mm a"),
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