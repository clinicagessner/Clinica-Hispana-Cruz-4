import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Phone,
  MapPin,
  Stethoscope,
  FirstAid,
  Flask,
  Heartbeat,
  Drop,
  Heart,
  GenderFemale,
  Syringe,
  Clipboard,
  Virus,
  Lightning,
  TestTube,
  ShieldCheck,
  FileText,
  Wind,
  Truck,
  Scissors,
  Users,
  Bone,
  Monitor,
  Pulse,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SERVICES, SITE_CONFIG, CONTACT_INFO } from "@/lib/constants";
import { seoDescription } from "@/lib/seo";
import { serviceLastReviewed } from "@/lib/content-dates";
import { MedicalReview } from "@/components/seo/medical-review";
import { getLocalizedService } from "@/lib/utils";
import { getServiceFAQs } from "@/lib/service-faqs";
import { JsonLdBreadcrumb, JsonLdMedicalProcedure, JsonLdFAQ, JsonLdMedicalWebPage, JsonLdMedicalClinicRef } from "@/components/seo/json-ld";
import { AvisoPausaI693 } from "@/components/ui/aviso-pausa";
import { I693_SERVICE_SLUGS } from "@/lib/pausas";
import { getPostsForService } from "@/lib/blog";

import { metaUnica } from "@/lib/meta-unica";
const iconMap: Record<string, React.ElementType> = {
  Stethoscope,
  FirstAid,
  Flask,
  Heartbeat,
  Drop,
  Heart,
  GenderFemale,
  Syringe,
  Clipboard,
  Virus,
  Lightning,
  TestTube,
  Activity: Pulse,
  ShieldCheck,
  Shield: ShieldCheck,
  FileText,
  Wind,
  Truck,
  Scissors,
  Users,
  Bone,
  Monitor,
};

interface Props {
  params: Promise<{ slug: string; locale: string }>;
}

export async function generateStaticParams() {
  const locales = ["es", "en"];
  return locales.flatMap((locale) =>
    SERVICES.map((service) => ({
      locale,
      slug: service.slug,
    }))
  );
}

