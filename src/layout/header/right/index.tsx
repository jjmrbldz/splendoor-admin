import { Group } from "@mantine/core";
import { LangButton, LogoutButton, ThemeToggle } from "../../../components";

export default function HeaderRight() {
  
  return (
    <div className="" style={{
      marginLeft: 'auto'
    }}>
      <Group h="100%" gap={'xs'}>
        <ThemeToggle />
        <LangButton />
        <LogoutButton />
      </Group>
    </div>
  )
}