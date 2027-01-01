import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  { ignores: [".next/", "out/", "next-env.d.ts", "screenshots/"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  // plain links on purpose: each page is a static file, and the browser animates between them
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
];

export default config;
