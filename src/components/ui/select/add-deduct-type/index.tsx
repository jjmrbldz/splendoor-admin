import useTranslate from "@/hooks/useTranslation";
import { addDeductOptions } from "@/lib/constants";
import { Select, SelectProps } from "@mantine/core"

interface Props extends SelectProps{}

const SelectAddDeductType = ({...selectProps}: Props) => {
  const t = useTranslate();

  return (
    <Select
      label={t("Agent")}
      data={addDeductOptions(t)}
      {...selectProps}
    />
  )
}

export default SelectAddDeductType;