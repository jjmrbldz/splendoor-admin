import useTranslate from "@/hooks/useTranslation";
import { useAppData } from "@/store/appdata";
import { UserData } from "@/types";
import { Select, SelectProps } from "@mantine/core"

interface Props extends SelectProps{
  returnValue?: keyof UserData;
}

const SelectUsers = ({returnValue = "id", ...selectProps}: Props) => {
  const t = useTranslate();
  const { allLoaded, appData } = useAppData();

  return (
    <Select
      label={t("Users")}
      data={appData.users.data.map(item => ({label: `${item.tu_username} (${item.tu_nickname})`, value: String(item[returnValue])}))}
      disabled={!allLoaded}
      searchable
      {...selectProps}
    />
  )
}

export default SelectUsers;