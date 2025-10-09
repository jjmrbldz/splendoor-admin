import { useAppData } from "@/store/appdata";
import { useUserStore } from "@/store/user";
import { useEffect } from "react";

export default function AppDataProvider({ children }: { children: React.ReactNode }) {
  const load = useAppData((s) => s.loadAppData);
  const userInfo = useUserStore(s => s.userInfo);

  useEffect(() => {
    if (!userInfo?.token) return;
    load();
  }, [load, userInfo]);

  return <>{children}</>;
}
