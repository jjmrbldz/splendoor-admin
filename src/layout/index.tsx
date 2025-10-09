import { AppShell, Card, useMantineColorScheme } from '@mantine/core';
// import { useDisclosure } from '@mantine/hooks';
import { Outlet } from 'react-router-dom';
import SideMenu from './sidebar/menu';
// import HeaderRight from './header/right';
// import NavToggle from '@/components/sidenav/nav-toggle';
// import HeaderLeft from './header/left';

export function LayoutShell() {
  // const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  // const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);
  const { colorScheme } = useMantineColorScheme();

  return (
    <AppShell
      // header={{ height: 90 }}
      navbar={{
        width: 300,
        breakpoint: 'sm',
        collapsed: { 
          // mobile: !mobileOpened, 
          // desktop: !desktopOpened 
        },
      }}
      padding="lg"
      layout='alt'
      withBorder={false}
    >
      {/* <AppShell.Header zIndex={102}>
        <Box className='custom-header'>
          <Group className='custom-header-content'>
            <Burger opened={mobileOpened} onClick={toggleMobile} hiddenFrom="sm" size="sm" />
            <Burger opened={desktopOpened} onClick={toggleDesktop} visibleFrom="sm" size="sm" />
            <NavToggle open={desktopOpened} toggle={toggleDesktop} />
            <HeaderLeft open={desktopOpened} />
            <HeaderRight />
          </Group>
        </Box>
      </AppShell.Header> */}
      <AppShell.Navbar className='custom-sidebar' bg={colorScheme === "light" ? "gray.0" : "dark.8"} >
        <SideMenu className="custom-sidebar-content" />
      </AppShell.Navbar>
      <AppShell.Main style={{display: "flex", flexDirection: "column"}}>
        <Card radius={"md"} shadow='lg' flex={1}>
          <Outlet />
        </Card>
      </AppShell.Main>
    </AppShell>
  );
}