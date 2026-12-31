import type { ReactNode } from "react";
import { locate } from "@/data/site";
import { Shell } from "@/components/site/Shell";

export { viewport } from "@/components/site/Shell";

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ path?: string[] }> }) {
  const { lang } = locate((await params).path);
  return <Shell lang={lang}>{children}</Shell>;
}
