"use client";

import { SITE } from "@/config/site";
import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

const SECTIONS = {
  es: [
    {
      title: "1. Responsable del tratamiento",
      body: [
        "LighterTeamProjects (en adelante, “LighterTeam”) es el titular de este sitio web. Para cualquier consulta sobre privacidad, puedes escribir a contacto@lighterteamprojects.com.",
      ],
    },
    {
      title: "2. Datos que recopilamos",
      body: [
        "Este sitio no requiere registro ni recopila datos personales directamente, salvo los que envíes voluntariamente por correo electrónico.",
        "Los servicios de terceros que utilizamos (Google AdSense) pueden recopilar de forma automática información técnica como la dirección IP, el tipo de navegador, el dispositivo y las páginas visitadas, a través de cookies o tecnologías similares.",
      ],
    },
    {
      title: "3. Finalidad del tratamiento",
      body: [
        "Los datos técnicos se utilizan para mostrar publicidad, medir su rendimiento, mejorar el sitio y garantizar su seguridad.",
        "No vendemos ni compartimos datos personales con terceros, salvo lo necesario para prestar los servicios de publicidad descritos.",
      ],
    },
    {
      title: "4. Base legal",
      body: [
        "El tratamiento se basa en el consentimiento del usuario (cookies no esenciales) y en el interés legítimo del titular para operar y mejorar el sitio.",
      ],
    },
    {
      title: "5. Cookies y publicidad",
      body: [
        "Los terceros proveedores, incluido Google, utilizan cookies para servir anuncios basados en las visitas previas del usuario a este sitio o a otros sitios web.",
        "El uso de cookies publicitarias por parte de Google permite a Google y a sus socios servir anuncios basados en las visitas a este sitio y/u otros sitios de Internet.",
        "El usuario puede desactivar la publicidad personalizada en la página de Configuración de anuncios de Google: https://adssettings.google.com/",
        "Como alternativa, el usuario puede inhabilitar las cookies de algunos terceros para publicidad personalizada en https://aboutads.info/choices/",
      ],
    },
    {
      title: "6. Proveedores de terceros",
      body: [
        "Google AdSense es el proveedor de publicidad utilizado en este sitio. Puedes consultar la política de Google en https://policies.google.com/privacy",
        "Otros enlaces del sitio pueden dirigir a servicios externos (MediaFire, GitHub, Discord). Cada uno tiene su propia política de privacidad.",
      ],
    },
    {
      title: "7. Conservación de datos",
      body: [
        "Los datos técnicos se conservan durante el tiempo necesario para cumplir las finalidades descritas y las obligaciones legales aplicables.",
      ],
    },
    {
      title: "8. Derechos del usuario",
      body: [
        "El usuario puede ejercer los derechos de acceso, rectificación, supresión, limitación y oposición escribiendo a contacto@lighterteamprojects.com.",
        "También puede presentar una reclamación ante la autoridad de protección de datos competente.",
      ],
    },
    {
      title: "9. Contacto",
      body: [
        "Correo electrónico: contacto@lighterteamprojects.com",
        "Discord: https://discord.gg/Nbfk6w6umS",
      ],
    },
    {
      title: "10. Actualizaciones",
      body: [
        "Esta política puede actualizarse para reflejar cambios en el sitio o en la normativa. La fecha de la última actualización se indica al final de la página.",
        "Última actualización: diciembre de 2026.",
      ],
    },
  ],
  en: [
    {
      title: "1. Data controller",
      body: [
        "LighterTeamProjects (\"LighterTeam\") owns this website. For privacy questions, email contacto@lighterteamprojects.com.",
      ],
    },
    {
      title: "2. Data we collect",
      body: [
        "This site does not require registration and does not collect personal data directly, except information you send voluntarily by email.",
        "Third-party services we use (Google AdSense) may automatically collect technical information such as IP address, browser type, device, and pages visited through cookies or similar technologies.",
      ],
    },
    {
      title: "3. Purpose of processing",
      body: [
        "Technical data is used to display ads, measure their performance, improve the site, and keep it secure.",
        "We do not sell or share personal data with third parties, except as needed to provide the advertising services described.",
      ],
    },
    {
      title: "4. Legal basis",
      body: [
        "Processing is based on user consent (non-essential cookies) and the legitimate interest of the owner to operate and improve the site.",
      ],
    },
    {
      title: "5. Cookies and advertising",
      body: [
        "Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this site or other websites.",
        "Google's use of advertising cookies enables it and its partners to serve ads based on visits to this site and/or other sites on the Internet.",
        "You can opt out of personalized advertising in Google's Ads Settings: https://adssettings.google.com/",
        "Alternatively, you can opt out of some third-party vendors' cookies for personalized advertising at https://aboutads.info/choices/",
      ],
    },
    {
      title: "6. Third-party providers",
      body: [
        "Google AdSense is the advertising provider used on this site. See Google's policy at https://policies.google.com/privacy",
        "Other links on the site may lead to external services (MediaFire, GitHub, Discord). Each has its own privacy policy.",
      ],
    },
    {
      title: "7. Data retention",
      body: [
        "Technical data is kept for as long as needed to fulfill the purposes described and applicable legal obligations.",
      ],
    },
    {
      title: "8. User rights",
      body: [
        "You can exercise rights of access, rectification, erasure, restriction, and objection by writing to contacto@lighterteamprojects.com.",
        "You may also lodge a complaint with the competent data protection authority.",
      ],
    },
    {
      title: "9. Contact",
      body: [
        "Email: contacto@lighterteamprojects.com",
        "Discord: https://discord.gg/Nbfk6w6umS",
      ],
    },
    {
      title: "10. Updates",
      body: [
        "This policy may be updated to reflect changes to the site or to regulations. The date of the last update is shown at the end of the page.",
        "Last updated: December 2026.",
      ],
    },
  ],
} as const;

export function PrivacidadView() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const sections = SECTIONS[locale];

  return (
    <section className="pb-16 pt-12 md:pb-20 md:pt-16">
      <div className="page-container max-w-3xl">
        <div className="mb-10 border-b border-border pb-8">
          <p className="eyebrow">{t("footer.privacy")}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold uppercase tracking-tight text-foreground sm:text-5xl">
            {t("footer.privacy")}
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