async function metadataBase({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const rawService = SERVICES.find((s) => s.slug === slug);

  if (!rawService) {
    return {
      title: "Servicio no encontrado",
    };
  }

  const service = getLocalizedService(rawService, locale);
  const localePath = locale === "en" ? "/en" : "";

  return {
    title: service.title,
    description: seoDescription(service.description),
    keywords: service.keywords,
    alternates: {
      canonical: `${SITE_CONFIG.baseUrl}${localePath}/services/${slug}`,
      languages: {
        es: `/services/${slug}`,
        en: `/en/services/${slug}`,
        "x-default": `/services/${slug}`,
      },
    },
    openGraph: {
      title: `${service.title} | ${SITE_CONFIG.name}`,
      description: seoDescription(service.description),
      url: `${SITE_CONFIG.baseUrl}${localePath}/services/${slug}`,
      images: [
        {
          url: `${SITE_CONFIG.baseUrl}${service.image}`,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug, locale } = await params;

  // Enable static rendering for this page
  setRequestLocale(locale);

  const t = await getTranslations("services");
  const servicePosts = getPostsForService(slug, locale);
  const rawService = SERVICES.find((s) => s.slug === slug);

  if (!rawService) {
    notFound();
  }

  const service = getLocalizedService(rawService, locale);
  const IconComponent = iconMap[service.icon] || Stethoscope;

  // Relacionados por rotación circular dentro de la categoría: cada servicio
  // enlaza a los tres siguientes, así todos reciben enlaces. Con slice(0, 3)
  // la cola de cada categoría se quedaba sin ninguno.
  const sameCategory = SERVICES.filter((s) => s.category === rawService.category)
    .sort((a, b) => a.order - b.order);
  const position = sameCategory.findIndex((s) => s.id === rawService.id);
  const relatedServices = Array.from(
    { length: Math.min(3, sameCategory.length - 1) },
    (_, i) => sameCategory[(position + i + 1) % sameCategory.length]
  ).map((s) => getLocalizedService(s, locale));

  const lastReviewed = serviceLastReviewed(rawService.slug);
  const tReview = await getTranslations({ locale, namespace: "medicalReview" });

  const localePath = locale === "en" ? "/en" : "";
  const breadcrumbs = [
    { name: locale === "en" ? "Home" : "Inicio", url: `${SITE_CONFIG.baseUrl}${localePath}` },
    { name: locale === "en" ? "Services" : "Servicios", url: `${SITE_CONFIG.baseUrl}${localePath}/services` },
    { name: service.title, url: `${SITE_CONFIG.baseUrl}${localePath}/services/${service.slug}` },
  ];

  return (
    <>
      <JsonLdMedicalClinicRef />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative pt-28 pb-12 md:pt-32 md:pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={service.image}
              alt={`${service.title} - Servicio médico Clínica Hispana Cruz 4 Houston TX`}
              fill
              priority
              fetchPriority="high"
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-linear-to-r from-blue-deep/95 via-blue-dark/80 to-blue-dark/55" />
          </div>

          <div className="container relative z-10 mx-auto px-4">
            {/* Back Link */}
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="size-4" weight="bold" />
              {t("backToServices")}
            </Link>

            <div className="max-w-2xl">
              {/* Category Badge */}
              <Badge className="mb-4 bg-blue-primary/90 hover:bg-blue-primary text-white border-0">
                <IconComponent className="size-3.5 mr-1.5" weight="fill" />
                {service.category === "medicina-general" ? t("categoryMedicinaGeneral") :
                 service.category === "salud-mujer" ? t("categorySaludMujer") :
                 service.category === "examenes" ? t("categoryExamenes") :
                 service.category === "laboratorio" ? t("categoryLaboratorio") :
                 service.category === "tratamientos" ? t("categoryTratamientos") :
                 t("categoryDefault")}
              </Badge>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4 drop-shadow-lg">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-white/90 mb-6">
                {service.description}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" className="gap-2 bg-blue-primary hover:bg-blue-dark shadow-lg">
                  <a href={`tel:${CONTACT_INFO.phone}`}>
                    <Phone className="size-5" weight="fill" />
                    {t("callNow")}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="gap-2 bg-white/10 border-white/30 text-white hover:bg-white hover:text-slate-dark"
                >
                  <a
                    href={CONTACT_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="size-5" weight="fill" />
                    {t("getDirections")}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Content Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {I693_SERVICE_SLUGS.includes(rawService.slug) && (
                <AvisoPausaI693 locale={locale} className="mb-8" />
              )}
              <ServiceContent content={service.longDescription} />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 md:py-16 bg-slate-light">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-8 text-center">
              {t("included")}
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {service.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-light shadow-sm hover:shadow-md hover:border-blue-light transition-all"
                >
                  <div className="size-8 rounded-lg bg-success-light text-success flex items-center justify-center shrink-0">
                    <CheckCircle className="size-5" weight="fill" />
                  </div>
                  <span className="text-slate-dark font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-10 bg-blue-primary">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-1">
                  {t("readyToSchedule")}
                </h3>
                <p className="text-white/90">
                  {t("callOrVisit")}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  size="lg"
                  className="gap-2 bg-white text-blue-primary hover:bg-white/90"
                >
                  <a href={`tel:${CONTACT_INFO.phone}`}>
                    <Phone className="size-5" weight="fill" />
                    {CONTACT_INFO.phoneFormatted}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        {getServiceFAQs(rawService.slug, locale).length > 0 && (
          <section className="py-12 md:py-16 bg-cyan-bg">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-8 text-center">
                  {t("faqTitle")}
                </h2>
                <Accordion type="single" collapsible className="space-y-3">
                  {getServiceFAQs(rawService.slug, locale).map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`faq-${index}`}
                      className="group bg-white border border-slate-light rounded-2xl px-6 shadow-sm hover:shadow-md hover:border-blue-primary/20 transition-all duration-300 data-[state=open]:border-blue-primary/30 data-[state=open]:shadow-md"
                    >
                      <AccordionTrigger className="text-left font-semibold text-slate-dark hover:text-blue-primary hover:no-underline py-5 data-[state=open]:text-blue-primary">
                        <span className="flex items-center gap-4">
                          <span className="flex items-center justify-center size-8 rounded-lg bg-cyan-bg text-blue-primary text-sm font-bold group-data-[state=open]:bg-blue-primary group-data-[state=open]:text-white transition-colors">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1">{faq.question}</span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-5 pl-12 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>
        )}

        {/* Revisión médica (§12 B2) */}
        <section className="pb-4">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <MedicalReview
                reviewed={lastReviewed}
                locale={locale}
                labels={{
                  heading: tReview("heading"),
                  reviewedBy: tReview("reviewedBy"),
                  published: tReview("published"),
                  lastReviewed: tReview("lastReviewed"),
                }}
              />
            </div>
          </div>
        </section>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="py-12 md:py-16 bg-slate-light">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-8 text-center">
                {t("relatedServices")}
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {relatedServices.map((related) => {
                  const RelatedIcon = iconMap[related.icon] || Stethoscope;
                  return (
                    <Link
                      key={related.id}
                      href={`${locale === "en" ? "/en" : ""}/services/${related.slug}`}
                      className="group block"
                    >
                      <article className="relative h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-light hover:border-blue-light">
                        <div className="relative h-32 overflow-hidden">
                          <Image
                            src={related.image}
                            alt={`${related.title} - Clínica Hispana Cruz 4 Houston`}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
                          <div className="absolute bottom-3 left-3">
                            <div className="size-9 rounded-lg bg-white/95 backdrop-blur-sm text-blue-primary flex items-center justify-center shadow-md">
                              <RelatedIcon className="size-5" weight="duotone" />
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-heading font-bold text-slate-dark mb-1.5 group-hover:text-blue-primary transition-colors">
                            {related.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {related.description}
                          </p>
                          <span className="inline-flex items-center gap-1 text-blue-primary font-medium text-sm group-hover:gap-2 transition-all">
                            {t("learnMore")}
                            <ArrowRight className="size-4" weight="bold" />
                          </span>
                        </div>
                      </article>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Artículos sobre este servicio */}
        {servicePosts.length > 0 && (
          <section className="py-12 md:py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-8 text-center">
                {t("relatedPostsTitle")}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {servicePosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`${locale === "en" ? "/en" : ""}/blog/${post.slug}`}
                    className="group block h-full bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-light hover:border-blue-light"
                  >
                    <article>
                      <h3 className="font-heading font-bold text-slate-dark mb-2 group-hover:text-blue-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {post.description}
                      </p>
                      <span className="inline-flex items-center gap-1 text-blue-primary font-medium text-sm group-hover:gap-2 transition-all">
                        {t("learnMore")}
                        <ArrowRight className="size-4" weight="bold" />
                      </span>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <JsonLdBreadcrumb items={breadcrumbs} />
      <JsonLdMedicalWebPage
        url={`${SITE_CONFIG.baseUrl}${localePath}/services/${service.slug}`}
        slug={rawService.slug}
        name={service.title}
        description={service.description}
        lastReviewed={lastReviewed}
        locale={locale}
      />
      <JsonLdMedicalProcedure
        name={service.title}
        description={service.description}
        image={service.image}
        url={`${SITE_CONFIG.baseUrl}${localePath}/services/${service.slug}`}
      />
      {getServiceFAQs(rawService.slug, locale).length > 0 && (
        <JsonLdFAQ questions={getServiceFAQs(rawService.slug, locale)} />
      )}
    </>
  );
}

function ServiceContent({ content }: { content: string }) {
  const sections = content.split("\n\n");

  return (
    <div className="space-y-6">
      {sections.map((section, i) => {
        const trimmed = section.trim();

        // Section with heading: **Title**\n content
        if (trimmed.startsWith("**")) {
          const lines = trimmed.split("\n");
          const headingMatch = lines[0].match(/^\*\*(.*?)\*\*$/);
          const heading = headingMatch ? headingMatch[1] : lines[0].replace(/\*\*/g, "");
          const listItems = lines.slice(1).filter((l) => l.startsWith("- ")).map((l) => l.replace(/^- /, ""));
          const paragraphs = lines.slice(1).filter((l) => !l.startsWith("- ") && l.trim());

          return (
            <div key={i}>
              <h2 className="text-lg md:text-xl font-heading font-bold text-slate-dark mb-3 flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-blue-primary shrink-0" />
                {heading}
              </h2>
              {listItems.length > 0 && (
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 ml-4">
                  {listItems.map((item, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-slate-primary">
                      <CheckCircle className="size-4 text-blue-primary shrink-0 mt-1" weight="fill" />
                      <span className="text-sm md:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {paragraphs.map((p, j) => (
                <p key={j} className="text-slate-primary leading-relaxed mt-2 ml-4 text-sm md:text-base">{p}</p>
              ))}
            </div>
          );
        }

        // Regular paragraph
        if (trimmed) {
          return (
            <p key={i} className="text-slate-primary leading-relaxed text-sm md:text-base">
              {trimmed}
            </p>
          );
        }

        return null;
      })}
    </div>
  );
}

export async function generateMetadata(props: Parameters<typeof metadataBase>[0]) {
  const { locale, slug } = await props.params;
  return metaUnica(await metadataBase(props), "services", locale, slug);
}
