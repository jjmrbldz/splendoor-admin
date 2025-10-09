import { ActionIcon, useMantineColorScheme } from "@mantine/core";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const {setColorScheme , colorScheme} = useMantineColorScheme();

  return (
    <ActionIcon
      size={32}
      onClick={() => setColorScheme(colorScheme == "light" ? "dark" : "light")} 
      variant="light"
    >
      {colorScheme == "light" ? <Moon size={16} /> : <Sun size={16} />}
    </ActionIcon>
  )
}