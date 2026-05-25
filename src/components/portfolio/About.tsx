import { motion } from "framer-motion";
import { Section } from "./Section";
import {
  Brain,
  Cpu,
  Smartphone,
  Code2,
  Palette,
  Bot,
} from "lucide-react";

const tags = [
  { icon: Code2, label: "Full Stack Developer" },
  { icon: Brain, label: "AI Engineer" },
  { icon: Smartphone, label: "Android Developer" },
  { icon: Bot, label: "Robotics & IoT" },
  { icon: Palette, label: "UI/UX Designer" },
  { icon: Cpu, label: "Problem Solver" },
];

const expertise = [
  "AI/ML Systems",
  "Full Stack Development",
  "Android Applications",
  "Retrieval-Augmented Generation (RAG)",
  "APIs & Backend Engineering",
  "Intelligent Automation",
  "UI/UX Design",
  "Advanced Robotics (AI + IoT)",
];

const stats = [
  { v: "20+", l: "Technologies Mastered" },
  { v: "12+", l: "AI/ML Projects" },
  { v: "200+", l: "Problems Solved" },
  { v: "2+", l: "Years Building" },
  { v: "15+", l: "UI/UX Designs" },
];

const timeline = [
  { org: "Eduskills", role: "AI/ML & Cloud Internships" },
  { org: "Tiranex", role: "Full Stack Development" },
  { org: "Upskill Campus", role: "Android & Industry Projects" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>The <span className="text-gradient">Builder</span> Behind The Pixels</>}
      subtitle="Passionate engineer blending AI intelligence, full stack systems and creative interface design into futuristic products."
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-strong rounded-3xl p-8 md:p-10"
        >
          <p className="text-base leading-relaxed text-foreground/90 md:text-lg">
            I'm <span className="text-gradient font-semibold">Orshu Poojitha</span> — a developer obsessed with the
            intersection of intelligent systems, elegant interfaces and engineered impact. I build full stack
            products, ship AI-driven Android apps, and design experiences that feel a decade ahead.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {tags.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium text-foreground/90"
              >
                <Icon className="h-3.5 w-3.5 text-primary" />
                {label}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Core Expertise</div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {expertise.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent shadow-[0_0_8px_currentColor] text-accent" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {stats.map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass relative overflow-hidden rounded-2xl p-5 transition hover:neon-border"
              >
                <div className="font-display text-3xl font-bold text-gradient">{s.v}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-6"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Learning Journey</div>
            <div className="mt-5 space-y-5">
              {timeline.map((t, i) => (
                <div key={t.org} className="relative flex gap-4">
                  <div className="relative flex flex-col items-center">
                    <div className="h-3 w-3 rounded-full bg-gradient-cyber neon-glow" />
                    {i < timeline.length - 1 && (
                      <div className="mt-1 h-12 w-px bg-gradient-to-b from-primary/60 to-transparent" />
                    )}
                  </div>
                  <div className="pb-4">
                    <div className="font-display text-sm font-semibold text-foreground">{t.org}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}