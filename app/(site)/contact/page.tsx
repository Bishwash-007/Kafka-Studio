import type { Metadata } from "next";
import { PageHero } from "@/components/content/PageHero";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Tell us about your website, app or system. We reply within two working days.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Got an idea? <span className="pink-em">Let&rsquo;s talk.</span></>} />
      <section className="relative z-10 pb-32">
        <div className="container-x grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
          <aside className="space-y-10 text-lg">
            <p className="max-w-[34ch] text-muted">
              Tell us a little about what you&rsquo;re building. No pitch deck needed. Rough is fine; that&rsquo;s our favourite starting point.
            </p>
            <div>
              <p className="text-sm text-muted">Prefer email?</p>
              <a href={`mailto:${site.email}`} className="link-underline text-xl font-semibold">{site.email}</a>
            </div>
            <div>
              <p className="text-sm text-muted">What happens next</p>
              <ul className="mt-3 space-y-2">
                <li>We read every message ourselves.</li>
                <li>We reply within two working days.</li>
                <li>A 30-minute call to see if we&rsquo;re a fit.</li>
                <li>A clear proposal, with no surprises.</li>
              </ul>
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
