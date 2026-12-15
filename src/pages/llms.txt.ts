import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { getLang } from '../i18n';

type Post = CollectionEntry<'blog'>;

const byNewest = (a: Post, b: Post) => b.data.date.getTime() - a.data.date.getTime();

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const posts = await getCollection('blog');

  const postLinks = (lang: string) =>
    posts
      .filter((post) => post.id.startsWith(`${lang}/`))
      .sort(byNewest)
      .map((post) => {
        const slug = post.id.split('/')[1];
        const description = post.data.description.replace(/\s+/g, ' ').trim();
        const link = `- [${post.data.title}](${url(`/${lang}/blog/${slug}`)})`;
        return description ? `${link}: ${description}` : link;
      })
      .join('\n');

  const body = `\
# ${getLang('en').author.name}

> ${getLang('en').metaDescription} Articles on web development, databases, security and AI, plus portfolio projects. Every page is available in English (/en/) and Hungarian (/hu/).

## Pages

- [Home (English)](${url('/en/')}): blog index, about me and projects
- [Home (Hungarian)](${url('/hu/')}): the same in Hungarian
- [PostgreSQL quiz](${url('/en/sql-quiz')}): interactive quiz at beginner, intermediate and expert levels
- [Kasszy](https://app.kasszy.com/): personal budgeting and household app built by the author

## Blog (English)

${postLinks('en')}

## Optional

${postLinks('hu')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
