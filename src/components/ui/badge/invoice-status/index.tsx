import { Badge, BadgeProps } from "@mantine/core";
import useTranslate from "../../../../hooks/useTranslation";

export default function InvoiceStatusBadge({ status }: { status: number }) {
  const t = useTranslate();

  const statusMap: Record<string, BadgeProps> = {
    1: { color: "yellow", children: t("Issued") },
    2: { color: "green", children: t("Paid") },
    3: { color: "red", children: t("Overdue") },
  };

  return <Badge variant="light" w={80} size="lg" fz={10} {...(statusMap[status] || { color: "gray", children: t("Unknown") })} />;
}
