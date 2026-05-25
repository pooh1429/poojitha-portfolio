import { motion } from "framer-motion";
import { Section } from "./Section";
import { Brain, Cpu, Network, Bot, Workflow, Sparkles } from "lucide-react";

const items = [
  { i: Brain, t: "AI APIs", d: "Integrating LLM & vision APIs into real products." },
  { i: Workflow, t: "Retrieval-Augmented Generation", d: "Building grounded, accurate RAG pipelines." },
  { i: Bot, t: "Android AI Integrations", d: "On-device intelligence for mobile experiences." },
  { i: Sparkles, t: "Smart Assistants", d: "Conversational, context-aware AI agents." },
  { i: Cpu, t: "Intelligent Systems", d: "Automation that learns and adapts." },
  { i: Network, t: "Robotics & IoT", d: "Sensor-driven AI for the physical world." },
];

export function AIRobotics() {
  return (
    <Section
      id="ai"
      eyebrow="AI · Robotics · IoT"
      title={<>Intelligence That <span className="text-gradient">Acts</span></>}
      subtitle="From neural pipelines to embedded systems — building AI that thinks, sees and interacts."
    >
      {/* Neural visual */}
      <div className="relative mb-12 overflow-hidden rounded-3xl glass-strong p-10">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative grid grid-cols-3 gap-12 md:grid-cols-5">
          {Array.from({ length: 5 }).map((_, col) => (
            <div key={col} className="flex flex-col items-center gap-4">
              {Array.from({ length: col === 0 || col === 4 ? 3 : 4 }).map((_, row) => (
                <motion.div
                  key={row}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: (col * 4 + row) * 0.05 }}
                  className="h-4 w-4 rounded-full bg-gradient-cyber neon-glow"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="relative mt-8 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          neural_network → inference → action
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => {
          const I = it.i;
          return (
            <motion.div
              key={it.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group rounded-2xl glass p-6 transition hover:-translate-y-1 hover:neon-border"
            >
              <I className="h-7 w-7 text-primary transition group-hover:scale-110" />
              <h3 className="mt-4 font-display text-lg font-semibold">{it.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{it.d}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}