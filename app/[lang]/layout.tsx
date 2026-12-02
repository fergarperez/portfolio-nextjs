import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/lib/dictionaries";
import { Cursor } from "@/components/chrome/Cursor";
import { Footer } from "@/components/chrome/Footer";
import { Grain } from "@/components/chrome/Grain";
import { Nav } from "@/components/chrome/Nav";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { SkipLink } from "@/components/chrome/SkipLink";
import { profile } from "@/content/profile";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { meta } = await getDictionary(lang);
  return { title: meta.title, description: meta.description };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { nav, footer } = await getDictionary(lang);
  const { social } = profile;

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <SkipLink label={nav.skip} />
        <ScrollProgress />
        <Nav
          lang={lang}
          name={profile.name}
          homeLabel={nav.home}
          mainLabel={nav.main}
          localeLabel={nav.language}
          menuLabel={nav.menu}
          closeLabel={nav.closeMenu}
          links={[
            { id: "work", label: nav.work },
            { id: "more", label: nav.more },
            { id: "about", label: nav.about },
          ]}
          cta={{ id: "contact", label: nav.cta }}
        />
        {children}
        <Footer
          lang={lang}
          name={profile.name}
          timeZone={profile.timeZone}
          location={profile.location[lang]}
          rights={footer.rights}
          localTime={footer.localTime}
          links={[
            { href: `mailto:${profile.email}`, label: "Email" },
            ...(social.github
              ? [{ href: social.github, label: "GitHub" }]
              : []),
            ...(social.linkedin
              ? [{ href: social.linkedin, label: "LinkedIn" }]
              : []),
          ]}
        />
        <Grain />
        <Cursor />
      </body>
    </html>
  );
}
