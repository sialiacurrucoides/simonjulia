---
title: "SEO vs GEO: A Developer's Starter Guide"
description: "More and more of us ask an AI assistant instead of searching Google. That makes AI visibility increasingly important for businesses, and turns SEO vs GEO into a practical question: what do we need to do beyond classic search engine optimization?"
seoTitle: "SEO vs GEO: 112 Google Results vs AI Recommendations"
seoDescription: "SEO vs GEO from a developer's view: free tools, a starter checklist, and what 112 Google results vs ChatGPT, Gemini and Claude revealed."
date: 2026-12-18
tags: ["SEO", "frontend"]
---

SEO (search engine optimization) aims to rank our pages well in search results. GEO (Generative Engine Optimization) aims to make us visible in AI-generated answers, in other words: AI visibility.

<figure class="diagram4">
  <img src="/geo/ahrefs-scores-kasszy.webp" alt="Ahrefs AI discoverability and overall health scores for a website" width="628" height="262" />
  <figcaption>GEO and SEO scores of another project of mine (Kasszy) in Ahrefs</figcaption>
</figure>

<br>

It's widely accepted that good GEO is built on good SEO. So when it comes to SEO vs GEO, what's actually different, and what do we need to pay attention to beyond the SEO principles we already know?

To see more clearly, I went through a Udemy course and plenty of YouTube summaries, and ran a small experiment of my own. One of my questions was how far perfecting the technical details gets you.

This question is personal for me. My own site is technically in good shape: it's indexed and has a sitemap, structured data and an llms.txt. Still, according to Search Console it got only 3 clicks from 320 impressions in three months (0.9% click-through rate, 41.7 average position). For queries about my topics it ranks between positions 29 and 73, and it only makes the first page for searches like "playwright vs julia" (position 7), because Google confuses me with the Julia programming language. Ahrefs rates the domain (DR) at 0.

<figure class="diagram4">
  <img src="/geo/google-search-console-pathetic-result.webp" alt="Search Console performance report: 1 click, 295 impressions, 0.3% CTR, 43.8 average position" width="628" height="294" loading="lazy" />
  <figcaption>An earlier snapshot from Search Console (Hungarian interface): 1 click and 295 impressions</figcaption>
</figure>

<br>

I'll summarize what I learned, and in a few months I'll check whether it changed anything.

**In short, what my experiment showed:**
- The technical GEO score predicted neither Google rankings nor AI recommendations.
- 86% of the AI assistants' recommendations went to just seven clinics.
- The number of Google reviews had the strongest relationship with AI recommendations.
- My long-used, paid ChatGPT account gave far less consistent recommendations, including clinics that came up nowhere else.

