import { states } from "@/lib/constants";
import { Select, SelectProps } from "@mantine/core"

interface Props extends SelectProps{
  returnValue?: keyof (typeof states)[number];
}

const SelectState = ({returnValue = "id", ...selectProps}: Props) => {
  return (
    <Select
      data={states.map(item => ({label: item.name, value: String(item[returnValue])}))}
      disabled
      {...selectProps}
    />
  )
}

export default SelectState;