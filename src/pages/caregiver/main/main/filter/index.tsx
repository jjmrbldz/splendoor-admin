import useTranslate from "@/hooks/useTranslation"
import { Grid, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form"
import { Search } from "lucide-react";
import QueryString, { stringify } from "qs";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

interface FormProps{
  tc_title_kor: string,
}

const Filter = ({urlSearch}: {urlSearch: QueryString.ParsedQs}) => {
  const t = useTranslate();
  const form = useForm<FormProps>({
    initialValues: {
      tc_title_kor: "",
    }
  });
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleSubmit = (values: FormProps) => {
    console.log(values)

    navigate({
      pathname,
      search: stringify({
        ...values,
        page: 1
      })
    })
  }

  useEffect(() => {
    const search = urlSearch as any;
    console.log("Search", search)
    form.setValues({
      ...urlSearch,

    })
  }, [urlSearch]);

  return (
    <form onSubmit={form.onSubmit((values) => handleSubmit(values))}>
      <Grid align="end">
        <Grid.Col span={3}>
          <TextInput
            // label={t("Title")}
            size="sm"
            placeholder={t("Search caregiver")}
            {...form.getInputProps("tc_title_kor")}
            rightSection={<Search color='var(--mantine-color-blue-5)' />}
          />
        </Grid.Col>
        {/* <ActionIcon type="submit" variant="light" size={'input-sm'}>
          <Search />
        </ActionIcon> */}
      </Grid>
    </form>
  )
}

export default Filter;