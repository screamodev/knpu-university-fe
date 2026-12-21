<script setup lang="ts">
import { splitArticleHtmlByImages } from '~/utils/splitArticleHtmlByImages'

const props = defineProps<{
  /** Raw stored body: HTML from the Directus WYSIWYG, or markdown from older records. */
  source: string
  kind: 'markdown' | 'html'
}>()

const { renderBody } = useArticleMarkdownHtml()

const segments = computed(() => {
  const html = renderBody(props.source, props.kind)
  if (!html) return []
  return splitArticleHtmlByImages(html)
})
</script>

<template>
  <div
    v-if="segments.length"
    class="news-article-md"
  >
    <template v-for="(segment, index) in segments" :key="index">
      <div
        v-if="segment.kind === 'html'"
        v-html="segment.html"
      />
      <div
        v-else
        class="my-6"
      >
        <NewsImageCarousel :images="segment.images" />
      </div>
    </template>
  </div>
</template>

<style>
/*
 * Typography for CMS bodies. Written by hand rather than with @tailwindcss/typography because
 * preflight strips list markers and headings, and because `v-html` output cannot be reached by
 * scoped CSS or utility classes.
 */
.news-article-md {
  color: theme('colors.navy');
  font-size: theme('fontSize.body[0]');
  line-height: 1.7;
}

.news-article-md p {
  margin: 0 0 1.15em;
}

.news-article-md > div > :first-child {
  margin-top: 0;
}

.news-article-md :is(h1, h2, h3, h4, h5, h6) {
  font-family: theme('fontFamily.playfair');
  color: theme('colors.navy');
  font-weight: 700;
  line-height: 1.25;
  margin: 1.8em 0 0.6em;
}

.news-article-md h1 { font-size: 1.875rem; }
.news-article-md h2 { font-size: 1.5rem; }
.news-article-md h3 { font-size: 1.25rem; }
.news-article-md :is(h4, h5, h6) { font-size: 1.0625rem; }

/* Preflight removes markers, so lists need them back explicitly. */
.news-article-md :is(ul, ol) {
  margin: 0 0 1.15em;
  padding-left: 1.5rem;
}

.news-article-md ul { list-style: disc; }
.news-article-md ol { list-style: decimal; }
.news-article-md :is(ul, ol) :is(ul, ol) { margin-bottom: 0.35em; }
.news-article-md li { margin-bottom: 0.35em; }
.news-article-md li::marker { color: theme('colors.gold'); }

.news-article-md blockquote {
  margin: 1.5em 0;
  padding: 0.25rem 0 0.25rem 1.15rem;
  border-left: 3px solid theme('colors.gold');
  color: theme('colors.text-muted');
  font-style: italic;
}

.news-article-md blockquote p:last-child { margin-bottom: 0; }

.news-article-md hr {
  margin: 2em 0;
  border: 0;
  border-top: 1px solid theme('colors.border');
}

.news-article-md :is(code, pre) {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9em;
}

.news-article-md code {
  background: theme('colors.off-white');
  border: 1px solid theme('colors.border');
  border-radius: 6px;
  padding: 0.1em 0.35em;
}

.news-article-md pre {
  margin: 1.5em 0;
  padding: 1rem;
  overflow-x: auto;
  background: theme('colors.off-white');
  border: 1px solid theme('colors.border');
  border-radius: theme('borderRadius.12');
}

.news-article-md pre code {
  background: none;
  border: 0;
  padding: 0;
}

/* Tables come from the WYSIWYG and are the most likely thing to overflow on mobile. */
.news-article-md table {
  display: block;
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
  margin: 1.5em 0;
  font-size: theme('fontSize.body-sm[0]');
}

.news-article-md :is(th, td) {
  border: 1px solid theme('colors.border');
  padding: 0.5rem 0.75rem;
  text-align: left;
  vertical-align: top;
}

.news-article-md th {
  background: theme('colors.off-white');
  font-weight: 600;
}

.news-article-md caption {
  caption-side: bottom;
  padding-top: 0.5rem;
  color: theme('colors.text-muted');
  font-size: theme('fontSize.body-sm[0]');
}

/*
 * Migrated bodies carry raw <img> with no dimensions, so a 2000px logo used to fill the whole
 * column. Cap the height and let the width follow — `contain` keeps logos and scans undistorted.
 */
.news-article-md img {
  max-width: 100%;
  max-height: 22rem;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: theme('borderRadius.12');
}

/*
 * Photo galleries migrated from the old site: a fixed-width `<table>` of portraits collapsed into
 * one tall column here, so `gridify_photo_tables.py` rewrites those tables into this grid. The
 * first card stays first, which keeps завідувач at the top of a department's staff.
 */
/*
 * Migrated prose is justified, as it was on the old site — the client flagged the ragged right
 * edge. Headings, captions and list markers keep their own alignment.
 */
.news-article-md p,
.news-article-md li {
  text-align: justify;
  hyphens: auto;
}

