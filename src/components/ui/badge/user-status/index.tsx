import { Badge, BadgeProps } from "@mantine/core";
import useTranslate from "../../../../hooks/useTranslation";
import { UserStatusId } from "../../../../types/users/user-status";

export default function UserStatusBadge({ status }: { status: UserStatusId }) {
  const t = useTranslate();

  const statusMap: Record<UserStatusId, BadgeProps> = {
    1: { color: "yellow", children: t("Pending") },
    2: { color: "green", children: t("Verified") },
    3: { color: "orange", children: t("Inactive") },
    4: { color: "gray", children: t("Pending") },
    5: { color: "red", children: t("Blocked") },
  };

  return <Badge variant="light" w={80} size="lg" fz={10} {...(statusMap[status] || { color: "gray", children: t("Unknown") })} />;
}
