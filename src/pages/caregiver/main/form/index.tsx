import { getCaregiverAPI, onboardCaregiverAPI, updateCaregiverAPI } from "@/api";
import { CaregiverForm, PageTitle } from "@/components"
import useTranslate from "@/hooks/useTranslation";
import { caregiverInitVals } from "@/lib/constants";
import { caregiverResolver } from "@/lib/validation";
import { APIResponse, TCaregiverBody } from "@/types";
import { Button, Group, LoadingOverlay } from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

const CaregiverFormPage = () => {
  const t = useTranslate();
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm<TCaregiverBody>({
    initialValues: caregiverInitVals,
    validate: caregiverResolver
  });
  const {swr: {data, isLoading}} = getCaregiverAPI(id);

  const isEditing = useMemo(() => !!id, [id]);

  const handleSubmit = async (values: TCaregiverBody) => {
    console.log(values)
    // return;
    if (form.submitting) return;
    let res: APIResponse;
    try {
      if (!id) {
        res = await onboardCaregiverAPI(values);
      } else {
        res = await updateCaregiverAPI(values, id);
      }
      const isSuccess = res.statusCode === 200;

      notifications.show({
        message: res.message,
        color: isSuccess ? 'green' : 'red',
        position: 'top-right'
      });

      if (isSuccess) {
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
    if (isEditing && data && data.data && !isLoading) {
      const result = data.data;
      form.setValues({
        ...result, 
        userStatusId: String(result.userStatusId),
        cityId: String(result.cityId),
        stateId: String(result.stateId),
        emergencyContact: {
          ...result.emergencyContact,
          sameAsAddressAbove: result.addressId === result.emergencyContact.addressId,
          cityId: String(result.emergencyContact.cityId),
          stateId: String(result.emergencyContact.stateId),
        },
      });
    }
  }, [isEditing, data])

  return (
    <>
      <form onSubmit={form.onSubmit((values) => handleSubmit(values))}>
        <PageTitle 
          replaceTitle={!isEditing ? "Onboard Caregiver" : `Update Caregiver`} 
          actions={
            <Group gap={'xs'}>
              <Button type="submit" loading={form.submitting}>{t('Submit')}</Button>
            </Group>
          } 
        />
        <LoadingOverlay visible={form.submitting} />
        <CaregiverForm form={form} isEditing={isEditing} />
      </form>
    </>
  )
}

export default CaregiverFormPage;