.news-article-md p[style*='text-align: center'],
.news-article-md p[style*='text-align:center'],
.news-article-md p[style*='text-align: right'],
.news-article-md p[style*='text-align:right'] {
  text-align: revert;
}

.news-article-md .photo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1.25rem;
  margin: 1.5rem 0;
}

.news-article-md .photo-grid figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.news-article-md .photo-grid img {
  width: 100%;
  max-height: none;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: top;
}

/*
 * Історична галерея: ті самі колонки, але знімок показується цілком. Портрети кадруються 4:5 і
 * від цього виграють, а групове фото 1970-х із такого кадру виходить обрізаним по головах.
 */
.news-article-md .photo-grid.gallery {
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}

.news-article-md .photo-grid.gallery img {
  aspect-ratio: 4 / 3;
  object-fit: contain;
  object-position: center;
  background: theme('colors.off-white');
}

/* Кілька відео поруч (волонтерство, правка 16.09): картка з підписом, а не стрічка на всю ширину. */
.news-article-md .photo-grid.videos {
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

.news-article-md .photo-grid.videos iframe {
  margin: 0;
}

.news-article-md .photo-grid figcaption {
  font-size: 0.8125rem;
  line-height: 1.35;
  text-align: center;
}

/*
 * A diagram carries detail that a 22rem cap destroys — the quality-assurance cycle chart is one.
 * `class="diagram"` in the migrated body opts out of the cap and fills 90% of the column; the
 * link around it opens the file at full size.
 */
/* Крупні кадри каруселі (`carousel-fit`): на всю комірку, без обмеження висоти в 22rem. */
.news-article-md img.carousel-fit {
  width: 100%;
  max-height: none;
}

.news-article-md img.diagram {
  width: 90%;
  max-height: none;
  cursor: zoom-in;
}

/*
 * A migrated banner sits inside a link and carries no width/height, so before it loads the box is
 * 0×0 — and a lazy image that is never laid out is never fetched. A floor on the size breaks that
 * loop; the real dimensions take over as soon as the file arrives.
 */
.news-article-md a > img:only-child {
  min-width: 8rem;
  min-height: 1.5rem;
}

/*
 * A table that holds embeds has to be a real table with fixed columns. As a scrolling block it
 * shrink-wraps its cells, and an iframe has no width of its own — slides and videos fell to
 * 300×169 unless a wide picture happened to sit in the same table.
 */
@media (min-width: 641px) {
  .news-article-md table:has(iframe) {
    display: table;
    table-layout: fixed;
  }
}

/* Videos and slides inside a migrated table stack instead of shrinking to 300px on a phone. */
@media (max-width: 640px) {
  .news-article-md td:has(iframe) {
    display: block;
    width: 100%;
  }
}

/* A picture on its own line gets breathing room; one floated beside text must not. */
.news-article-md p > img:only-child,
.news-article-md figure img {
  display: block;
  margin: 0 auto;
}

/*
 * The structure-page migration leaves the unit's logo inline at the head of the first paragraph.
 * Give it its own line above the text instead of letting a single line of text sit beside it.
 */
.news-article-md p > img:first-child:not(:only-child):not([style*='float']) {
  display: block;
  margin: 0 auto 1rem;
}

.news-article-md figure {
  margin: 1.5em 0;
}

/* Video embeds (editor "media" button); the sanitizer limits these to YouTube/Vimeo. */
.news-article-md iframe {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  height: auto;
  margin: 1.5em 0;
  border: 0;
  border-radius: theme('borderRadius.12');
}

/*
 * Опублікований Google Doc («Файл → Опублікувати в інтернеті») — звичайна сторінка, не відео:
 * висоту задає розмітка (`style="height:…"`, як на старому сайті), 16:9 тут не підходить.
 */
.news-article-md iframe[src*='docs.google.com/document/'] {
  aspect-ratio: auto;
  height: 500px;
  border: 1px solid theme('colors.border');
  background: #fff;
  border-radius: 0;
}

/* Інтерактивна сторінка з `public/embeds/` (3D/2D-модель): висота за вікном, не 16:9. */
.news-article-md iframe[src^='/embeds/'] {
  aspect-ratio: auto;
  height: 780px;
  max-height: 90vh;
  min-height: 480px;
  border: 1px solid theme('colors.border');
  background: theme('colors.off-white');
  border-radius: 0;
}

/* A document from our own file library — PDFs read as portrait, not widescreen. */
.news-article-md iframe[src*='/assets/'] {
  aspect-ratio: 3 / 4;
  max-height: 80vh;
  border: 1px solid theme('colors.border');
  background: theme('colors.off-white');
}

.news-article-md figcaption {
  margin-top: 0.5rem;
  color: theme('colors.text-muted');
  font-size: theme('fontSize.body-sm[0]');
  text-align: center;
}

/*
 * Alignment arrives two ways: `data-align` from the old editor pipeline, and inline
 * `style="text-align:…"` / float styles from the Directus WYSIWYG (which the sanitizer keeps).
 */
.news-article-md [data-align='left'] { text-align: left; }
.news-article-md [data-align='center'] { text-align: center; }
.news-article-md [data-align='right'] { text-align: right; }
.news-article-md [data-align='justify'] { text-align: justify; }

.news-article-md img[style*='float: left'],
.news-article-md img[style*='float:left'] {
  margin: 0.35em 1.25rem 1rem 0;
}

.news-article-md img[style*='float: right'],
.news-article-md img[style*='float:right'] {
  margin: 0.35em 0 1rem 1.25rem;
}

/* Text wrapping around a floated image is the point; structural blocks still start clean. */
.news-article-md :is(h1, h2, h3, h4, h5, h6, table, figure, blockquote, pre, hr, iframe) {
  clear: both;
}

/* Floats must not escape the article body either. */
.news-article-md > div::after {
  content: '';
  display: table;
  clear: both;
}

.news-article-md a {
  color: theme('colors.navy');
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: theme('colors.gold');
  text-decoration-thickness: 1.5px;
  text-underline-offset: 3px;
  transition: color 280ms cubic-bezier(0.4, 0, 0.2, 1);
}

.news-article-md a:hover {
  color: theme('colors.gold');
}

/*
 * Two shapes produced by the legacy clean-up (`migration/pass2/tidy_legacy_html.py`):
 * a green banner-button of the old site turned into a real link, and a Joomla `{spoiler}`
 * accordion of downloads turned into a plain list of files.
 */
.news-article-md a.legacy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.25rem 0;
  padding: 0.6rem 1.1rem;
  background: theme('colors.navy');
  color: #fff;
  border-radius: theme('borderRadius.12');
  font-weight: 600;
  text-decoration: none;
  transition: background 280ms cubic-bezier(0.4, 0, 0.2, 1);
}

