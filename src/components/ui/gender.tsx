import { Mars, Venus } from "lucide-react"


const Gender = ({gender}:{gender: string}) => {

  return gender === "Female" ? (
    <Venus color="var(--mantine-color-pink-5)" />
  ) : (
    <Mars color="var(--mantine-color-blue-5)" />
  )
}

export default Gender;