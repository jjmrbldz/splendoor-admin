import { navCSS } from "@/layout/sidebar/nav-css";
import { ActionIcon } from "@mantine/core";
import { ChevronLeft, ChevronRight } from "lucide-react";


interface Props {
  open: boolean;
  toggle: () => void
}

const NavToggle = ({open, toggle}: Props) => {
  return (
    <ActionIcon
      size={38}
      onClick={toggle} 
      variant="light"
      radius="xl"
      style={navCSS(open)}
    >
      {open ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
    </ActionIcon>
  )
}

export default NavToggle;