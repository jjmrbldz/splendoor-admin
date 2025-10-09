import { Navigate } from "react-router-dom";
import { LayoutShell } from "../layout";
import { useUserStore } from "../store/user";
import { useEffect, useMemo } from "react";
import { refreshTokenAPI } from "@/api";

export default function ProtectedRoute() {
  const userInfo = useUserStore((state) => state.userInfo);
  const setUserInfo = useUserStore((state) => state.setUserInfo);
  const isAuthenticated = useMemo(() => !!userInfo?.token, [userInfo?.token]);
  
  useEffect(() => {
    if (userInfo) {
      const expiration = new Date(userInfo?.expires_at).getTime();

      const interval = setInterval(async () => {
        const now = Date.now();
        const diff = expiration - now;

        if (diff < 2000) {
          const res = await refreshTokenAPI({refresh_token: userInfo.refresh_token})
          const { statusCode, data }  = res.data;
          if (statusCode === 200) {
            setUserInfo(data)
          }
          clearInterval(interval);
          return;
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [userInfo])

  return isAuthenticated ?  (
      <LayoutShell />
  ) : <Navigate to={'/login'} replace />
}