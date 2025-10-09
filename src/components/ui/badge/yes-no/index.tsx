import { Badge } from "@mantine/core";


const YesNoBadge = ({value}:{value:string}) => {
  return (
    <Badge variant="light" color={value === "yes" ? "green" : "red"} >{value.toUpperCase()}</Badge>
  )
}

export default YesNoBadge;