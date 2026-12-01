import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Link } from "@/i18n/routing";
import {
  SITE_CONFIG,
  CONTACT_INFO,
  SOCIAL_LINKS,
  SERVICES,
} from "@/lib/constants";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export async function Footer() {
  const t = await getTranslations();
  const currentYear = new Date().getFullYear();

  const topServices = [...SERVICES]
    .sort((a, b) => a.order - b.order)
    .slice(0, 6);

  return (
    <footer role="contentinfo" className="relative overflow-hidden bg-blue-dark text-white">
      {/* Top accent band */}
      <div className="h-1 w-full bg-yellow-accent" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 pt-14 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand — 4 cols */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-4" aria-label={SITE_CONFIG.name}>
              <Image
                src="/images/logo.webp"
                alt={`Logo de ${SITE_CONFIG.name}`}
                width={72}
                height={72}
                className="h-[72px] w-[72px] object-contain"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-5 max-w-xs">
              {SITE_CONFIG.tagline}
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.facebook && (
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook de Clínica Hispana Cruz 4"
                  className="size-9 rounded-lg bg-white/10 hover:bg-yellow-accent hover:text-blue-dark flex items-center justify-center transition-colors"
                >
                  <FacebookIcon className="size-4" />
                </a>
              )}
              {SOCIAL_LINKS.instagram && (
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Clínica Hispana Cruz 4"
                  className="size-9 rounded-lg bg-white/10 hover:bg-yellow-accent hover:text-blue-dark flex items-center justify-center transition-colors"
                >
                  <InstagramIcon className="size-4" />
                </a>
              )}
              {SOCIAL_LINKS.youtube && (
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube de Clínica Hispana Cruz 4"
                  className="size-9 rounded-lg bg-white/10 hover:bg-yellow-accent hover:text-blue-dark flex items-center justify-center transition-colors"
                >
                  <YoutubeIcon className="size-4" />
                </a>
              )}
              {SOCIAL_LINKS.tiktok && (
                <a
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok de Clínica Hispana Cruz 4"
                  className="size-9 rounded-lg bg-white/10 hover:bg-yellow-accent hover:text-blue-dark flex items-center justify-center transition-colors"
                >
                  <TikTokIcon className="size-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation — 2 cols */}
          <nav aria-label="Navegación" className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-yellow-accent mb-4">
              Navegación
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/services" className="text-white/70 hover:text-white text-sm transition-colors">
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link href="/#chronic-care" className="text-white/70 hover:text-white text-sm transition-colors">
                  {t("nav.chronicCare")}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/70 hover:text-white text-sm transition-colors">
                  {t("nav.blog")}
                </Link>
              </li>
              <li>
                <Link href="/promociones" className="text-white/70 hover:text-white text-sm transition-colors">
                  {t("nav.promotions")}
                </Link>
              </li>
              <li>
                <Link href="/walk-in" className="text-white/70 hover:text-white text-sm transition-colors">
                  {t("nav.walkIn")}
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-white/70 hover:text-white text-sm transition-colors">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services — 3 cols */}
          <nav aria-label="Servicios" className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-yellow-accent mb-4">
              {t("nav.services")}
            </h3>
            <ul className="space-y-2.5">
              {topServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {service.shortTitle || service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact — 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-yellow-accent mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={CONTACT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-white/70 hover:text-white text-sm transition-colors"
                >
                  <MapPin className="size-4 shrink-0 mt-0.5 text-yellow-accent" aria-hidden="true" />
                  <span>
                    {CONTACT_INFO.address}, {CONTACT_INFO.city}, {CONTACT_INFO.state} {CONTACT_INFO.zip}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="flex items-center gap-2.5 text-white/70 hover:text-white text-sm transition-colors"
                >
                  <Phone className="size-4 shrink-0 text-yellow-accent" aria-hidden="true" />
                  {CONTACT_INFO.phoneFormatted}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2.5 text-white/70 hover:text-white text-sm transition-colors break-all"
                >
                  <Mail className="size-4 shrink-0 text-yellow-accent" aria-hidden="true" />
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/70 text-sm">
                <Clock className="size-4 shrink-0 mt-0.5 text-yellow-accent" aria-hidden="true" />
                <span>{t("location.hours")}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/70 text-xs text-center md:text-left">
            &copy; {currentYear} {SITE_CONFIG.name}. Todos los derechos reservados.
          </p>
          <p className="text-white/70 text-xs text-center md:text-right">
            Sitio web creado por{" "}
            <a
              href="https://rcweb.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-accent hover:text-white transition-colors font-medium"
            >
              RC Web Solutions LLC
            </a>
          </p>
        </div>

        {/* Medical disclaimer */}
        <p className="text-white/70 text-[10px] text-center mt-6 max-w-3xl mx-auto leading-relaxed">
          La información proporcionada en este sitio web es solo con fines informativos y no sustituye el consejo médico profesional. Consulte a un profesional de la salud para diagnóstico y tratamiento.
        </p>
      </div>
    </footer>
  );
}
