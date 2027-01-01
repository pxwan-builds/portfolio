import ContactForm from "@/components/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/SocialIcons";
import { PROFILE } from "@/data/portfolio";

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 studio-grid">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90">
            03 / Contact
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-50">
            Get in touch.
          </h1>
          <p className="text-zinc-400 text-base leading-relaxed">
            Send a short message — I usually reply within 24–48 hours.
          </p>

          <div className="space-y-4 pt-4 border-t border-white/[0.08]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-3 text-sm text-zinc-300 hover:text-sky-300 transition-colors"
            >
              <Mail size={16} className="text-sky-300" />
              <span>{PROFILE.email}</span>
            </a>
            <div className="flex items-center gap-3 text-sm text-zinc-400">
              <Phone size={16} className="text-sky-300" />
              <span>{PROFILE.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-400">
              <MapPin size={16} className="text-sky-300" />
              <span>{PROFILE.address}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-full border border-white/10 text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full border border-white/10 text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-full border border-white/10 text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
            >
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl glass-panel p-6 sm:p-8 md:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
