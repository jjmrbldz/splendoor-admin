import { Badge, BadgeProps } from "@mantine/core";
import useTranslate from "../../../../hooks/useTranslation";

export default function PaymentStatusBadge({ status }: { status: number }) {
  const t = useTranslate();

  const statusMap: Record<string, BadgeProps> = {
    1: { color: "yellow", children: t("Pending") },
    2: { color: "orange", children: t("Processing") },
    3: { color: "green", children: t("Paid") },
    4: { color: "red", children: t("Failed") },
    5: { color: "red", children: t("Cancelled") },
    6: { color: "red", children: t("Refunded") },
  };

  return <Badge variant="light" w={80} size="lg" fz={10} {...(statusMap[status] || { color: "gray", children: t("Unknown") })} />;
}
