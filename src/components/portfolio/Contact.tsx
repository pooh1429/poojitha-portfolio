import { motion } from "framer-motion";
import { Section } from "./Section";
import { Github, Linkedin, Instagram, Mail, Download, Send } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const socials = [
  { i: Github, label: "GitHub", href: "https://github.com/pooh1429" },
  { i: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/poojitha-orshu-94a019400" },
  { i: Instagram, label: "Instagram", href: "https://www.instagram.com/poojaa_1429?igsh=dGRhOTM1cDJyejlj" },
  { i: Mail, label: "Email", href: "mailto:poojithapooj149@gmail.com" },
];

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(5).max(1000),
});

export function Contact() {
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setStatus("Please enter your name, a valid email and a message.");
      return;
    }
    const body = `${parsed.data.message}%0D%0A%0D%0A— ${parsed.data.name} (${parsed.data.email})`;
    window.location.href = `mailto:poojithapooj149@gmail.com?subject=Hello from your portfolio&body=${body}`;
    setStatus("Opening your email client...");
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's <span className="text-gradient">Connect</span></>}
      subtitle="Open to internships, full-time roles, freelance and ambitious collaborations."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-strong flex flex-col justify-between rounded-3xl p-7"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary">// say hello</div>
            <h3 className="mt-3 font-display text-3xl font-bold">Available for new projects</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Reach out via the form or any of the channels below. I reply fast.
            </p>

            <a
              href="mailto:poojithapooj149@gmail.com"
              className="mt-6 inline-flex items-center gap-2 text-base font-mono text-foreground transition hover:text-primary"
            >
              <Mail className="h-4 w-4" /> poojithapooj149@gmail.com
            </a>
          </div>

          <div className="mt-8 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {socials.map((s) => {
                const I = s.i;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-xl glass p-3 transition hover:-translate-y-1 hover:neon-border"
                  >
                    <I className="h-4 w-4 text-primary transition group-hover:scale-110" />
                    <span className="text-sm">{s.label}</span>
                  </a>
                );
              })}
            </div>
            <a
              href="/resume.pdf"
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-cyber px-5 py-3 text-sm font-semibold text-primary-foreground neon-glow transition hover:scale-[1.02]"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={onSubmit}
          className="glass-strong rounded-3xl p-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="name" label="Name" placeholder="Your name" />
            <Field name="email" label="Email" placeholder="you@domain.com" type="email" />
          </div>
          <div className="mt-4">
            <label className="font-mono text-[10px] uppercase tracking-widest text-primary">Message</label>
            <textarea
              name="message"
              rows={5}
              maxLength={1000}
              placeholder="Hi Orshu, I'd like to discuss…"
              className="mt-1.5 w-full rounded-xl border border-border bg-input/50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">{status ?? "Encrypted in transit."}</p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-cyber px-6 py-3 text-sm font-semibold text-primary-foreground neon-glow transition hover:scale-105"
            >
              <Send className="h-4 w-4" /> Send Message
            </button>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-widest text-primary">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        maxLength={255}
        className="mt-1.5 w-full rounded-xl border border-border bg-input/50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}