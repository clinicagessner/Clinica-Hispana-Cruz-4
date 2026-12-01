import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { BlogPost } from "@/types";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

function readBlogFile(slug: string, locale: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, locale, `${slug}.md`);

  if (!fs.existsSync(filePath)) return null;

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  return {
    slug: data.slug || slug,
    title: data.title || "",
    metaTitle: data.metaTitle,
    description: data.description || "",
    date: data.date || "",
    dateModified: data.dateModified,
    author: data.author || "Clínica Hispana Cruz 4",
    image: data.image,
    featured: data.featured || false,
    category: data.category,
    readTime: data.readTime,
    keywords: data.keywords || [],
    content: content.trim(),
  };
}

function getAllSlugs(): string[] {
  const esDir = path.join(BLOG_DIR, "es");
  if (!fs.existsSync(esDir)) return [];

  return fs
    .readdirSync(esDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(".md", ""));
}

export function getBlogPosts(locale: string = "es"): BlogPost[] {
  const slugs = getAllSlugs();

  return slugs
    .map((slug) => readBlogFile(slug, locale))
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPost(slug: string, locale: string = "es"): BlogPost | null {
  return readBlogFile(slug, locale);
}

// El post destacado es siempre el más reciente (getBlogPosts viene ordenado
// por fecha descendente), sin importar el flag `featured` del frontmatter.
export function getFeaturedPost(locale: string = "es"): BlogPost | null {
  const posts = getBlogPosts(locale);
  return posts[0] ?? null;
}

// Rotación circular por fecha: cada post enlaza a los siguientes, así todos
// reciben enlaces. Con slice(0, limit) solo los más recientes los recibían.
export function getRelatedPosts(slug: string, locale: string = "es", limit: number = 3): BlogPost[] {
  const posts = getBlogPosts(locale);
  const position = posts.findIndex((p) => p.slug === slug);
  if (position === -1) return posts.slice(0, limit);
  return Array.from(
    { length: Math.min(limit, posts.length - 1) },
    (_, i) => posts[(position + i + 1) % posts.length]
  );
}

/**
 * Posts que enlazan a /services/<slug> en el cuerpo. Alimenta el bloque
 * «Artículos sobre este servicio» (enlace servicio → post), para que ningún
 * post dependa solo del blog para que Google lo encuentre.
 */
export function getPostsForService(serviceSlug: string, locale: string = "es"): BlogPost[] {
  const link = new RegExp(`/services/${serviceSlug}(?![\\w-])`);
  return getBlogPosts(locale).filter((post) => link.test(post.content));
}
