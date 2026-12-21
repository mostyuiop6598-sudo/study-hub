const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default {
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  ...(process.env.STATIC_EXPORT === "1"
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : {}),
};