.news-article-md a.legacy-btn::after {
  content: '→';
  font-weight: 400;
}

.news-article-md a.legacy-btn:hover {
  background: theme('colors.gold');
  color: theme('colors.navy');
}

.news-article-md ul.legacy-files {
  list-style: none;
  margin: 1.25em 0;
  padding: 0;
  border: 1px solid theme('colors.border');
  border-radius: theme('borderRadius.12');
  overflow: hidden;
}

.news-article-md ul.legacy-files > li {
  margin: 0;
  padding: 0.7rem 1rem 0.7rem 2.25rem;
  position: relative;
  border-top: 1px solid theme('colors.border');
  background: theme('colors.off-white');
}

.news-article-md ul.legacy-files > li:first-child {
  border-top: 0;
}

.news-article-md ul.legacy-files > li::before {
  content: '↓';
  position: absolute;
  left: 0.9rem;
  color: theme('colors.gold');
  font-weight: 700;
}

/*
 * Drop-downs written in the editor. `SharedAccordion` is the same markup with Tailwind classes,
 * but utility classes cannot reach `v-html` output, so the look is repeated here by hand.
 */
.news-article-md details {
  border: 1px solid theme('colors.border');
  border-radius: theme('borderRadius.12');
  background: #fff;
  overflow: hidden;
  margin: 1em 0;
}

.news-article-md details[open] {
  border-color: theme('colors.gold');
}

.news-article-md summary {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  cursor: pointer;
  list-style: none;
  font-family: theme('fontFamily.playfair');
  font-size: 1.125rem;
  font-weight: 600;
  color: theme('colors.navy');
  transition: background-color 280ms;
}

.news-article-md summary:hover {
  background: theme('colors.off-white');
}

/* The gold chevron of `SharedAccordion`, drawn without an inline SVG. */
.news-article-md summary::before {
  content: '';
  flex: none;
  width: 0.5rem;
  height: 0.5rem;
  border-right: 2px solid theme('colors.gold');
  border-bottom: 2px solid theme('colors.gold');
  transform: rotate(-45deg);
  transition: transform 280ms;
}

.news-article-md details[open] > summary::before {
  transform: rotate(45deg);
}

/* Safari still paints the default disclosure triangle without this. */
.news-article-md summary::-webkit-details-marker {
  display: none;
}

.news-article-md details > :not(summary) {
  margin-left: 1.25rem;
  margin-right: 1.25rem;
}

.news-article-md details > summary + * {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid theme('colors.border');
}

.news-article-md details > :not(summary):last-child {
  margin-bottom: 1.25rem;
}

@media (prefers-reduced-motion: reduce) {
  .news-article-md summary,
  .news-article-md summary::before {
    transition: none;
  }
}

@media (max-width: 640px) {
  .news-article-md img[style*='float'] {
    float: none !important;
    margin: 1em auto;
  }

  .news-article-md a.legacy-btn {
    display: flex;
    justify-content: space-between;
  }
}
</style>
