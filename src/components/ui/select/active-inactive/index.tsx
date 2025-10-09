import useTranslate from "@/hooks/useTranslation";
import { activeInactiveOptions } from "@/lib/constants";
import { Select, SelectProps } from "@mantine/core"

interface Props extends SelectProps{}

const SelectStatusAI = ({...selectProps}: Props) => {
  const t = useTranslate();

  return (
    <Select
      label={t("Status")}
      data={activeInactiveOptions(t)}
      {...selectProps}
    />
  )
}

export default SelectStatusAI;