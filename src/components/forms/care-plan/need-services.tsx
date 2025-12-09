import SelectCarePlanStatus from "@/components/ui/select/care-plan-status";
import { useCarePlanFormContext } from "@/context"
import { Button, Grid, NumberInput, Select, Text } from "@mantine/core";
import { DollarSign } from "lucide-react";


export default function UpdateCarePlanForm() {
  const form = useCarePlanFormContext();
  return (
    <Grid>
      <Grid.Col span={6}>
        <SelectCarePlanStatus
          label="Status"
          id="statusId"
          placeholder="Select status"
          {...form.getInputProps("statusId")}
          searchable
        />
      </Grid.Col>
      <Grid.Col span={6}>
        <NumberInput
          label="Rate"
          id="rate"
          {...form.getInputProps("rate")}
          min={0.00}
          leftSection={<DollarSign size={16} />}
          rightSection={<Text pr={"xs"} size="sm">/hr</Text>}
          decimalScale={2}
          thousandSeparator
          hideControls
        />
      </Grid.Col>
      <Grid.Col span={12}>
        <Text fw={500} c={"myColor.6"}>Care Needs</Text>
      </Grid.Col>
      {form.getValues().careNeeds.map((item, index) => (
        <Grid.Col key={index} span={4}>
          <Select 
            label={item.careNeed}
            data={["Partial", "Full", "Independent"]}
            key={form.key(`careNeeds.${index}.severity`)}
            {...form.getInputProps(`careNeeds.${index}.severity`)}
          />
        </Grid.Col>
      ))}
      <Grid.Col span={12}>
        <Text fw={500} c={"myColor.6"}>Care Service</Text>
      </Grid.Col>
      {form.getValues().services?.map((item, index) => (
        <Grid.Col key={index} span={4}>
          {/* <Select 
            label={item}
            data={["Partial", "Full", "Independent"]}
            key={form.key(`careNeeds.${index}.severity`)}
            {...form.getInputProps(`careNeeds.${index}.severity`)}
          /> */}
          <Button 
            variant={item.selected ? "filled" : "outline"}
            onClick={() => {
              if (item.selected) {
                form.setFieldValue(`services.${index}.selected`, false);
              } else {
                form.setFieldValue(`services.${index}.selected`, true);
              }
            }} 
            fullWidth
          >
            {item.service}
          </Button>
        </Grid.Col>
      ))}
    </Grid>
  )
}