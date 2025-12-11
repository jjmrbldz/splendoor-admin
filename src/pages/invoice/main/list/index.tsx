import { Gender, InvoiceStatusBadge, NumberFormatter, TableEmptyState, UserEmail } from "@/components"
import useTranslate from "@/hooks/useTranslation"
import { formatDate } from "@/lib/utils";
import { APIResponse, InvoiceDetails, PaginatedRes, TablePaginationProps } from "@/types";
import {  Box, Card, Grid, Group, Text, List as MantineList } from "@mantine/core";
import { DataTable, DataTableColumnGroup } from "mantine-datatable"
import { KeyedMutator } from "swr";
import { useState } from "react";
import { ActionIcon } from "@mantine/core";
import { ChevronRight } from "lucide-react";


const List = ({
  list,
  isLoading,
  error,
  mutate,
  paginationProps,
}: {
  list: InvoiceDetails[];
  isLoading?: boolean;
  error?: boolean;
  mutate: KeyedMutator<APIResponse<PaginatedRes<InvoiceDetails>>>;
  paginationProps: TablePaginationProps;
}) => {
  const t = useTranslate();
  const [expandedRecordIds, setExpandedRecordIds] = useState<Array<number>>([]);

  const columns: DataTableColumnGroup<InvoiceDetails>[] = [
    {
      id: "expander",
      title: "",
      columns: [
        {
          accessor: "expander",
          title: "",
          width: 40,
          textAlign: "center",
          render: (record) => {
            const isExpanded = expandedRecordIds.includes(record.id);

            return (
              <ActionIcon
                variant="subtle"
                radius="xl"
                onClick={(e) => {
                  e.stopPropagation(); // don't trigger row click
                  setExpandedRecordIds((prev) =>
                    isExpanded
                      ? prev.filter((id) => id !== record.id)
                      : [...prev, record.id]
                  );
                }}
              >
                <ChevronRight
                  style={{
                    transition: "transform 150ms ease",
                    transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)",
                  }}
                  size={16}
                />
              </ActionIcon>
            );
          },
        },
      ],
    },
    {
      id: 'invoice',
      title: "Invoice",
      style: { textAlign: "center", 
        // backgroundColor: "var(--mantine-color-yellow-1) !important", 
        // borderBottom: 0 
      },
      columns: [
        { 
          accessor: 'invoiceNo',
          title: t('Invoice no.'),
          render: ({invoiceNo}) => <NumberFormatter value={invoiceNo} prefix="#" style={{fontWeight: 500}} />,
        }, 
        { 
          accessor: 'status',
          title: t('Status'),
          render: ({statusId}) => <InvoiceStatusBadge status={statusId}  />,
        }, 
        { 
          accessor: 'invoiceDate',
          title: t('Date Issued'),
          render: ({invoiceDate}) => formatDate(invoiceDate, "MMM. DD, YYYY"),
          noWrap: true,
        },  
        { 
          accessor: 'dueDate',
          title: t('Due on'),
          render: ({dueDate}) => formatDate(dueDate, "MMM. DD, YYYY"),
          noWrap: true,
        },  
        
        
        { 
          accessor: 'totalAmountDue',
          title: t('Total amount due'),
          render: ({totalAmountDue}) => <NumberFormatter value={totalAmountDue} prefix="$ " thousandSeparator style={{fontWeight: 500}} />,
          noWrap: true
        },
      ],
    },
    {
      id: 'client',
      title: "Client",
      style: { textAlign: "center", 
        // backgroundColor: "var(--mantine-color-yellow-1) !important", 
        // borderRight: 1 
      },
      columns: [
        { 
          accessor: 'client.firstName',
          title: t('Name'),
          render: ({client}) => (
            <>
            <Group gap={"xs"} wrap="nowrap">
              <Box>
                <Text fz={"sm"} component="span" style={{textWrap: "nowrap"}}>{`${client.firstName} ${client.lastName} `}</Text>
              </Box>
              <Gender gender={client.gender!} />
            </Group>
            </>
          ),
        }, 
        { 
          accessor: 'client.phone',
          title: t('Phone'),
        }, 
        { 
          accessor: 'email',
          title: t('Email'),
          render: ({client}) => <UserEmail email={client.email!} />,
        }, 
      ],
    },       
    // {
    //   id: 'actions',
    //   title: "",
    //   columns: [
    //     { 
    //       accessor: 'actions',
    //       title: t('Actions'),
    //       textAlign: 'center',
    //       render: (record) => (
    //         <Group gap={'xs'} justify="center" wrap="nowrap">
    //           <EditRowButton path={`edit/${record.id}`} />
    //           {/* <ActionIcon variant="outline" radius="xl" color="blue" children={<Pencil size={14} />} onClick={() => handleOpen(record)} /> */}
    //           {/* <DeleteRowButton id={record.id} deleteAPI={deleteLevelAPI} successCallback={mutate} /> */}
    //         </Group>
    //       )
    //     },
    //   ],
    // },
    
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
        groups={columns}
        minHeight={300}
        records={list}
        rowExpansion={{
          allowMultiple: true,
          expanded: {
            recordIds: expandedRecordIds,
            onRecordIdsChange: setExpandedRecordIds,
          },
          content: ({ record }) => (
            <Grid p={"md"} columns={12}>
              <Grid.Col span={6}>
                <Text c={"dimmed"} fw={500}>Invoice line items</Text>
                <Card shadow="none" bg={"gray.0"}>
                  <div className="">
                    {/* <Text c={"dimmed"} fw={500}>Invoice line items</Text> */}
                    <MantineList>
                      {record.invoiceItems?.map((item) => (
                        <MantineList.Item fz={"sm"}>
                          <Text> {item.description} -  <NumberFormatter value={item.amount} prefix="$ " thousandSeparator style={{fontWeight: 500}} />  </Text> 
                        </MantineList.Item>
                      ))}
                    </MantineList>
                  </div>
                </Card>
              </Grid.Col>
            </Grid>
          ),
        }}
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