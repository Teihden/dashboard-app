import { fileURLToPath, URL } from "node:url";
import babel from "@rolldown/plugin-babel";
import { browserslistToTargets } from "lightningcss";
import browserslist from "browserslist";
import browserslistToEsbuild from "browserslist-to-esbuild";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { analyzer as ViteBundleAnalyzer } from "vite-bundle-analyzer";
import { compression as ViteCompression } from "vite-plugin-compression2";
import ViteChecker from "vite-plugin-checker";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import { VitePWA } from "vite-plugin-pwa";
import ViteSvgr from "vite-plugin-svgr";

/**
 * Resolves a project-relative path from the repository root.
 *
 * @param path - The project-relative path.
 * @returns The resolved absolute path.
 */
const resolvePath = (path: string): string => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig(({ mode }) => {
  const browsers = browserslist();
  const browserTargets = browserslistToEsbuild(browsers);
  const isDev = mode === "development";
  const isProd = mode === "production";
  const enablePrecompression = process.env.BUILD_PRECOMPRESS === "true";
  const enableAnalyzer = process.env.ANALYZE === "true";
  const precompressionPlugins = enablePrecompression
    ? [
        ViteCompression({
          algorithms: [ "br", "gzip" ],
          deleteOriginalAssets: false,
          skipIfLargerOrEqual: true,
          threshold: 10_240,
        }),
      ]
    : [];
  const analyzerPlugins = enableAnalyzer
    ? [
        ViteBundleAnalyzer({
          analyzerMode: "static",
          defaultSizes: "gzip",
          fileName: resolvePath(".cache/bundle-analysis.html"),
          openAnalyzer: false,
          exclude: /\.(avif|gif|html|ico|jpe?g|png|svg|webmanifest|webp)$/i,
        }),
      ]
    : [];

  return {
    root: resolvePath("src/app"),
    envDir: resolvePath("."),
    publicDir: resolvePath("public"),
    dev: { sourcemap: { css: isDev } },
    css: {
      transformer: "lightningcss",
      lightningcss: {
        analyzeDependencies: true,
        minify: isProd,
        sourceMap: isDev,
        targets: browserslistToTargets(browsers),
      },
    },
    build: {
      target: browserTargets,
      cssTarget: browserTargets,
      emptyOutDir: true,
      outDir: resolvePath("build"),
      sourcemap: false,
      cssMinify: "lightningcss",
      rolldownOptions: {
        output: {
          hashCharacters: "hex",
        },
      },
    },
    plugins: [
      react(),
      babel({
        plugins: [
          [ "babel-plugin-react-compiler", { target: "19" } ],
          [
            "babel-plugin-styled-components",
            {
              displayName: isDev,
              fileName: isDev,
              meaninglessFileNames: [ "index", "styles" ],
              minify: isProd,
              pure: isProd,
              ssr: false,
              transpileTemplateLiterals: isProd,
            },
          ],
        ],
      }),
      VitePWA({
        devOptions: {
          enabled: false,
        },
        includeAssets: [ "favicon.ico", "favicons/favicon.svg", "favicons/apple-touch-icon.png", "fonts/*.woff2" ],
        manifest: {
          background_color: "#fff",
          description: "Dashboard application",
          display: "standalone",
          icons: [
            {
              purpose: "any",
              sizes: "192x192",
              src: "/favicons/pwa-192x192.png",
              type: "image/png",
            },
            {
              purpose: "any",
              sizes: "512x512",
              src: "/favicons/pwa-512x512.png",
              type: "image/png",
            },
            {
              purpose: "maskable",
              sizes: "192x192",
              src: "/favicons/pwa-maskable-192x192.png",
              type: "image/png",
            },
            {
              purpose: "maskable",
              sizes: "512x512",
              src: "/favicons/pwa-maskable-512x512.png",
              type: "image/png",
            },
          ],
          name: "Dashboard App",
          scope: "/",
          short_name: "Dashboard",
          start_url: "/",
          theme_color: "#fff",
        },
        registerType: "autoUpdate",
        workbox: {
          cleanupOutdatedCaches: true,
        },
      }),
      ViteSvgr({
        include: "**/*.svg?react",
        svgrOptions: {
          icon: true,
          plugins: [ "@svgr/plugin-svgo", "@svgr/plugin-jsx" ],
          svgo: true,
          titleProp: true,
        },
      }),
      ViteImageOptimizer({
        ansiColors: true,
        avif: { quality: 75 },
        cache: true,
        cacheLocation: "node_modules/.vite/image-optimizer",
        exclude: /\.svg\?react$/i,
        includePublic: true,
        jpg: {
          mozjpeg: true,
          progressive: true,
          quality: 75,
        },
        jpeg: {
          mozjpeg: true,
          progressive: true,
          quality: 75,
        },
        logStats: true,
        png: {
          compressionLevel: 9,
          palette: true,
          quality: 85,
        },
        webp: { quality: 75 },
      }),
      ViteChecker({ typescript: true }),
      ...precompressionPlugins,
      ...analyzerPlugins,
    ],
    resolve: {
      alias: {
        "@public": resolvePath("public"),
        "@app": resolvePath("src/app"),
        "@entities": resolvePath("src/entities"),
        "@features": resolvePath("src/features"),
        "@pages": resolvePath("src/pages"),
        "@shared": resolvePath("src/shared"),
        "@widgets": resolvePath("src/widgets"),
      },
    },
    server: { host: true, port: 5173, strictPort: true },
    preview: { host: true, port: 4173, strictPort: true },
  };
});
