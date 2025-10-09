import { MantineProvider } from "@mantine/core"
import { ReactNode } from "react"
import { createTheme, MantineColorsTuple } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import '@mantine/core/styles.css';
import 'mantine-datatable/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/tiptap/styles.css';
import '@mantine/dropzone/styles.css';
import '@/index.css'

// const myColor: MantineColorsTuple = [
//   "#f1f1ff",
//   "#e0dff2",
//   "#bfbdde",
//   "#9b98ca",
//   "#7d79b9",
//   "#6a66af",
//   "#605cac",
//   "#504c97",
//   "#464388",
//   "#3b3979"
// ];
const myColor: MantineColorsTuple = [
  "#edf2ff", // 0 - bright icy blue
  "#dbe4ff", // 1 - light sky blue
  "#bac8ff", // 2 - fresh azure
  "#91a7ff", // 3 - strong sky blue
  "#748ffc", // 4 - vibrant royal blue
  "#5c7cfa", // 5 - vivid primary blue
  "#4c6ef5", // 6 - deeper strong navy
  "#4263eb", // 7 - rich dark blue
  "#3b5bdb", // 8 - intense midnight blue
  "#364fc7", // 9 - darkest navy
];
const theme = createTheme({
  // scale: 1,
  colors: {
    myColor,
  },
  primaryColor: "myColor",
});


export default function ThemeProvider({children}: {children: ReactNode}) {
  return (
    <MantineProvider theme={theme} defaultColorScheme="light">
      {children}
      <Notifications />
    </MantineProvider>
  )
}