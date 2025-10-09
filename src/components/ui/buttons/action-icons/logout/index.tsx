import { ActionIcon } from "@mantine/core";
import { LogOut } from "lucide-react";
import { useUserStore } from "../../../../../store/user";

export default function LogoutButton() {
  const logout = useUserStore((state) => state.logout)

  return (
    <ActionIcon
      size={32}
      variant="light"
      onClick={logout}
    >
      <LogOut size={16} />
    </ActionIcon>
  )
}