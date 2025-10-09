import { useLocation } from "react-router-dom";
import { ReactNode, useMemo } from "react";
import { Box, Card, Flex, Title } from "@mantine/core";
import { getPageLabel } from "@/lib/utils";
import useTranslate from "@/hooks/useTranslation";

interface Props {
  actions?: ReactNode;
  replaceTitle?: string;
}

const PageTitle = ({actions, replaceTitle}: Props) => {
  const { pathname } = useLocation();
  const t = useTranslate()

  const linkLabel = useMemo(() => getPageLabel(pathname, replaceTitle), [pathname, replaceTitle]);

  return (
    <>
    {/* <Card p={"md"} mb={"lg"} withBorder> */}
    <Card.Section p={"lg"} withBorder>
      <Flex align={'center'} justify={'space-between'} h={30}>
        <Title order={4} className="" >{t(linkLabel)}</Title >
        {actions && (
          <Box>
            {actions}
          </Box>
        )}
      </Flex>
    </Card.Section>
    {/* </Card> */}
      {/* <Divider mb={'1rem'} mt={'0.75rem'} /> */}
    </>
  );
};

export default PageTitle;