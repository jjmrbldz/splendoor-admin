import useTranslate from "@/hooks/useTranslation";
import { useAppData } from "@/store/appdata";
import { User } from "@/types";
import { Select, SelectProps } from "@mantine/core"

interface Props extends SelectProps{
  returnValue?: keyof User;
}

const SelectUsers = ({returnValue = "id", ...selectProps}: Props) => {
  const t = useTranslate();
  const { allLoaded, appData } = useAppData();

  return (
    <Select
      label={t("Caregiver")}
      placeholder="Select caregiver"
      data={appData.caregivers.data.map(item => ({label: `${item.firstName} ${item.lastName} ($${item.rate}/hr)`, value: String(item[returnValue])}))}
      disabled={!allLoaded}
      searchable
      {...selectProps}
    />
  )
}

export default SelectUsers;