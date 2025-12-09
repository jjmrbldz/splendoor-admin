import { carePlanStatusOptions } from "@/lib/constants";
import { Select, SelectProps } from "@mantine/core"

interface Props extends SelectProps {}

const SelectCarePlanStatus = ({...selectProps}: Props) => {
  return (
    <>
      <Select
        data={carePlanStatusOptions}
        {...selectProps}
      />
    </>
  )
}

export default SelectCarePlanStatus;