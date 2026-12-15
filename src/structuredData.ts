import type { CollectionEntry } from "astro:content";
import { LINKEDIN_URL } from "./constants";
import { getLang } from "./i18n";

// schema.org descriptions of the site, its author and the posts, for search engines.

const getPerson = (lang: string, site: URL) => {
  const { author } = getLang(lang);

  return {
    "@type": "Person",
    "@id": new URL("/#person", site).href,
    name: author.name,
    alternateName: author.alternateName,
    givenName: "Júlia",
    familyName: "Simon",
    jobTitle: author.jobTitle,
    url: new URL(`/${lang}/`, site).href,
    sameAs: [LINKEDIN_URL],
  };
};

export const getHomeStructuredData = (lang: string, site: URL) => {
  const t = getLang(lang);
  const person = getPerson(lang, site);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": new URL("/#website", site).href,
        name: t.author.name,
        description: t.metaDescription,
        url: new URL(`/${lang}/`, site).href,
        inLanguage: lang,
        publisher: { "@id": person["@id"] },
      },
      person,
    ],
  };
};

export const getPostStructuredData = (post: CollectionEntry<"blog">, url: URL, site: URL) => {
  const [lang] = post.id.split("/");
  const { title, description, date, updated, tags } = post.data;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description || undefined,
    datePublished: date.toISOString().slice(0, 10),
    dateModified: (updated ?? date).toISOString().slice(0, 10),
    inLanguage: lang,
    keywords: tags,
    mainEntityOfPage: new URL(url.pathname, site).href,
    author: getPerson(lang, site),
  };
};
