import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import svgr from "vite-plugin-svgr";
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr()],
  server: {
    host: "0.0.0.0",
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          reactVendor: ['react', 'react-dom'],
          mantineVendor: [
            '@mantine/core',
            '@mantine/hooks',
            '@mantine/form',
            '@mantine/modals',
            '@mantine/dropzone',
            '@mantine/notifications',
            '@mantine/nprogress',
            '@mantine/charts',
            '@mantine/dates',
            'mantine-datatable',
          ],
          tiptapVendor: [
            '@mantine/tiptap',
            '@tiptap/react',
            '@tiptap/starter-kit',
            // '@tiptap/pm',
            '@tiptap/extension-color',
            '@tiptap/extension-font-family',
            '@tiptap/extension-font-size',
            '@tiptap/extension-highlight',
            '@tiptap/extension-link',
            '@tiptap/extension-subscript',
            '@tiptap/extension-superscript',
            '@tiptap/extension-text-align',
            '@tiptap/extension-text-style',
            '@tiptap/extension-underline',
          ],
          chartsVendor: ['recharts', 'moment', 'dayjs'],
          routerVendor: ['react-router-dom'],
          utilsVendor: ['zustand', 'clsx', 'qs', 'axios', 'zod', 'mantine-form-zod-resolver'],
          iconsVendor: ['lucide-react'],
        },
      },
    },
    // outDir: '',
    // emptyOutDir: true,
  },
})
