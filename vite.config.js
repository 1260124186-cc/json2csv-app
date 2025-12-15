import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 8080,
    open: false
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // 清理输出目录
    emptyOutDir: true,
    // 生成 source map 用于调试（生产环境可关闭）
    sourcemap: false,
    // 优化构建产物
    rollupOptions: {
      output: {
        // 清晰的资源文件命名
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
    // 压缩配置
    minify: 'esbuild',
    // 分块大小警告阈值
    chunkSizeWarningLimit: 1000
  }
});
