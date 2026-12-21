import { conference } from "@/data/conference";
import Head from "next/head";

interface PageHeadProps {
  title?: string;
  description?: string;
}

export function PageHead({ title, description = conference.description }: PageHeadProps) {
  const fullTitle = title ? `${title} · ${conference.name}` : conference.name;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
    </Head>
  );
}
