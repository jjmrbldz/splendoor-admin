import { Badge, BadgeProps } from "@mantine/core";
import useTranslate from "../../../../hooks/useTranslation";

export default function ActiveInactiveBadge({ status }: { status: number }) {
  const t = useTranslate();

  const statusMap: Record<string, BadgeProps> = {
    0: { color: "red", children: t("Inactive") },
    1: { color: "green", children: t("Active") },
    // 3: { color: "yellow", children: t("Pending") },
    // 4: { color: "red", children: t("Blocked") },
  };

  return <Badge variant="light" w={70} size="md" fz={10} {...(statusMap[status] || { color: "gray", children: t("Unknown") })} />;
}
