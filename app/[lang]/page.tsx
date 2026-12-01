import { notFound } from "next/navigation";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Facts } from "@/components/home/Facts";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { MoreProjects } from "@/components/home/MoreProjects";
import { Stack } from "@/components/home/Stack";
import { Work } from "@/components/home/Work";
import { profile } from "@/content/profile";
import { getDictionary, hasLocale } from "@/lib/dictionaries";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <main id="main">
      <Hero
        lang={lang}
        hero={dict.hero}
        timeZone={profile.timeZone}
        cvHref={profile.cv[lang]}
      />
      <Facts items={dict.facts} />
      <Work lang={lang} work={dict.work} />
      <MoreProjects lang={lang} more={dict.more} />
      <About lang={lang} about={dict.about} />
      <Journey lang={lang} journey={dict.journey} />
      <Stack lang={lang} stack={dict.stack} />
      <Contact contact={dict.contact} footer={dict.footer} form={dict.form} />
    </main>
  );
}
