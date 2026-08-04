import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Позволяет открывать `npm run dev` с телефона по локальной сети
   * (например, http://192.168.1.118:3000). Без этого Next отдаёт 403
   * на свои js-файлы всем адресам, кроме localhost, и страница
   * остаётся пустой. На продакшен-сборку не влияет.
   */
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.16.*.*", "*.local"],
};

export default nextConfig;
