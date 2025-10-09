import { cities } from "@/lib/constants";
import { Select, SelectProps } from "@mantine/core"

interface Props extends SelectProps{
  returnValue?: keyof (typeof cities)[number];
  stateId?: string;
}

const SelectCity = ({returnValue = "id", stateId = "1", ...selectProps}: Props) => {
  return (
    <>
      <Select
        data={cities.filter(item => item.stateId == Number(stateId)).map(item => ({label: item.name, value: String(item[returnValue])}))}
        {...selectProps}
      />
    </>
  )
}

export default SelectCity;