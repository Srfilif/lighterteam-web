"use client";

import { SITE } from "@/config/site";
import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

const SECTIONS = {
  es: [
    {
      title: "1. Aceptación de los términos",
      body: [
        "Al acceder y usar este sitio web, aceptas estos términos de uso. Si no estás de acuerdo, deja de usar el sitio.",
      ],
    },
    {
      title: "2. Uso del sitio",
      body: [
        "El sitio ofrece información sobre aplicaciones y juegos gratuitos, así como enlaces de descarga y comunidades externas.",
        "Te comprometes a usar el sitio de forma lícita y a no intentar dañar, sobrecargar o explotar la plataforma.",
      ],
    },
    {
      title: "3. Descargas de software",
      body: [
        "Las aplicaciones y juegos se distribuyen tal cual, sin garantías de ningún tipo. El usuario es responsable de verificar la compatibilidad de su sistema antes de instalar cualquier programa.",
        "LighterTeam no se hace responsable de daños derivados del uso, instalación o mal funcionamiento del software descargado.",
      ],
    },
    {
      title: "4. Propiedad intelectual",
      body: [
        "Los contenidos, logos y marcas de LighterTeam pertenecen a sus respectivos autores. Las aplicaciones de terceros mantienen sus propias licencias.",
        "No está permitida la reproducción o distribución del contenido del sitio sin autorización previa.",
      ],
    },
    {
      title: "5. Enlaces a terceros",
      body: [
        "El sitio incluye enlaces a servicios externos (MediaFire, GitHub, Discord, entre otros). LighterTeam no controla ni se responsabiliza de su contenido o políticas.",
      ],
    },
    {
      title: "6. Exclusión de garantías",
      body: [
        "El sitio se ofrece “tal cual” y “según disponibilidad”. No garantizamos que esté libre de errores, interrupciones o vulnerabilidades.",
      ],
    },
    {
      title: "7. Limitación de responsabilidad",
      body: [
        "En la medida permitida por la ley, LighterTeam no será responsable de daños directos, indirectos o consecuentes derivados del uso del sitio o de las descargas.",
      ],
    },
    {
      title: "8. Modificaciones",
      body: [
        "Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios se publicarán en esta página.",
      ],
    },
    {
      title: "9. Contacto",
      body: [
        "Correo electrónico: contacto@lighterteamprojects.com",
        "Discord: https://discord.gg/Nbfk6w6umS",
      ],
    },
  ],
  en: [
    {
      title: "1. Acceptance of terms",
      body: [
        "By accessing and using this website, you accept these terms of use. If you do not agree, stop using the site.",
      ],
    },
    {
      title: "2. Use of the site",
      body: [
        "The site provides information about free apps and games, along with download links and external communities.",
        "You agree to use the site lawfully and not to attempt to damage, overload, or exploit the platform.",
      ],
    },
    {
      title: "3. Software downloads",
      body: [
        "Apps and games are provided as-is, without warranties of any kind. You are responsible for checking system compatibility before installing any program.",
        "LighterTeam is not responsible for damages arising from the use, installation, or malfunction of downloaded software.",
      ],
    },
    {
      title: "4. Intellectual property",
      body: [
        "LighterTeam content, logos, and trademarks belong to their respective authors. Third-party apps keep their own licenses.",
        "Reproduction or distribution of site content without prior authorization is not allowed.",
      ],
    },
    {
      title: "5. Third-party links",
      body: [
        "The site includes links to external services (MediaFire, GitHub, Discord, among others). LighterTeam does not control or take responsibility for their content or policies.",
      ],
    },
    {
      title: "6. Disclaimer of warranties",
      body: [
        "The site is provided “as is” and “as available”. We do not guarantee that it is free of errors, interruptions, or vulnerabilities.",
      ],
    },
    {
      title: "7. Limitation of liability",
      body: [
        "To the extent permitted by law, LighterTeam is not liable for direct, indirect, or consequential damages arising from the use of the site or downloads.",
      ],
    },
    {
      title: "8. Changes",
      body: [
        "We reserve the right to modify these terms at any time. Changes will be published on this page.",
      ],
    },
    {
      title: "9. Contact",
      body: [
        "Email: contacto@lighterteamprojects.com",
        "Discord: https://discord.gg/Nbfk6w6umS",
      ],
    },
  ],
} as const;

export function TerminosView() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const sections = SECTIONS[locale];

  return (
    <section className="pb-16 pt-12 md:pb-20 md:pt-16">
      <div className="page-container max-w-3xl">
        <div className="mb-10 border-b border-border pb-8">
          <p className="eyebrow">{t("footer.terms")}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold uppercase tracking-tight text-foreground sm:text-5xl">
            {t("footer.terms")}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {SITE.name} · {SITE.url}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {sections.map((section) => (
            <article key={section.title}>
              <h2 className="text-lg font-semibold text-foreground">
                {section.title}
              </h2>
              <div className="mt-3 flex flex-col gap-3">
                {section.body.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
