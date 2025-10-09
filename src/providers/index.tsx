import { ModalsProvider } from "@mantine/modals";
import { ReactNode } from "react";
import ThemeProvider from "./theme";
import AppDataProvider from "./appdata";

export default function Providers({children}: {children: ReactNode}) {
  return (
    <AppDataProvider>
      <ThemeProvider>
        <ModalsProvider>
          {children}
        </ModalsProvider>
      </ThemeProvider>
    </AppDataProvider>
  )
}