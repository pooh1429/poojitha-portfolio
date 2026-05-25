import { motion } from "framer-motion";
import { Section } from "./Section";
import { ArrowUpRight } from "lucide-react";

const posts = [
  { tag: "AI", title: "Building Production-Ready RAG Pipelines", date: "Soon" },
  { tag: "Android", title: "Kotlin + Firebase: Real-Time Safety Apps", date: "Soon" },
  { tag: "Full Stack", title: "Designing Scalable APIs for AI Products", date: "Soon" },
  { tag: "Robotics", title: "AI + IoT: The New Embedded Intelligence", date: "Soon" },
  { tag: "UI/UX", title: "Futuristic Interfaces That Don't Suck", date: "Soon" },
  { tag: "Tutorial", title: "Computer Vision With MediaPipe", date: "Soon" },
];

export function Blog() {
  return (
    <Section
      id="blog"
      eyebrow="Insights"
      title={<>From The <span className="text-gradient">Lab</span></>}
      subtitle="Writing about AI, Android, full stack and the future of intelligent products."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <motion.a
            key={p.title}
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-3xl glass p-6 transition hover:-translate-y-1 hover:neon-border"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                {p.tag}
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:rotate-45 group-hover:text-primary" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold leading-snug">{p.title}</h3>
            <p className="mt-3 text-xs text-muted-foreground">Coming {p.date}</p>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}