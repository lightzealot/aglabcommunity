import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Las acciones del servidor aceptan 1 MB por defecto; las subidas (imágenes y
    // archivos de lecciones, máx. 25 MB) necesitan más margen.
    serverActions: { bodySizeLimit: "26mb" },
  },
  images: {
    // Solo se optimizan las portadas y el logo del propio sitio.
    localPatterns: [{ pathname: "/recursos/covers/**" }, { pathname: "/cursos/covers/**" }, { pathname: "/logo.png" }],
    minimumCacheTTL: 86_400,
  },
  // Un día sin volver a pedir las imágenes fijas; pasado ese tiempo se revisan en segundo plano.
  // Enlace corto del canal: es el que va en el aviso y en los correos.
  async redirects() {
    return [{ source: "/youtube", destination: "https://youtube.com/@andresgomezia", permanent: false }];
  },
  async headers() {
    const headers = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return ["/recursos/covers/:path*", "/cursos/covers/:path*", "/mascota/assets/:path*"].map((source) => ({ source, headers }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
