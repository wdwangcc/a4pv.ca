import type { Metadata } from "next";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "Contact | Action for Public Voice",
};

export default function ContactPage() {
  return (
    <Section eyebrow="Get in touch" title="Contact Us">
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Reach out</h3>
          <p className="mb-4 text-foreground/70">
            Have a question, want to volunteer, or interested in partnering with us?
            Send us a message.
          </p>
          <p className="text-foreground/70">
            Email:{" "}
            <a href="mailto:info@a4pv.ca" className="font-medium underline">
              info@a4pv.ca
            </a>
          </p>
        </div>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your name"
            className="rounded-lg border border-black/10 px-4 py-2 text-sm"
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            className="rounded-lg border border-black/10 px-4 py-2 text-sm"
          />
          <textarea
            name="message"
            placeholder="Your message"
            rows={4}
            className="rounded-lg border border-black/10 px-4 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            Send Message
          </button>
          <p className="text-xs text-foreground/50">
            This form is a placeholder &mdash; it is not yet wired to a backend. Please
            email us directly for now.
          </p>
        </form>
      </div>
    </Section>
  );
}
