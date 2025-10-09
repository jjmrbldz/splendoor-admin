import { Flex, FlexProps, Image, useMantineColorScheme } from "@mantine/core"
import logoLight from "@/assets/images/logo-light.png"
import logoDark from "@/assets/images/logo-dark.png"

interface Props extends FlexProps {
  size?: "sm" | "base" , 
}

const LogoPlaceHolder = ({
  // size = "base", 
  // ta = "center",
  // m,
  size,
  ...props
} : Props) => {
    const { colorScheme } = useMantineColorScheme();

  // return <Text c={"dimmed"} fz={size == "sm" ? 22 : 40} fw={700} lts={'0.625rem'} ta={ta} my={size === "sm" ? "" : '1rem'} mr={'-1rem'}>LOGO</Text>

  return (
    <Flex {...props}>
      <Image
        src={colorScheme === "light" ? logoLight : logoDark}
        maw={size === "sm" ? 140 : 200}
      />
    </Flex>
  )
}

export default LogoPlaceHolder;