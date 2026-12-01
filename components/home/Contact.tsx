import { ContactForm } from "./ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/lib/dictionaries";

export function Contact({
  contact,
  footer,
  form,
}: {
  contact: Dictionary["contact"];
  footer: Dictionary["footer"];
  form: Dictionary["form"];
}) {
  const { social, email } = profile;

  return (
    <section id="contact" className="hairline-t scroll-mt-24">
      <div className="shell py-24 sm:py-32">
        <Reveal>
          <Kicker index="06">{contact.kicker}</Kicker>
          <h2 className="mt-4 text-title font-medium">{contact.title}</h2>
          <p className="mt-6 max-w-[48ch] text-lead text-fg-dim">
            {contact.lead}
          </p>

          <a
            href={`mailto:${email}`}
            className="mt-12 block text-[clamp(1.5rem,5.2vw,4.5rem)] font-medium tracking-tight break-all transition-colors hover:text-accent-soft"
          >
            {email}
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <CopyEmail
              email={email}
              copyLabel={footer.copyEmail}
              copiedLabel={footer.copiedEmail}
              className="rounded-full border border-line px-5 py-3"
            />
            {social.github && (
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-label uppercase transition-colors hover:text-accent-soft"
              >
                GitHub ↗
              </a>
            )}
            {social.linkedin && (
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-label uppercase transition-colors hover:text-accent-soft"
              >
                LinkedIn ↗
              </a>
            )}
          </div>

          <div className="hairline-t mt-16 max-w-xl pt-12">
            <h3 className="mb-8 text-heading font-medium">{form.title}</h3>
            <ContactForm labels={form} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
