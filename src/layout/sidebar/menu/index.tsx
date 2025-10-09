
import { useLocation } from "react-router-dom";
import useTranslate from "../../../hooks/useTranslation";
import { useState } from "react";
import { links } from "./links-list";
import { CustomNavLink, LogoPlaceHolder, SideNavBottom } from "../../../components";
import { Box, Flex } from "@mantine/core";

export default function SideMenu({className = ""}) {
  const t = useTranslate()
  const {pathname} = useLocation();
  const [parentLinkActive, setParentLinkActive] = useState<string>(pathname);

  const handleParentLinkClick = (key: string) => {
    setParentLinkActive(parentLinkActive && parentLinkActive.includes(key) ? "" : key);
  };

  return (
    <Flex h={"100%"} direction={"column"}>
      <Box className={className}>
        <LogoPlaceHolder justify={"start"} mb={"lg"} size="sm" />
        {links.map((link) => (
          <CustomNavLink
            key={link.to}
            to={link.subLinks ? "javascript:void(0)" : link.to}
            label={t(link.label)}
            leftSection={link.icon}
            active={pathname === link.to}
            opened={parentLinkActive.includes(link.to)}
            onClick={() => link.subLinks ? handleParentLinkClick(link.to) : undefined}
            bdrs={'md'}
            fw={pathname === link.to ? "bold" : undefined}
          >
            {link.subLinks && link.subLinks.map((subLink) => (
              <CustomNavLink
                key={subLink.to}
                to={subLink.to}
                label={t(subLink.label)}
                leftSection={<Box children={subLink.icon} style={{maxHeight: 'min-content', lineHeight: 1}} />}
                active={pathname === subLink.to}
                bdrs={'md'}
                fw={pathname === link.to ? "bold" : undefined}
              />
            ))}
          </CustomNavLink>
        ))}
      </Box>
      <SideNavBottom />
    </Flex>
  )
}