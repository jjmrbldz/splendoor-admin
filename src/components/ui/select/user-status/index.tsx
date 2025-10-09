import { userStatusOptions } from "@/lib/constants";
import { Select, SelectProps } from "@mantine/core"

interface Props extends SelectProps {}

const SelectUserStatus = ({...selectProps}: Props) => {
  return (
    <>
      <Select
        data={userStatusOptions}
        {...selectProps}
      />
    </>
  )
}

export default SelectUserStatus;