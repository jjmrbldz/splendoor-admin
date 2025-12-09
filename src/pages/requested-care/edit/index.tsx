import { getCarePlanAPI } from "@/api";
import { updateCarePlanAPI } from "@/api/care-plan/put";
import { CarePlainInfo, CarePlanScheduleForm, PageTitle, UpdateCarePlanForm } from "@/components";
import { CarePlanFormProvider, useCarePlanForm } from "@/context";
import { autoGroupCareSchedules } from "@/lib/utils";
import { carePlanResolver } from "@/lib/validation/care-plan";
import { CarePlanSchema } from "@/types";
import { Button, Divider, Grid, Group, LoadingOverlay} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditRequestedCare() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = getCarePlanAPI(id);
  const form = useCarePlanForm({
    initialValues: {
      statusId: "",
      rate: 0,
      // services: ["Personal Care", "Companionship", "Transportation", "Medication", "Special Service", "Housekeeping"],
      services: [
        { service: "Personal Care", selected: false },
        { service: "Companionship", selected: false },
        { service: "Transportation", selected: false },
        { service: "Medication", selected: false },
        { service: "Special Service", selected: false },
        { service: "Housekeeping", selected: false },
      ],
      schedule: [],
      careNeeds: [
        { careNeed: "Bathing", severity: "" },
        { careNeed: "Dressing", severity: "" },
        { careNeed: "Grooming", severity: "" },
        { careNeed: "Meal", severity: "" },
        { careNeed: "Medication", severity: "" },
        { careNeed: "Mobility", severity: "" },
      ],
    },
    validate: carePlanResolver,
  });

  const handleSubmit = async (values: CarePlanSchema) => {
    console.log("SUBMIT VALUE", values)
    // return;
    if (form.submitting) return;
    try {
      const res = await updateCarePlanAPI(values, id);
      const isSuccess = res.statusCode === 200;
      if (res.statusCode === 200) {

        notifications.show({
          message: res.message,
          color: isSuccess ? 'green' : 'red',
          position: 'top-right'
        });
        form.reset();
        navigate(-1);
      }

    } catch (error: any) {
      console.log(error);
      notifications.show({
        title: 'Failed!',
        message: `${(error.response && (error.response.data?.message)) || error.message} ${error.description}`,
        color: 'red',
        position: 'top-right'
      });
    }
  }

  useEffect(() => {
    if (!isLoading && data?.data) {
      const { statusId, careNeeds, careServices, careSchedule, rate } = data.data;

      const initialCareNeeds = form.getValues().careNeeds;
      const initialServices = form.getValues().services;

      const careNeedValues = initialCareNeeds?.map(item => {
        const savedCareNeed = careNeeds.find(s => s.careNeedLabel === item.careNeed);
        if (savedCareNeed) {
          return {
            ...item,
            careNeedId: savedCareNeed.careNeedId,
            severity: savedCareNeed.severityLabel,
          }
        }
        return item;
      });

      const servicesValues = initialServices?.map(item => {
        const savedService = careServices.find(s => s.serviceLabel === item.service);
        if (savedService) {
          return {
            ...item,
            serviceId: savedService.serviceId,
            selected: true,
          }
        }
        return item;
      });

      form.setValues({
        statusId: String(statusId),
        rate: Number(rate),
        careNeeds: careNeedValues,
        services: servicesValues,
        schedule: autoGroupCareSchedules(careSchedule),
      })
    }

    return () => form.reset();
  }, [data]);

  // useEffect(() => {
  //   console.log("Form Values", form.values)
  // }, [form])

  return (
    <CarePlanFormProvider form={form}>
      <form onSubmit={form.onSubmit((values) => handleSubmit(values))}>
        <PageTitle 
          replaceTitle={`Requested Care Details - ${data?.data?.concerningCare?.firstName ?? ""} ${data?.data?.concerningCare?.lastName ?? ""}`} 
          actions={
            <Group gap={'xs'}>
              <Button type="submit" loading={form.submitting}>Submit</Button>
            </Group>
          } 
        />
        {data?.data && (
          <Grid py={'sm'}>
            <CarePlainInfo 
              data={data?.data}
            />
            <Grid.Col span={12}>
              <Divider />
            </Grid.Col>
            <Grid.Col span={6}>
              <UpdateCarePlanForm />
            </Grid.Col>
            <Grid.Col span={6}>
              <CarePlanScheduleForm />
            </Grid.Col>
          </Grid>
        )}
      </form>
      <LoadingOverlay visible={form.submitting || isLoading} />
    </CarePlanFormProvider>
  )
}