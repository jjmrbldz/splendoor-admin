import { CarePlanDateRange, CareStatusBadge, EditRowButton, Gender, NumberFormatter, TableEmptyState, UserAddress, UserEmail } from "@/components"
import CareNeedList from "@/components/ui/careneed-list";
import CareServiceList from "@/components/ui/careservice-list";
import ScheduleList from "@/components/ui/schedule-list";
import useTranslate from "@/hooks/useTranslation"
import { formatDate } from "@/lib/utils";
import { APIResponse, PaginatedRes, RequestedCare, TablePaginationProps } from "@/types";
import {  Box, Card, Grid, Group, Text } from "@mantine/core";
import { DataTable, DataTableColumnGroup } from "mantine-datatable"
import { KeyedMutator } from "swr";
import { useState } from "react";
import { ActionIcon } from "@mantine/core";
import { ChevronRight } from "lucide-react";
import InvoiceDetails from "@/components/ui/invoice-details";


const List = ({
  list,
  isLoading,
  error,
  mutate,
  paginationProps,
}: {
  list: RequestedCare[];
  isLoading?: boolean;
  error?: boolean;
  mutate: KeyedMutator<APIResponse<PaginatedRes<RequestedCare>>>;
  paginationProps: TablePaginationProps;
}) => {
  const t = useTranslate();
  const [expandedRecordIds, setExpandedRecordIds] = useState<Array<number>>([]);

  const columns: DataTableColumnGroup<RequestedCare>[] = [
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
          accessor: 'concerningCare.relationship',
          title: t('Relationship'),
        }, 
        { 
          accessor: 'email',
          title: t('Email'),
          render: ({client}) => <UserEmail email={client.email!} />,
        }, 
      ],
    }, 
    {
      id: 'care',
      title: "Concerning Care",
      style: { textAlign: "center", 
        // backgroundColor: "var(--mantine-color-yellow-1) !important", 
        // borderBottom: 0 
      },
      columns: [
        { 
          accessor: 'concerningCare.firstName',
          title: t('Concerning care'),
          render: ({concerningCare}) => (
            <>
            <Group gap={"xs"} wrap="nowrap">
              <Box>
                <Text fz={"sm"} component="span" style={{textWrap: "nowrap"}}>{`${concerningCare.firstName} ${concerningCare.lastName} `}</Text>
              </Box>
              <Gender gender={concerningCare.gender!} />
            </Group>
            </>
          ),
        }, 
        { 
          accessor: 'concerningCare.birthday',
          title: t('Birthdate'),
          render: ({concerningCare}) => formatDate(concerningCare.birthday, "MMMM DD, YYYY"),
          noWrap: true,
        },  
        { 
          accessor: 'status',
          title: t('Status'),
          render: ({statusId}) => <CareStatusBadge status={statusId}  />,
        }, 
        { 
          accessor: 'startDate',
          title: t('Care Plan Date'),
          render: ({startDate, endDate, careTypeId, careSchedule}) => (
            <CarePlanDateRange 
              {...{startDate, endDate, careTypeId, careSchedule}}
            />
          )
        
        }, 
        { 
          accessor: 'addressLine1',
          title: t('Address'),
          render: ({concerningCare}) => <UserAddress record={concerningCare} />,
        },
        { 
          accessor: 'rate',
          title: t('Rate'),
          render: ({rate}) => rate !== "0.00" ? <NumberFormatter value={rate} prefix="$ " suffix="/hr" thousandSeparator style={{fontWeight: 500}} /> : "TBD",
          noWrap: true
        },
      ],
    },
    
    {
      id: 'actions',
      title: "",
      columns: [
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
      ],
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
                <Text c={"dimmed"} fw={500}>Details</Text>
                <Card shadow="none" bg={"gray.0"}>
                  <Group align="start" gap={"xl"}>
                    <ScheduleList data={record.careSchedule} />
                    <CareNeedList data={record.careNeeds} />
                    <CareServiceList data={record.careServices} />
                  </Group>
                </Card>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text c={"dimmed"} fw={500}>Invoice</Text>
                <Card shadow="none" bg={"gray.0"}>
                  <InvoiceDetails data={record} />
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