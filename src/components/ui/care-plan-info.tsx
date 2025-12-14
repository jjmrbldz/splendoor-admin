import { extractAndTruncateFilename, formatDate, getAge } from "@/lib/utils";
import { RequestedCare } from "@/types";
import { Anchor, Box, Card, Grid, Text } from "@mantine/core";
import UserAddress from "./address";
import CarePlanDateRange from "./care-plan-date";
import { MEDIA_URL } from "@/lib/constants";
import NumberFormatter from "./number-formatter";


export default function CarePlainInfo({data}:{data: RequestedCare}) {
  const attachments = data.attachments;

  return (
    <>
      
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
        <Text fw={500} c={"myColor.6"}>Care Plan Info</Text>
        <Card shadow="none" bg={"gray.0"}>
          <Grid columns={12}>
            <Grid.Col span={6}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Date</Text>
              <CarePlanDateRange 
                startDate={data.startDate}
                endDate={data.endDate}
                careTypeId={data.careTypeId}
                careSchedule={data.careSchedule}
              />
              {" "}<Text fz={"sm"} component="span" fw={"bold"}>({data.careType})</Text>
            </Grid.Col>
            <Grid.Col span={4}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Payment Term</Text>
              {data.paymentTerm} {(data.paymentDay && data.paymentTermId !== 1) ? `- every ${data.paymentDay}` : ""}
            </Grid.Col>
            <Grid.Col span={2}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Rate</Text>
              <NumberFormatter value={data.rate} prefix="$ " suffix="/hr" thousandSeparator style={{fontWeight: 500}} />
            </Grid.Col>
            <Grid.Col span={6}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Goals</Text>
              {data.goals}
            </Grid.Col>
            <Grid.Col span={6}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Other remarks</Text>
              {data.otherRemarks}
            </Grid.Col>
          </Grid>
        </Card>
      </Grid.Col>
      <Grid.Col span={6} fz={"sm"}>
        <Text fw={500} c={"myColor.6"}>Concerning Care</Text>
        <Card shadow="none" bg={"gray.0"}>
          <Grid align="stretch">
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
            <Grid.Col span={12}>
              <Text c={"dimmed"} fz={"sm"} fw={500}>Attachments</Text>
              <Box>
                Medicine Routine -{" "}
                {attachments && (
                  <Anchor href={`${MEDIA_URL}${attachments.attachment1}`} target="_blank">{extractAndTruncateFilename(attachments.attachment1)}</Anchor>
                )}
              </Box>
              <Box>
                Medical Record -{" "}
                {attachments && (
                  <Anchor href={`${MEDIA_URL}${attachments.attachment2}`} target="_blank">{extractAndTruncateFilename(attachments.attachment2)}</Anchor>
                )}
              </Box>
              <Box>
                Other attachment -{" "}
                {attachments && (
                  <Anchor href={`${MEDIA_URL}${attachments.attachment3}`} target="_blank">{extractAndTruncateFilename(attachments.attachment3)}</Anchor>
                )}
              </Box>
              
            </Grid.Col>         
          </Grid>
        </Card>
      </Grid.Col>
      <Grid.Col span={6} fz={"sm"}>
        
      </Grid.Col>
    </>
  )
}