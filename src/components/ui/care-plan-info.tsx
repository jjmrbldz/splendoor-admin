import { formatDate, getAge } from "@/lib/utils";
import { RequestedCare } from "@/types";
import { Card, Grid, Text } from "@mantine/core";
import UserAddress from "./address";
import CarePlanDateRange from "./care-plan-date";


export default function CarePlainInfo({data}:{data: RequestedCare}) {

  return (
    <>
      <Grid.Col span={6} fz={"sm"}>
        <Text fw={500} c={"myColor.6"}>Concerning Care</Text>
        <Card shadow="none" bg={"gray.0"}>
          <Grid>
            <Grid.Col span={4}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Name</Text>
              {data.concerningCare.firstName} {data.concerningCare.lastName}
            </Grid.Col>
            <Grid.Col span={4}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Gender</Text>
              {data.concerningCare.gender} 
            </Grid.Col>
            <Grid.Col span={4}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Birthdate</Text>
              {formatDate(data.concerningCare.birthday, "MMM. DD, YYYY")} <Text fw={500} component="span">({getAge(data.concerningCare.birthday)} y/o)</Text>
            </Grid.Col>
            <Grid.Col span={4}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Relationship</Text>
              {data.concerningCare.relationship} 
            </Grid.Col>
            <Grid.Col span={8}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Address</Text>
              {data.concerningCare.relationship} 
              <UserAddress record={data.concerningCare} />
            </Grid.Col>            
          </Grid>
        </Card>
      </Grid.Col>
      <Grid.Col span={6} fz={"sm"}>
        <Text fw={500} c={"myColor.6"}>Client</Text>
        <Card shadow="none" bg={"gray.0"}>
          <Grid>
            <Grid.Col span={4}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Name</Text>
              {data.client.firstName} {data.client.lastName}
            </Grid.Col>
            <Grid.Col span={4}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Email</Text>
              {data.client.email} 
            </Grid.Col>
            <Grid.Col span={4}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Phone</Text>
              +{data.client.phone} 
            </Grid.Col>
          </Grid>
        </Card>
      </Grid.Col>
      <Grid.Col span={12} fz={"sm"}>
        <Text fw={500} c={"myColor.6"}>Care Plan Info</Text>
        <Card shadow="none" bg={"gray.0"}>
          <Grid columns={16}>
            <Grid.Col span={3}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Date</Text>
              <CarePlanDateRange 
                startDate={data.startDate}
                endDate={data.endDate}
                careTypeId={data.careTypeId}
                careSchedule={data.careSchedule}
              />
              {" "}<Text fz={"sm"} component="span" fw={"bold"}>({data.careType})</Text>
            </Grid.Col>
            <Grid.Col span={3}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Payment Term</Text>
              {data.paymentTerm} {(data.paymentDay && data.paymentTermId !== 1) ? `- every ${data.paymentDay}` : ""}
            </Grid.Col>
            <Grid.Col span={5}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Goals</Text>
              {data.goals}
            </Grid.Col>
            <Grid.Col span={5}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Other remarks</Text>
              {data.goals}
            </Grid.Col>
          </Grid>
        </Card>
      </Grid.Col>
    </>
  )
}