import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLdMedicalClinicRef } from "@/components/seo/json-ld";
import { seoDescription } from "@/lib/seo";
import { MedicalReview } from "@/components/seo/medical-review";
import { SITE_CONFIG, CONTACT_INFO } from "@/lib/constants";
import { getBlogPosts, getBlogPost, getRelatedPosts } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDots, Clock, ArrowLeft, Phone } from "@phosphor-icons/react/dist/ssr";
import { JsonLdBlogPosting } from "@/components/seo/json-ld-blog";
import { AvisoPausaI693 } from "@/components/ui/aviso-pausa";
import { I693_POST_SLUGS } from "@/lib/pausas";

import { metaUnica } from "@/lib/meta-unica";
type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const locales = ["es", "en"];
  const posts = getBlogPosts("es");
  return locales.flatMap((locale) =>
    posts.map((post) => ({
      locale,
      slug: post.slug,
    }))
  );
}

async function metadataBase({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const post = getBlogPost(slug, locale);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  const localePath = locale === "en" ? "/en" : "";

  const metaTitle = post.metaTitle ?? post.title;
  const description = seoDescription(post.description);

  return {
    title: metaTitle,
    description,
    alternates: {
      canonical: `${SITE_CONFIG.baseUrl}${localePath}/blog/${slug}`,
      languages: {
        es: `/blog/${slug}`,
        en: `/en/blog/${slug}`,
        "x-default": `/blog/${slug}`,
      },
    },
    openGraph: {
      title: metaTitle,
      description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      url: `${SITE_CONFIG.baseUrl}${localePath}/blog/${slug}`,
      images: post.image
        ? [
            {
              url: post.image,
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug, locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations("blog");

  const getLocalizedHref = (href: string) => {
    if (locale === "es") return href;
    return href.startsWith("/") ? `/${locale}${href}` : `/${locale}/${href}`;
  };

  const post = getBlogPost(slug, locale);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, locale, 2);
  const tReview = await getTranslations({ locale, namespace: "medicalReview" });

  return (
    <>
      <JsonLdMedicalClinicRef />
      <JsonLdBlogPosting post={post} locale={locale} />

      <article>
        {/* Hero Header with Background Image */}
        <header className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
          {/* Background Image */}
          {post.image && (
            <div className="absolute inset-0">
              <Image
                src={post.image}
                alt={`${post.title} - Artículo de salud Clínica Hispana Cruz 4 Houston TX`}
                fill
                className="object-cover"
                priority
                fetchPriority="high"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-blue-deep via-blue-dark/85 to-blue-dark/40" />
            </div>
          )}

          <div className="container mx-auto px-4 relative z-10">
            {/* Back Button */}
            <div className="mb-8">
              <Link href={getLocalizedHref("/blog")}>
                <Button variant="ghost" className="gap-2 text-white/90 hover:text-white hover:bg-white/10">
                  <ArrowLeft className="w-4 h-4" />
                  {t("backToBlog")}
                </Button>
              </Link>
            </div>

            <div className="max-w-3xl">
              {post.category && (
                <Badge className="mb-4 bg-blue-primary hover:bg-blue-dark text-white border-0">
                  {post.category}
                </Badge>
              )}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                {post.title}
              </h1>
              <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
                {post.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
                <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <CalendarDots className="w-4 h-4" weight="fill" />
                  {new Date(post.date).toLocaleDateString(locale, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                {post.readTime && (
                  <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <Clock className="w-4 h-4" weight="fill" />
                    {post.readTime} {t("minRead")}
                  </span>
                )}
                <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  {t("by")} <strong className="text-white">{post.author}</strong>
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Section */}
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl mx-auto">
            {I693_POST_SLUGS.includes(post.slug) && (
              <AvisoPausaI693 locale={locale} className="mb-8" />
            )}
            <div className="blog-content">
              <div dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }} />
            </div>

            {/* CTA Section */}
            <div className="mt-16 p-8 md:p-10 bg-linear-to-br from-blue-primary via-blue-dark to-blue-deep rounded-2xl text-white text-center shadow-xl">
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                {t("ctaTitle")}
              </h3>
              <p className="mb-8 text-white/90 max-w-md mx-auto">
                {t("ctaDescription")}
              </p>
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="inline-flex items-center gap-2 bg-white text-blue-primary font-bold px-8 py-4 rounded-full hover:bg-blue-light hover:scale-105 transition-all shadow-lg"
              >
                <Phone className="w-5 h-5" weight="fill" />
                {t("callNow")} {CONTACT_INFO.phoneFormatted}
              </a>
            </div>
          </div>

          {/* Revisión médica (§12 B2) */}
          <div className="max-w-4xl mx-auto mt-12">
            <MedicalReview
              published={post.date}
              reviewed={post.dateModified || post.date}
              locale={locale}
              labels={{
                heading: tReview("heading"),
                reviewedBy: tReview("reviewedBy"),
                published: tReview("published"),
                lastReviewed: tReview("lastReviewed"),
              }}
            />
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="max-w-4xl mx-auto mt-16">
              <h2 className="text-2xl font-heading font-bold text-slate-dark mb-8">
                {t("relatedPosts")}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {relatedPosts.map((relatedPost) => (
                    <Link
                      key={relatedPost.slug}
                      href={getLocalizedHref(`/blog/${relatedPost.slug}`)}
                      className="group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-light hover:border-blue-light"
                    >
                      {relatedPost.image && (
                        <div className="relative h-40 overflow-hidden">
                          <Image
                            src={relatedPost.image}
                            alt={`${relatedPost.title} - Blog Clínica Hispana Cruz 4 Houston`}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="p-5">
                        <h3 className="font-heading font-bold text-slate-dark group-hover:text-blue-primary transition-colors line-clamp-2 mb-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {new Date(relatedPost.date).toLocaleDateString(locale, {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}

// Converts markdown pipe tables into single-line HTML tables so the regex-based
// parser below (which has no table support) doesn't emit them as raw pipe text.
function tablesToHtml(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  let buf: string[] = [];

  const flush = () => {
    if (buf.length >= 2) {
      const rows = buf
        .filter((l) => !/^\|[\s:|-]+\|$/.test(l.trim()))
        .map((l) =>
          l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim())
        );
      const [head, ...body] = rows;
      const th = head.map((c) => `<th>${c}</th>`).join("");
      const trs = body
        .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
        .join("");
      out.push(
        `<div class="table-wrap"><table><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`
      );
    } else {
      out.push(...buf);
    }
    buf = [];
  };

  for (const line of lines) {
    if (line.trim().startsWith("|")) buf.push(line);
    else {
      flush();
      out.push(line);
    }
  }
  flush();
  return out.join("\n");
}

// Simple markdown parser (for basic formatting)
function parseMarkdown(markdown: string): string {
  // The page already renders the post title as the h1 (from frontmatter), so any
  // leading `# Title` in the markdown body would produce a duplicate h1.
  const stripped = tablesToHtml(markdown.replace(/^\s*#\s+.+\r?\n+/, ""));

  let html = stripped
    // Headers — `#` (single hash) is intentionally not handled: see strip above.
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    // Bold
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.*?)\*/gim, '<em>$1</em>')
    // Links
    .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
    // Unordered lists
    .replace(/^- (.*$)/gim, '<li>$1</li>')
    // Ordered lists
    .replace(/^\d+\. (.*$)/gim, '<li>$1</li>')
    // Paragraphs
    .replace(/\n\n/gim, '</p><p>')
    // Line breaks
    .replace(/\n/gim, '<br>');

  // Wrap content in paragraph tags
  html = `<p>${html}</p>`;

  // Fix list structure
  html = html
    .replace(/<p><li>/g, '<ul><li>')
    .replace(/<\/li><\/p>/g, '</li></ul>')
    .replace(/<\/li><br><li>/g, '</li><li>')
    // Lista pegada a una línea de texto (sin línea en blanco): abrir y cerrar
    // el <ul> aquí; si no, los <li> quedan sueltos (Lighthouse a11y `listitem`).
    .replace(/<br><li>/g, '</p><ul><li>')
    .replace(/<\/li><br>/g, '</li></ul><p>')
    .replace(/<br><ul>/g, '</p><ul>')
    .replace(/<\/ul><br>/g, '</ul><p>');

  // Un-wrap tables from the paragraph tags the blank-line replacement adds
  html = html
    .replace(/<p><div class="table-wrap">/g, '<div class="table-wrap">')
    .replace(/<\/table><\/div><\/p>/g, '</table></div>')
    .replace(/<br><div class="table-wrap">/g, '</p><div class="table-wrap">')
    .replace(/<\/table><\/div><br>/g, '</table></div><p>');

  return html;
}

export async function generateMetadata(props: Parameters<typeof metadataBase>[0]) {
  const { locale, slug } = await props.params;
  return metaUnica(await metadataBase(props), "blog", locale, slug);
}
