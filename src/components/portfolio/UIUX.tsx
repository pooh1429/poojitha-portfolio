import { motion } from "framer-motion";
import { Section } from "./Section";
import { Smartphone, Monitor, Layout, Sparkles } from "lucide-react";

const mocks = [
  { i: Smartphone, t: "Mobile UI", d: "Android-first interfaces with motion design." },
  { i: Monitor, t: "Dashboard Design", d: "Data-dense, glassmorphic admin tools." },
  { i: Layout, t: "Futuristic Web", d: "Cinematic landing pages with depth." },
  { i: Sparkles, t: "3D Concepts", d: "Spatial UI and holographic layouts." },
];

export function UIUX() {
  return (
    <Section
      id="uiux"
      eyebrow="UI / UX"
      title={<>Creative <span className="text-gradient">Showcase</span></>}
      subtitle="Interfaces designed to feel premium, futuristic and ridiculously usable."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {mocks.map((m, i) => {
          const I = m.i;
          return (
            <motion.div
              key={m.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl glass-strong transition hover:-translate-y-2"
            >
              <div className="relative h-44 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-cyber opacity-20" />
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="rounded-2xl glass p-5 transition group-hover:scale-110 group-hover:rotate-3">
                    <I className="h-10 w-10 text-primary" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-bold">{m.t}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{m.d}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}