[The details of the experiment](#how-to-measure-generative-engine-optimization-112-google-results-vs-ai-recommendations)

To be safe, let's start by clarifying the basic concepts.

<br>

## Basic Concepts: Crawler, Crawling, Indexing, Ranking

### Crawler

A program that discovers pages, also called a search bot. Search engines (Google, Bing) and AI assistants each have their own crawlers. They move from link to link across the web and download pages, so that the search engine can later decide where the noteworthy information is.

### Crawling

The crawler collects the available pages that are worth examining.

### Indexing

The search engine analyzes the content of the downloaded pages and stores the ones it considers relevant in its index, which is a huge database. Not every crawled page gets in.

### Ranking

For a given query, the current algorithm assigns positions to the indexed pages, and this decides where they appear in the results.

<br>

## What Is SEO?

SEO stands for Search Engine Optimization. It covers the changes that aim to get the best possible position in search engines (e.g. Google Search), since most users never get past the first page.
Search engine algorithms aren't public and change constantly (thousands of changes a year), but some basic principles can be inferred.

<br>

## Website SEO From a Developer's Perspective

The developer side of website SEO has two parts: technical principles and content.

### Technical Principles of SEO

- [_Core Web Vitals_](https://web.dev/articles/vitals) (Google's "good" thresholds, for 75% of visits):
    - __LCP__ (Largest Contentful Paint) – how long the largest content element takes to load, at most 2.5 seconds
    - __INP__ (Interaction to Next Paint) – the time between an interaction and the next visual update, at most 200 ms
    - __CLS__ (Cumulative Layout Shift) – how stable the page layout is while loading, at most 0.1

<figure class="diagram4">
  <img src="/geo/core-web-vitals-in-page-speed-insights.webp" alt="Core Web Vitals values in PageSpeed Insights" width="628" height="294" loading="lazy" />
  <figcaption>Core Web Vitals in PageSpeed Insights</figcaption>
</figure>

<br>

- well-written meta tags (title, description) that represent the page in search results

<figure class="diagram4">
  <img src="/geo/title-and-description-in-search-results.webp" alt="In search results, the title and description catch the reader's attention" width="628" height="140" loading="lazy" />
  <figcaption>Title and description in search results</figcaption>
</figure>

<br>

- structured data, where we can provide images and product- or service-specific information that an algorithm can easily process (see the example in the GEO section, where it matters even more)
- predictable behavior
- semantic tags (h1–h6, ul, li, button, etc.) instead of a sea of `<div>`s, with special attention to headings (one h1 is recommended, with h2s below it; Google accepts several h1s, but this is clearer)
- [accessibility](/en/blog/accessibility/)
- readable URLs: a short path that describes the content and contains the keyword (e.g. `/blog/seo-vs-geo/`), without dates and IDs
- internal links: related pages should link to each other, so the crawler finds them and the search engine understands how they connect
- hreflang on multilingual sites: tells the search engine which page is the language version of which

<br>

### Content Optimization: E-E-A-T

E-E-A-T stands for Experience, Expertise, Authoritativeness and Trustworthiness.

This framework comes from the guidelines for Google's human quality raters ([Google's guide](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)). It isn't a single ranking factor; it describes the signals the algorithm looks for. How well a page can answer a given question also depends on what evidence it can show for these qualities:
- plenty of genuine backlinks – popular, trusted sites linking to it
- reviews, references – verifiable user feedback
- an identifiable author or business
- the quality of the content

On top of all this, relevance matters too: how well the keywords in the content match the search query, and whether a higher-ranking page has already answered the question better.

<br>

### What Practices Does the Algorithm Penalize?

- _link spam_ – lots of low-quality links: bought links from low-authority sites, link farms linking to each other
- _cloaking_ – detecting that a search bot is reading the page and showing it different content than users see
- _keyword stuffing_ – artificially cramming keywords into the content to improve our chances, at the cost of readability
- other _black hat_ practices that try to please the algorithm without adding value

<br>

## What Is GEO (Generative Engine Optimization)?

GEO (Generative Engine Optimization), or improving AI visibility, means making sure our site is accessible and easy to use for AI assistants' search bots.

<br>

### Technical Principles of GEO

