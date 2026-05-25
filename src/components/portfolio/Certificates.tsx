import { motion } from "framer-motion";
import { Section } from "./Section";
import { Award, BadgeCheck } from "lucide-react";

const certs = [
  { org: "Eduskills", title: "AI/ML & Cloud Virtual Internship", accent: "from-cyan-400 to-blue-500" },
  { org: "Tiranex", title: "Full Stack Web Development", accent: "from-fuchsia-500 to-purple-500" },
  { org: "Upskill Campus", title: "Android Development Industry Program", accent: "from-emerald-400 to-teal-500" },
  { org: "Coming Soon", title: "Advanced AI Specialization", accent: "from-amber-400 to-orange-500" },
];

export function Certificates() {
  return (
    <Section
      id="certs"
      eyebrow="Credentials"
      title={<>Holographic <span className="text-gradient">Certificates</span></>}
      subtitle="Verified learning across AI, full stack and Android industry programs."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-3xl glass-strong p-6 transition hover:-translate-y-2 hover:neon-border"
          >
            <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${c.accent} opacity-25 blur-2xl transition group-hover:opacity-50`} />
            <div className="relative">
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.accent} shadow-xl`}>
                <Award className="h-7 w-7 text-white" />
              </div>
              <div className="mt-5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-primary">{c.org}</div>
                <h3 className="mt-1 font-display text-base font-bold leading-tight">{c.title}</h3>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs text-emerald-400">
                <BadgeCheck className="h-3.5 w-3.5" /> Verified
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}