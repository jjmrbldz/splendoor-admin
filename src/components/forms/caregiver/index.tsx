import { AvatarUpload, FileUpload, SelectCity, SelectState, SelectUserStatus } from "@/components";
import useTranslate from "@/hooks/useTranslation";
import { relationshipOptions } from "@/lib/constants";
import { TCaregiverBody } from "@/types";
import { Divider, Grid, NumberInput, Select, Switch, Text, Textarea, TextInput, Title } from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { UseFormReturnType } from "@mantine/form";
import { Calendar, DollarSign, Hash, VenusAndMars } from "lucide-react";

interface Props {
  form: UseFormReturnType<TCaregiverBody>;
  isEditing?: boolean;
}

const CaregiverForm = ({form, isEditing}: Props) => {
  const t = useTranslate();
  
  return (
    <Grid py={'sm'}>
      <Grid.Col span={6}>
        <Grid>
          <Grid.Col>
            <Title my={"md"} c={"blue"} order={5}>Basic info</Title>
          </Grid.Col>
          <Grid.Col>
            <AvatarUpload 
              callback={(data) => {
                form.setFieldValue("avatar", data)
              }} 
              attachment={form.values.avatar}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <SelectUserStatus
              label={t("Status")}
              id="userStatusId"
              placeholder="Select status"
              {...form.getInputProps("userStatusId")}
              searchable
            />
          </Grid.Col>
          <Grid.Col span={8}></Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label={t("Employee no.")}
              id="employeeNumber"
              leftSection={<Hash size={16} />}
              placeholder="Enter employee no."
              {...form.getInputProps("employeeNumber")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <DateInput
              label={t("Birthday")}
              id="birthday"
              leftSection={<Calendar size={16} />}
              placeholder="Set birthdate"
              {...form.getInputProps("birthday")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <NumberInput
              label={t("Rate")}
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
          <Grid.Col span={4}>
            <TextInput
              label={t("Last name")}
              id="lastName"
              placeholder="Enter last name"
              {...form.getInputProps("lastName")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label={t("First name")}
              id="firstName"
              placeholder="Enter first name"
              {...form.getInputProps("firstName")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label={t("Middle name")}
              id="middleName"
              placeholder="Enter Middle name"
              {...form.getInputProps("middleName")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label={t("Nickname")}
              id="nickname"
              placeholder="Enter Nickname"
              {...form.getInputProps("nickname")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <Select
              label={t("Gender")}
              id="gender"
              leftSection={<VenusAndMars size={16} />}
              data={["Male", "Female"]}
              placeholder="Choose gender"
              {...form.getInputProps("gender")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <Select
              label={t("Blood type")}
              id="bloodType"
              data={["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]}
              placeholder="Choose blood type"
              {...form.getInputProps("bloodType")}
            />
          </Grid.Col>
          <Grid.Col span={12}>  
            <Divider my={"lg"} />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label={t("Phone")}
              id="phone"
              type="tel"
              minLength={11}
              maxLength={11}
              {...form.getInputProps("phone")}
              placeholder={t("Enter 11 digit phone number (0-9 only)")}
              onChange={(e) => {
                const onlyNums = e.currentTarget.value.replace(/\D/g, "");
                form.setFieldValue("phone", onlyNums);
              }}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label={t("Email")}
              id="email"
              placeholder="Enter email"
              {...form.getInputProps("email")}
            />
          </Grid.Col>
          <Grid.Col span={12}>  
            <Divider my={"lg"} />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label={t("Address")}
              id="addressLine1"
              placeholder="Enter address line 1"
              {...form.getInputProps("addressLine1")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label=" "
              id="addressLine2"
              placeholder="Enter address line 2 (optional)"
              {...form.getInputProps("addressLine2")}
            />
          </Grid.Col>
          <Grid.Col span={4}></Grid.Col>
          <Grid.Col span={4}>
            <SelectCity
              id="cityId"
              stateId={form.values.stateId}
              placeholder="Select city"
              {...form.getInputProps("cityId")}
              searchable
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <SelectState
              id="stateId"
              placeholder="Select state"
              {...form.getInputProps("stateId")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              id="zipCode"
              placeholder="Enter zip code"
              {...form.getInputProps("zipCode")}
              onChange={(e) => {
                const onlyNums = e.currentTarget.value.replace(/\D/g, "");
                form.setFieldValue("zipCode", onlyNums);
              }}
            />
          </Grid.Col>
          <Grid.Col span={12}>  
            <Divider my={"lg"} />
          </Grid.Col>
          <Grid.Col span={12}>
            <Textarea
              label="About"
              id="otherRemarks"
              placeholder="Write some thing abou him/her"
              {...form.getInputProps("otherRemarks")}
              rows={3}
            />
          </Grid.Col>
          
          
        </Grid>        
      </Grid.Col>
      <Grid.Col span={6}>
        <Grid>
          <Grid.Col>
            <Title my={"md"} c={"blue"} order={5}>Person to notify, in case of emergency</Title>
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label={t("Full name")}
              id="emergencyContact.fullName"
              placeholder="Enter full name"
              {...form.getInputProps("emergencyContact.fullName")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <Select
              label={t("Relationship")}
              id="emergencyContact.relationship"
              data={relationshipOptions}
              placeholder="Select relationship"
              searchable
              {...form.getInputProps("emergencyContact.relationship")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label={t("Contact")}
              id="emergencyContact.contact"
              type="tel"
              minLength={11}
              maxLength={11}
              {...form.getInputProps("emergencyContact.contact")}
              placeholder={t("Enter 11 digit phone number (0-9 only)")}
              onChange={(e) => {
                const onlyNums = e.currentTarget.value.replace(/\D/g, "");
                form.setFieldValue("emergencyContact.contact", onlyNums);
              }}
            />
          </Grid.Col>
          {!isEditing && (
            <Grid.Col>
              <Switch
                id="emergencyContact.sameAsAddressAbove"
                label={t("Same address as caregiver")}
                checked={form.values.emergencyContact.sameAsAddressAbove}
                onChange={(event) => {
                  form.setFieldValue("emergencyContact.sameAsAddressAbove", event.currentTarget.checked)
                  if (event.currentTarget.checked) {
                    form.setFieldValue("emergencyContact.addressLine1", form.values.addressLine1);
                    form.setFieldValue("emergencyContact.addressLine2", form.values.addressLine2);
                    form.setFieldValue("emergencyContact.cityId", form.values.cityId);
                    form.setFieldValue("emergencyContact.stateId", form.values.stateId);
                    form.setFieldValue("emergencyContact.countryId", form.values.countryId);
                    form.setFieldValue("emergencyContact.zipCode", form.values.zipCode);
                  }
                }}
                // disabled={isEditing}
              />
            </Grid.Col>
          )}
          <Grid.Col span={4}>
            <TextInput
              label={t("Address")}
              id="emergencyContact.addressLine1"
              placeholder="Enter address line 1"
              disabled={form.values.emergencyContact.sameAsAddressAbove}
              {...form.getInputProps("emergencyContact.addressLine1")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label=" "
              id="emergencyContact.addressLine2"
              placeholder="Enter address line 2 (optional)"
              disabled={form.values.emergencyContact.sameAsAddressAbove}
              {...form.getInputProps("emergencyContact.addressLine2")}
            />
          </Grid.Col>
          <Grid.Col span={4}></Grid.Col>
          <Grid.Col span={4}>
            <SelectCity
              id="emergencyContact.cityId"
              stateId={form.values.stateId}
              placeholder="Select city"
              disabled={form.values.emergencyContact.sameAsAddressAbove}
              {...form.getInputProps("emergencyContact.cityId")}
              searchable
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <SelectState
              id="emergencyContact.stateId"
              placeholder="Select state"
              {...form.getInputProps("emergencyContact.stateId")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              id="emergencyContact.zipCode"
              placeholder="Enter zip code"
              {...form.getInputProps("emergencyContact.zipCode")}
              disabled={form.values.emergencyContact.sameAsAddressAbove}
              onChange={(e) => {
                const onlyNums = e.currentTarget.value.replace(/\D/g, "");
                form.setFieldValue("emergencyContact.zipCode", onlyNums);
              }}
            />
          </Grid.Col>
          <Grid.Col span={12}>  
            <Divider my={"md"} />
          </Grid.Col>
        </Grid>
        <Grid>
          <Grid.Col>
            <Title my={"md"} c={"blue"} order={5}>Requirements</Title>
          </Grid.Col>
          <Grid.Col>
            <FileUpload
              label={t("Homecare Aide License")}
              callback={(data) => {
                form.setFieldValue("attachments.attachment1", data)
              }}
              attachment={form.values.attachments.attachment1}
            />
          </Grid.Col>
          <Grid.Col>
            <FileUpload
              label={t("Fingerprint")}
              callback={(data) => {
                form.setFieldValue("attachments.attachment2", data)
              }}
              attachment={form.values.attachments.attachment2}
            />
          </Grid.Col>
          <Grid.Col>
            <FileUpload
              label={t("First aid certification")}
              callback={(data) => {
                form.setFieldValue("attachments.attachment3", data)
              }}
              attachment={form.values.attachments.attachment3}
            />
          </Grid.Col>
          <Grid.Col>
            <FileUpload
              label={t("Covid Vaccination Record")}
              callback={(data) => {
                form.setFieldValue("attachments.attachment4", data)
              }}
              attachment={form.values.attachments.attachment4}
            />
          </Grid.Col>
          <Grid.Col>
            <FileUpload
              label={t("Driver’s License")}
              callback={(data) => {
                form.setFieldValue("attachments.attachment5", data)
              }}
              attachment={form.values.attachments.attachment5}
            />
          </Grid.Col>
        </Grid>
      </Grid.Col>
    </Grid>
  )
}

export default CaregiverForm;