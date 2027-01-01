import { allPaths, locate } from "@/data/site";
import { Page } from "@/components/site/Page";
import { metadataFor, person } from "@/components/site/Shell";

type Props = { params: Promise<{ path?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => allPaths().map((path) => ({ path }));

export async function generateMetadata({ params }: Props) {
  const { lang, page } = locate((await params).path);
  return metadataFor(lang, page);
}

export default async function Route({ params }: Props) {
  const { lang, page } = locate((await params).path);
  return (
    <>
      {page === "home" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person(lang)) }} />}
      <Page lang={lang} page={page} />
    </>
  );
}
