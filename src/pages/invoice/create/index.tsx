import { getCarePlanAPI, issueInvoiceAPI } from "@/api";
import { CarePlainInfo, NumberFormatter, PageTitle } from "@/components";
import { invoiceResolver } from "@/lib/validation";
import { IssueInvoiceInput } from "@/types";
import { ActionIcon, Button, Divider, Flex, Grid, Group, LoadingOverlay, NumberInput, Text, TextInput} from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import dayjs from "dayjs";
import { Calendar, Minus, Plus } from "lucide-react";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function IssueInvoice() {
  const { requestedCareId } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = getCarePlanAPI(requestedCareId);
  const form = useForm<IssueInvoiceInput>({
    initialValues: {
      invoiceNo: 0,
      requestedCareId: 0,
      invoiceDate: dayjs().toDate(),
      dueDate: dayjs().add(7, "days").toDate(),
      invoiceStatusId: 1,
      totalAmountDue: "0.00",
      invoiceItems: [
        { 
          description: "", 
          hours: 0, 
          rate: "0.00", 
          amount: "0.00", 
        },
      ],
    },
    validate: invoiceResolver,
  });

  const handleSubmit = async (values: IssueInvoiceInput) => {
    console.log("SUBMIT VALUE", values)
    // return;
    if (form.submitting) return;
    try {
      const res = await issueInvoiceAPI(values);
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

  const recalcTotals = () => {
    const values = form.getValues();

    let total = 0;

    const updatedItems = values.invoiceItems.map((item) => {
      const hours = Number(item.hours) || 0;
      const rate = Number(item.rate) || 0; 
      const amountNum = hours * rate;

      total += amountNum;

      return {
        ...item,
        amount: amountNum.toFixed(2),
      };
    });

    form.setValues({
      ...values,
      invoiceItems: updatedItems,
      totalAmountDue: total.toFixed(2),
    });
  };

  useEffect(() => {
    if (data && !isLoading) {
      form.setValues({
        requestedCareId: Number(requestedCareId)
      })
    }

    return () => form.reset();
  }, [data])

  return (
    <>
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
              <Grid>
                <Grid.Col span={12}>
                  <Text c={"blue"} fw={500}>Invoicing</Text>
                </Grid.Col>
                <Grid.Col span={4}>
                  <NumberInput
                    label="Invoice no."
                    id="invoiceNo"
                    {...form.getInputProps("invoiceNo")}
                    hideControls
                    required
                  />
                </Grid.Col>
                <Grid.Col span={4}>
                  <DatePickerInput
                    label="Invoice Date"
                    rightSection={<Calendar size={16} />}
                    {...form.getInputProps("invoiceDate")}
                  />
                </Grid.Col>
                <Grid.Col span={4}>
                  <DatePickerInput
                    label="Due on"
                    rightSection={<Calendar size={16} />}
                    {...form.getInputProps("dueDate")}
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Text c={"blue"} fw={500}>Invoice Line Items</Text>
                </Grid.Col>
                <Grid.Col span={12}>
                  <Grid align="end">
                    {form.getValues().invoiceItems?.map((_item, index) => (
                      <React.Fragment key={index}>
                        <Grid.Col span={4}>
                          <TextInput
                            label="Description"
                            {...form.getInputProps(`invoiceItems.${index}.description`)}
                          />
                        </Grid.Col>
                        <Grid.Col span={2}>
                          <NumberInput
                            label="Hours / Miles"
                            {...form.getInputProps(`invoiceItems.${index}.hours`)}
                            onChange={(value) => {
                              const num = typeof value === "number" ? value : Number(value) || 0;
                              form.setFieldValue(`invoiceItems.${index}.hours`, num);
                              recalcTotals();
                            }}
                            
                          />
                        </Grid.Col>
                        <Grid.Col span={2}>
                          <NumberInput
                            label="Rate"
                            prefix="$ "
                            {...form.getInputProps(`invoiceItems.${index}.rate`)}
                            decimalScale={2}
                            fixedDecimalScale
                            thousandSeparator
                            hideControls
                            onChange={(value) => {
                              const num = typeof value === "number" ? value : Number(value) || 0;
                              form.setFieldValue(`invoiceItems.${index}.rate`, num.toString());
                              recalcTotals();
                            }}
                          />
                        </Grid.Col>
                        <Grid.Col span={3}>
                          <NumberInput
                            label="Amount"
                            prefix="$ "
                            {...form.getInputProps(`invoiceItems.${index}.amount`)}
                            decimalScale={2}
                            fixedDecimalScale
                            thousandSeparator
                            hideControls
                            onChange={(value) => {
                              const num = typeof value === "number" ? value : Number(value) || 0;
                              form.setFieldValue(`invoiceItems.${index}.amount`, num.toString());
                            }}
                          />
                        </Grid.Col>
                        <Grid.Col span={1}>
                          <Group align="end" gap={"sm"} mt={"auto"} wrap="nowrap">
                            
                            {(form.getValues().invoiceItems.length > 1 && index !== 0)  && (
                              <ActionIcon 
                                variant="outline" 
                                bdrs={999} 
                                color="red"
                                onClick={() => {
                                  form.removeListItem("invoiceItems", index);
                                  recalcTotals();
                                }}
                              >
                                <Minus size={16} />
                              </ActionIcon>
                            )}
                            {(form.getValues().invoiceItems.length - 1)=== index && (
                      
                              <ActionIcon 
                                variant="outline" 
                                bdrs={999} 
                                color="green"
                                onClick={() => {
                                  form.insertListItem("invoiceItems", { 
                                    description: "", 
                                    hours: 0, 
                                    rate: "0.00", 
                                    amount: "0.00", 
                                  },);
                                  recalcTotals();
                                }}
                              >
                                <Plus size={16} />
                              </ActionIcon>
                            )}
                          </Group>
                        </Grid.Col>
                      </React.Fragment>
                    ))}
                    <Grid.Col span={12}>
                      <Divider />
                    </Grid.Col>
                    <Grid.Col span={11}>
                      <Flex justify={"end"}>
                        <NumberFormatter 
                          prefix="Total:&nbsp; &nbsp; &nbsp; $ " 
                          value={form.getValues().totalAmountDue} 
                          decimalScale={2}
                          fixedDecimalScale
                          thousandSeparator
                          style={{fontWeight: 500}} 
                        />
                      </Flex>
                    </Grid.Col>
                    <Grid.Col span={2}></Grid.Col>
                  </Grid>
                </Grid.Col>
              </Grid>
            </Grid.Col>
          </Grid>
        )}
      </form>
      <LoadingOverlay visible={form.submitting || isLoading} />
    </>
  )
}