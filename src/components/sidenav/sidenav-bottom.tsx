import { Box, Button, Flex, useMantineColorScheme } from "@mantine/core"
import useTranslate from "@/hooks/useTranslation"
import { LogOut, Moon, Sun } from "lucide-react";
import { useUserStore } from "@/store/user";


const SideNavBottom = () => {
  const t = useTranslate();
  const logout = useUserStore((state) => state.logout)
  const {setColorScheme , colorScheme} = useMantineColorScheme();

  const isLight = colorScheme == "light";

  return (
    <Flex direction={"column"} mt={"auto"} p={"1rem"}>
      <Button
        className="custom-nav-link"
        variant="default"
        justify="start"
        leftSection={<Box children={isLight ? <Moon size={18} /> : <Sun size={18} />} style={{maxHeight: 'min-content', lineHeight: 1}} />}
        bdrs={'md'}
        fw={"normal"}
        color="inherit"
        bg={"transparent"}
        bd={0}
        display={"none"}
        onClick={() => setColorScheme(isLight ? "dark" : "light")} 
      >
        {t(isLight ? "Light" : "Dark")}
      </Button>

      <Button
        className="custom-nav-link"
        variant="default"
        justify="start"
        leftSection={<Box children={<LogOut size={18} />} style={{maxHeight: 'min-content', lineHeight: 1}} />}
        bdrs={'md'}
        fw={"normal"}
        color="inherit"
        bg={"transparent"}
        bd={0}
        onClick={logout}
      >
        {t("Logout")}
      </Button>
     
    </Flex>
  )
}

export default SideNavBottom