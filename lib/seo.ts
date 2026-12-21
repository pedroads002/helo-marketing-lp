import type { Metadata } from "next";

/** Endereço público do site; base das URLs absolutas das imagens de compartilhamento. */
export const SITE_URL = "https://helo-ai-lp.vercel.app";
export const SITE_NAME = "Helô";

/** Marcações de compartilhamento (Open Graph e X/Twitter). As imagens vêm dos arquivos `opengraph-image` e `twitter-image` de cada rota. */
export function shareMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
