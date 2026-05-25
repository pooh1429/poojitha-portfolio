import { motion } from "framer-motion";
import { Section } from "./Section";
import { useState } from "react";
import {
  Layers,
  Smartphone,
  Brain,
  Palette,
  Bot,
  Rocket,
  Briefcase,
  Users,
  Send,
} from "lucide-react";
import { z } from "zod";

const categories = [
  { i: Layers, t: "Full Stack Web" },
  { i: Smartphone, t: "Android Apps" },
  { i: Brain, t: "AI / ML Projects" },
  { i: Palette, t: "UI / UX Design" },
  { i: Bot, t: "Robotics & IoT" },
  { i: Rocket, t: "Startup Projects" },
  { i: Briefcase, t: "Freelance" },
  { i: Users, t: "Hackathons & Teams" },
];

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  org: z.string().trim().max(120),
  type: z.string().trim().min(1).max(60),
  desc: z.string().trim().min(5).max(1000),
  contact: z.string().trim().min(3).max(160),
});

export function Collaborate() {
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setStatus("Please fill in all required fields correctly.");
      return;
    }
    const body = `Hi Orshu,%0D%0A%0D%0AName: ${parsed.data.name}%0D%0AOrg: ${parsed.data.org}%0D%0AType: ${parsed.data.type}%0D%0AContact: ${parsed.data.contact}%0D%0A%0D%0A${parsed.data.desc}`;
    window.location.href = `mailto:poojithapooj149@gmail.com?subject=Collaboration Inquiry&body=${body}`;
    setStatus("Opening your email client...");
  };

  return (
    <Section
      id="collab"
      eyebrow="Collaborate"
      title={<>Let's <span className="text-gradient">Build Together</span></>}
      subtitle="Interested in building innovative technology together? Let's collaborate and create impactful digital experiences."
    >
      <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => {
          const I = c.i;
          return (
            <motion.div
              key={c.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex items-center gap-3 rounded-2xl glass p-4 transition hover:-translate-y-1 hover:neon-border"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-cyber transition group-hover:scale-110">
                <I className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-sm font-semibold">{c.t}</span>
            </motion.div>
          );
        })}
      </div>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onSubmit={onSubmit}
        className="mx-auto max-w-3xl glass-strong rounded-3xl p-6 md:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="name" label="Name *" placeholder="Your name" />
          <Field name="org" label="Company / Organization" placeholder="Optional" />
          <Field name="type" label="Collaboration Type *" placeholder="AI project, freelance…" />
          <Field name="contact" label="Contact Info *" placeholder="Email or phone" />
        </div>
        <div className="mt-4">
          <label className="font-mono text-[10px] uppercase tracking-widest text-primary">Project Description *</label>
          <textarea
            name="desc"
            rows={4}
            maxLength={1000}
            placeholder="Tell me about the idea, scope and timeline…"
            className="mt-1.5 w-full rounded-xl border border-border bg-input/50 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">{status ?? "Replies within 24 hours."}</p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-cyber px-6 py-3 text-sm font-semibold text-primary-foreground neon-glow transition hover:scale-105"
          >
            <Send className="h-4 w-4" /> Let's Collaborate
          </button>
        </div>
      </motion.form>
    </Section>
  );
}

function Field({ name, label, placeholder }: { name: string; label: string; placeholder: string }) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-widest text-primary">{label}</label>
      <input
        name={name}
        placeholder={placeholder}
        maxLength={200}
        className="mt-1.5 w-full rounded-xl border border-border bg-input/50 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}