import { Card, Center, Flex, Group, Text } from "@mantine/core";
import useTranslate from "../../hooks/useTranslation";
import { LangButton, LoginForm, LogoPlaceHolder, ThemeToggle } from "../../components";

export default function LoginPage() {
  const t = useTranslate();

  return (
    <Center h={'100vh'}>
      <Card w={350} m={'auto'} shadow="md">
        {/* <Image src={} w={'100%'} maw={80} mx={'auto'} mb={'1rem'} /> */}
        <LogoPlaceHolder mb={"md"} />
        <Flex justify={'space-between'} align={'center'} mb={'2rem'}>
          <Text size="xl" fw={500} >{t("Login")}</Text>
          <Group gap={6}>
            <ThemeToggle />
            <LangButton />
          </Group>
        </Flex>
        <LoginForm />
      </Card>
    </Center>
  )
  }