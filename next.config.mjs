/** @type {import("next").NextConfig} */
const config = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  devIndicators: false,
  experimental: { cpus: 3 },
};
export default config;
