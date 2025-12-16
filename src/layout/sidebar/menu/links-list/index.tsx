import {
  Calendar,
  HandCoins,
  Heart,
  Receipt,
  UserPen,
  UserStar
} from "lucide-react";
import { ReactNode } from "react";

interface LinkProps {
  to: string;
  label: string;
  icon?: ReactNode;
  subLinks?: LinkProps[];
}

export const links: LinkProps[] = [
  // { 
  //   to: "/", 
  //   label: "Dashboard", 
  //   icon: <LayoutDashboard size={20} /> 
  // },
  { 
    to: "/caregivers", 
    label: "Caregivers", 
    icon: <UserPen size={20} /> 
  },
  { 
    to: "/clients", 
    label: "Clients", 
    icon: <Heart size={20} /> 
  },
  { 
    to: "/care-plan", 
    label: "Requested Care", 
    icon: <Calendar size={20} /> 
  },
  { 
    to: "/reviews", 
    label: "Reviews", 
    icon: <UserStar size={20} />
  },
  // { 
  //   to: "/services", 
  //   label: "Services", 
  //   icon: <Bath size={20} /> 
  // },
  { 
    to: "/invoice", 
    label: "Invoicing", 
    icon: <Receipt size={20} /> 
  },
  { 
    to: "/payments", 
    label: "Payments", 
    icon: <HandCoins size={20} /> 
  },
];
