import { forwardRef } from "react";
import { NavLink, NavLinkProps } from "@mantine/core";
import { Link } from "react-router-dom";

interface Props extends NavLinkProps {
  to: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
} 

const CustomNavLink = forwardRef<HTMLAnchorElement, Props>(({ to, onClick, ...props }, ref) => {
  return <NavLink className="custom-nav-link" component={Link} to={to} ref={ref} onClick={onClick} py={"sm"} {...props} />;
});

CustomNavLink.displayName = "CustomNavLink";

export default CustomNavLink;