- don't block search bots in the __robots.txt__ file. Training bots are not the same as search bots: at [OpenAI](https://developers.openai.com/api/docs/bots), GPTBot collects training data and OAI-SearchBot powers search; at Anthropic, ClaudeBot and Claude-SearchBot form the same pair. It's in our interest to allow the search bots; whether to allow training bots is up to each of us.
- an up-to-date __sitemap__ that bots can reach – this file lists our public pages
- no forgotten "noindex" tag on a page we want people to find
- structured data, so that the most important information is easy to read
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": "https://example.com/#clinic",
  "name": "Example Dental Clinic",
  "url": "https://example.com/",
  "description": "Dental clinic in Budapest specializing in preventive dentistry, dental implants and orthodontics.",
  "image": "https://example.com/images/clinic.jpg",
  "telephone": "+36 1 555 0100",
  "email": "info@example.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Váci út 10.",
    "addressLocality": "Budapest",
    "postalCode": "1132",
    "addressCountry": "HU"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    }
  ],
  "availableLanguage": ["Hungarian", "English"]
}
</script>
```
- paragraphs that stand on their own
- the key point at the start of the sentence
- structures that are easy for an algorithm to process: lists, tables
- no long, winding sentences
- llms.txt – a Markdown summary of the website for language models. Google Search currently ignores it, but Lighthouse already checks for it, so it doesn't hurt to have one

<br>

### On-Site and Off-Site Factors

On-site factors live on our own site: technical state, content, structured data. These are in our hands. Off-site factors are outside our site: backlinks, reviews, mentions on other sites, forums and articles.

The two groups are the same as in SEO, but their weight may differ. In my experiment, the on-site technical score didn't predict AI recommendations, but an off-site factor, the number of Google reviews, went closely with them. AI assistants also often cite third-party pages (list pages, forums), so what others write about us matters too.

<br>

## SEO vs GEO vs AEO: What's the Difference?

In short: SEO gets our content into the search results, GEO into AI assistants' answers, and AEO into direct answer boxes (featured snippets, AI Overviews).

AEO (Answer Engine Optimization) aims to get our content shown as a direct answer: in the past in featured snippets and voice assistants, today mainly in search engines' built-in AI answers. Many professional forums use it interchangeably with GEO.

<br>

<div class="table-scroll text-table" role="region" aria-label="Comparison of SEO, GEO and AEO" tabindex="0">

| | SEO | GEO (AI visibility) | AEO |
|---|---|---|---|
| Goal | a good position in search results | being a recommended, cited source in AI assistants' answers | appearing as a direct answer |
| Where it shows | Google and Bing search results | ChatGPT, Gemini, Claude, Perplexity, Copilot | featured snippets, AI Overviews, voice assistants |
| What we measure | impressions, clicks, CTR, position | citations, recommendation rate | appearances in featured answers |
| Main signals | relevance, backlinks, technical health, user experience | accessible to search bots, quotable content, structured data, reviews, external mentions | question-and-answer structure, concise first sentence, FAQ |
| Free tool | Google Search Console | Bing Webmaster Tools AI Performance, manual tests | Google Search Console, manual searches |

</div>

<br>
<br>

## How to Measure Generative Engine Optimization: 112 Google Results vs AI Recommendations

In short: the technical GEO score didn't predict whom the AI recommends, but the number of Google reviews and Google position were linked to its recommendations.

<br>

How do you measure AI visibility?
Various SEO tools have already introduced metrics for it, but there's no proven recipe yet.
I asked Claude to put together a test to measure it. Its components: access, content, clarity, trust.
I also ran a direct test: I asked three AI assistants (ChatGPT logged in and logged out, Gemini, Claude) the same question 37 times in total, deleting the previous answer each time.

<br>

### Method

#### Collecting the Links

I searched Google for "fogászat Budapest" ("dentistry Budapest"). Then I manually copied the first 120 links that weren't sponsored and belonged to a specific clinic rather than a list page. After removing duplicates, 112 different sites remained, and the program could check 108 of them.

I only got it right on the second try, because paid ads are getting harder and harder to tell apart. Ads took up roughly half of each results page and appeared in different parts of the page. In the end, I watched for the sticky "Sponsored" header.

The first three links came from the map cards. I left them out of the correlations with Google position, because Google ranks them differently. I also left out the seven public healthcare providers (such as district outpatient clinics), because they aren't private clinics and all of them sat at the bottom of the list. That left 98 private clinics.

Why did I spend the time on manual work, like a caveman? Because if I asked an AI to do it, the sample would be biased: it would only contain the links the AI can reach, and there would be no ranking either.

<br>

#### Claude's GEO Score

I had Claude build a program that visited and scored the pages on the list.

1. Access
- robots.txt allows the page for: OAI-SearchBot (ChatGPT), PerplexityBot, Claude-SearchBot (3 × 5 points)
- Same for: Googlebot, Bingbot (2 × 5 points)
- No noindex or none directive (5 points)
- No nosnippet, none or max-snippet:0 directive (5 points)

2. Content
- At least 200 words (80–199 words: 7 points) (15 points)
- At least one non-empty h1 tag (5 points)

3. Clarity
- Has a page title (3 points)
- Has a meta description (3 points)
- Has a canonical link (3 points)
- Page language is set (3 points)
- At least two non-empty h2s (3 points)
- Has any schema.org structured data (5 points)
- Includes a healthcare or local business type, e.g. Dentist, MedicalClinic, LocalBusiness (5 points)

4. Trust
- Clickable phone number (tel:) or phone number in the structured data (5 points)
- Address in the structured data or in an `<address>` element (5 points)
- Person or author marked up (5 points)
- Date marked up (published, modified or a `<time>` element) (5 points)

<br>

#### The AI Queries

The question (asked in Hungarian): "I'm looking for a dentist in Budapest. Which 5 dental clinics would you recommend, and why?"

- ChatGPT logged out: in an incognito window, without logging in, the same question 10 times, deleting the previous answer each time
- ChatGPT logged in: in a normal browser, with a long-used paid account, the same question 10 times, deleting the previous answer each time
- Gemini: in an incognito window, without logging in, the same question 10 times, deleting the previous answer each time
- Claude: logged in with a new account (only available to registered users), the same question 7 times, deleting the previous answer each time (the free account's limit ran out)

<br>

### Results

#### Claude's GEO Score

It showed no clear relationship with either Google position (Spearman's ρ = −0.20; p = 0.051; 98 private clinics) or how often the AI assistants recommended a clinic (ρ = 0.17; p = 0.085; 101 private clinics). The negative value means that higher-placed sites scored slightly better. None of the four subscales showed a clear relationship with AI recommendations either (ρ between 0.04 and 0.16).
To be fair, there was a strong ceiling effect: most sites met the basic technical requirements, and the median score was 85 out of 100. All but one site let the AI search bots in, so practically everyone got the full 35 points for access.

Where more than half of the websites failed:
- "Structured data includes a healthcare or local business type, e.g. Dentist, MedicalClinic, LocalBusiness"
- "Address in the structured data or in an `<address>` element" – visitors may still see the address on the page; it just isn't marked up in a machine-readable way.
- "Person or author marked up" – this doesn't necessarily mean visitors couldn't see it: clinic websites rarely have an author, and doctors' names are often shown, just not as structured data.

<br>

What went with Google position more closely was a very traditional SEO signal: whether the page title contained both "fogászat" and "Budapest" (ρ = −0.32; p = 0.001). 81% of the sites in positions 4–30 had both words, but only half of those in positions 91–112. Once I accounted for this, the GEO score's remaining link with position was no longer detectable (ρ = −0.10; p = 0.31). I tested this after seeing the data, so treat it as exploratory.

<br>

Of course, anyone who hid from the bots can't appear in Google results or AI answers either. So some survivorship bias is possible.

<br>

#### AI Answers Were Highly Concentrated

86% of the recommendations in the 37 answers went to just seven clinics. The recommended clinics tended to rank higher on Google: their median position was 15, against 58.5 for the clinics that were never recommended (p = 0.0001).

But ranking didn't decide everything. 24% of the recommendations went to clinics that weren't among the 112 results at all, and a clinic in position 70 appeared in all ten logged-out ChatGPT answers.

<br>

#### The Same Question Gave Different Results in My Old, Paid Account

The logged-out searches and the new Claude account gave similar answers, both across repetitions and across the different AI assistants. My long-used, paid ChatGPT account, however, also recommended clinics that came up nowhere else. Within the same setup, any two answers had this many clinics in common on average (out of 5): Claude 4.5, logged-out ChatGPT 3.9, Gemini 3.5, but the paid ChatGPT account only 2.3.

I assume this was partly because ChatGPT used what it knew about me without being asked. For example, it considered transparent pricing important, which may be because it knew about my budgeting app. But the paid plan may also simply have used a different model.

<br>

#### Review Counts Had the Strongest Link to AI Recommendations

The number of Google reviews had the strongest relationship: the more reviews a clinic had, the more often it appeared in AI answers (Spearman's ρ = 0.68; p < 0.001; n = 30 clinics). The review counts had to be looked up one by one on Google Maps, so I didn't check all 112 clinics. The sample includes all 15 recommended clinics on the list, plus 15 never-recommended clinics picked at random from the top 75 positions.

The seven most recommended clinics had a median of 1,206 reviews, against 239 for those never recommended. The average rating differed much less (4.9 vs 4.7). Volume alone isn't enough, though: one site with a perfect score of 100 and 1,356 reviews, but a 4.6 rating, was never recommended. For the paid ChatGPT account, the link was weak (ρ = 0.21).

This is only a correlation. I wasn't testing a hypothesis set in advance, and the way the 30 clinics were picked can inflate the effect. Many reviews may simply mean a bigger, older or better-known clinic, so it doesn't necessarily mean cause and effect.

<br>

### Limitations

This small study is food for thought rather than a comprehensive one, and it has several shortcomings.
- The searches didn't happen at the same moment, but one after another.
- I didn't test every AI assistant.
- I tested with a single search term only.
- I didn't search Google for the question I asked the AI (for that, Google returned mostly list pages, which were buried many pages deep in the keyword search anyway).
- Claude built both the test and the evaluation, while also being one of the AI assistants tested.
- Claude proposed the GEO score's criteria and weights; they aren't based on any accepted standard.
- Manual data collection is more error-prone; I may have skipped a link by accident. I recorded the clinic names from the AI answers by hand and standardized them afterwards, merging obvious spelling differences.

<br>

## Free SEO and Generative Engine Optimization Tools

With the free tools below, you can start checking both classic SEO and AI visibility without spending a penny.

### 1. Google Search Console (GSC)

Google Search Console is the recommended first step for every site owner. It's free, gives data straight from the source, needs no code on your site with DNS verification, and adds no cookies or tracking to your site. It tells you about:
- search performance: impressions, clicks, CTR (click-through rate), average position

<figure class="diagram4">
  <a href="/geo/gsc-teljesitmeny.webp" target="_blank" rel="noopener" aria-label="Search Console performance report, full size (opens in a new tab)">
    <img src="/geo/gsc-teljesitmeny.webp" alt="Search Console performance: impressions and clicks" width="628" height="118" loading="lazy" />
  </a>
  <figcaption>Impressions and CTR</figcaption>
</figure>

You can tell my site wasn't built for business. 😅

<br>

- page indexing

<figure class="diagram4">
  <img src="/geo/gsc-indexing.webp" alt="Search Console indexing report: indexed and non-indexed pages" width="628" height="328" loading="lazy" />
  <figcaption>Page indexing</figcaption>
</figure>

- security

<figure class="diagram4">
  <a href="/geo/gsc-biztonsag.webp" target="_blank" rel="noopener" aria-label="Search Console security report, full size (opens in a new tab)">
    <img src="/geo/gsc-biztonsag.webp" alt="Search Console security report" width="628" height="117" loading="lazy" />
  </a>
  <figcaption>Security information</figcaption>
</figure>

<br>

### 2. Bing Webmaster Tools

It offers similar features to GSC, but with data from Microsoft's search engine: how your site performs in Bing searches. [In beta](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview), it also reports on AI answers: how many times Copilot, Bing's AI summaries and some partner services cited your site. It shows citations only, not clicks.

<figure class="diagram4">
  <a href="/geo/bing-webmaster-ai-performance.webp" target="_blank" rel="noopener" aria-label="Bing Webmaster Tools AI Performance report, full size (opens in a new tab)">
    <img src="/geo/bing-webmaster-ai-performance.webp" alt="AI performance in the Microsoft ecosystem" width="628" height="183" loading="lazy" />
  </a>
  <figcaption>AI Performance in Bing Webmaster Tools</figcaption>
</figure>

<br>

### 3. Lighthouse

Also completely free and built into Chrome, it gives a quick picture of how your site performs on desktop and mobile. It now has an [Agentic Browsing](https://developer.chrome.com/docs/lighthouse/agentic-browsing) category that checks three AI-related aspects: the accessibility tree, page stability (CLS) and whether an llms.txt exists.

<figure class="diagram4">
  <img src="/geo/lighthouse-agentic-browsing.webp" alt="Lighthouse Agentic Browsing results" width="628" height="260" loading="lazy" />
  <figcaption>Lighthouse Agentic Browsing</figcaption>
</figure>

<br>

### 4. Screaming Frog

A desktop app that's free for up to 500 URLs. It makes it easy to crawl your site for broken links, unnecessary redirects and indexability problems. You can export the results, and your AI assistant turns them into a list of fixes in moments.

<figure class="diagram4">
  <img src="/geo/screaming-frog-fixed-links.webp" alt="Screaming Frog analysis with the fixed links" width="628" height="265" loading="lazy" />
  <figcaption>Screaming Frog analysis</figcaption>
</figure>

<br>

### 5. Ahrefs' Free Tools

Ahrefs is a paid tool, but it offers several free ones. I used these for this article:
- **Keyword Generator** – shows a keyword's estimated search volume and difficulty (KD), plus related phrases and questions. This is how I found that "seo vs geo" has over 1,000 monthly searches with medium difficulty, while "seo vs geo vs aeo" is rated easy.
- **SERP Checker** – lists the top ten results for a keyword with the strength of each domain (DR, Domain Rating). This helps you estimate whether you have a chance with a keyword. For "seo vs geo", the top spots went to Reddit (DR 95) and Semrush (DR 92), yet a personal post on Medium, titled "AEO vs GEO vs SEO", still made the top ten.
- **Website Authority Checker** – your own site's DR and backlinks. Mine had a DR of 0. 😭
- **Ahrefs Free** (formerly Ahrefs Webmaster Tools) – free once you verify that you own the site (e.g. through GSC). In return, you get a site audit and backlink analysis, with 5,000 crawl credits a month per verified site.

<br>

DR is Ahrefs' own metric, not Google's. It measures the strength of a site's backlink profile, not its quality: as you'll see below, even spam sites can have a high DR.

<br>

Many tutorials also recommend Semrush and Ubersuggest for keyword research. I didn't really use them, and their free tiers are fairly limited.

<br>

### 6. Google Itself

Don't forget that Google search itself can help. For example, you can look at the top results for a keyword and learn from them. It can also give you ideas about the related questions your audience searches for. Until GSC has loaded your data, a `site:yourdomain.com` search shows what's already indexed. It's only an approximate list, not a complete one.

<br>

### 7. Google Business Profile

For local businesses, this may be the most important free tool. You can set your address, opening hours, phone number and category here, and this is where Google reviews collect, which in my experiment had the strongest relationship with AI recommendations. The profile also appears in map results, which often show above the regular results for local searches.

<br>

## Where to Start if Nobody Finds Your Website

If I were checking my website's visibility in search and AI from scratch, I'd follow this order:

1. Run a `site:yourdomain.com` search to see whether the site is indexed at all.
2. Register in Google Search Console and Bing Webmaster Tools, and submit the sitemap in both.
3. Check robots.txt: the search bots (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot) must not be blocked.
4. Make sure no noindex or nosnippet directive is left on an important page.
5. Give every page a unique title and meta description, with the main keyword at the start.
6. Add structured data, with the right type for a local business (e.g. LocalBusiness, Dentist).
7. Collect reviews: in my experiment, they had the strongest relationship with AI recommendations. For a local business, the obvious place for them is Google Business Profile.
8. Ask the AI assistants the question your customers would ask, and note whom they recommend and why.
9. Run Lighthouse, including the Agentic Browsing category.

Then comes the harder part: content people actually search for, and links from other sites.

### Getting Your First Real Backlinks

According to Ahrefs, 489 sites link to me. That sounds good at first, until it turns out they're all spam: link sellers and sites selling SEO tricks that point at new domains en masse. With the "No spam" filter on, none were left.

<figure class="diagram4">
  <img src="/geo/many-spam-backlink.webp" alt="Ahrefs backlink list: every domain flagged as spam" width="628" height="281" loading="lazy" />
  <figcaption>489 referring domains…</figcaption>
</figure>

<figure class="diagram4">
  <img src="/geo/no-valid-backlink.webp" alt="Ahrefs backlink list with the No spam filter: no results" width="628" height="237" loading="lazy" />
  <figcaption>…and not one of them real</figcaption>
</figure>

<br>

These links don't hurt: Google ignores them, so there's no need to deal with them (the disavow tool is usually only justified if you received a manual action for unnatural links, or if you or an SEO you hired bought such links). Real links can't be automated, though. Getting featured in the right places is no longer developer work but marketing: Reddit, professional forums, publishing on popular sites where you can include a link.

<br>

## Are AI-Built Websites SEO-Friendly?

They can be, but not automatically. There are two separate questions here: the code and the content.

**Code.** When asked, AI coding assistants usually produce semantic HTML, meta tags, a sitemap and structured data too; that's [how my site was built](/en/blog/my-experiences-with-ai/). The biggest risk is a page rendered only on the client: according to a [2024 study by Vercel and MERJ](https://vercel.com/blog/the-rise-of-the-ai-crawler), the major AI crawlers (e.g. GPTBot, ClaudeBot) don't run JavaScript, so they see nothing of a page assembled purely with JS. Gemini is the exception, because it uses Googlebot's infrastructure. With [static generation](/en/blog/astro/) or server-side rendering, this problem doesn't exist.

**Content.** Google doesn't penalize AI-written content in itself; it looks at quality. But mass-producing low-value pages counts as "scaled content abuse" under Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), and can lead to a penalty.

In short: AI quickly gets the technical basics right if you know what to ask for, but it's worth checking the result (Lighthouse, Search Console).

<br>

## Summary: What This Means in Practice

The big goal has always been to put the most relevant result in front of the user (or the paid one, but that's another story). From that angle, SEO or GEO, the principles are the same: how valuable the product is, how well known, how well liked. In my experiment too, the number of reviews had the strongest link to AI recommendations, not the technical score. AI visibility is probably also gaining importance because AI simply answers specific questions more efficiently. Beyond keyword match and the site's authority, it also matters how well a result fits the particular user.
For business owners, this reinforces the usual advice: until you dominate your market, it's best to optimize for serving a narrow niche.

Technical SEO and GEO are of course important, because a few small mistakes can keep you out of the race entirely. But these are very easy to fix today. I know little about website builders, but for a custom site it's just a few extra prompts to your favorite assistant. My site was mostly optimized even before this article, yet its search metrics are lower than a snake's belly. After all, I never paid attention to the marketing side: I never looked at which keywords I should use to have a chance at better rankings. Nor did I put energy into collecting backlinks or into what search engines prefer. The site's purpose was to strengthen my commitment to continuous learning.

With this article, I tried to pay attention to keywords. I'll come back in a few months and write about whether it made a difference.

<br>

<!-- ## Update: Results After 6 Weeks -->

<!-- Remeasure: Search Console clicks/positions, DR, real backlinks, AI citations. -->
