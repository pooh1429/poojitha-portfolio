import { motion } from "framer-motion";
import { Section } from "./Section";
import {
  Code2,
  Layers,
  Brain,
  Smartphone,
  Network,
  Palette,
} from "lucide-react";

const groups = [
  {
    icon: Code2,
    name: "Programming",
    color: "from-cyan-400 to-blue-500",
    items: ["Kotlin", "Python", "Java", "JavaScript", "C++", "SQL"],
  },
  {
    icon: Layers,
    name: "Full Stack",
    color: "from-blue-500 to-indigo-500",
    items: ["Python", "Java", "Firebase", "MongoDB", "MySQL", "Web Dev"],
  },
  {
    icon: Brain,
    name: "AI / ML & Robotics",
    color: "from-purple-500 to-fuchsia-500",
    items: ["AI", "Machine Learning", "Computer Vision", "RAG", "AI APIs", "OpenCV", "MediaPipe", "IoT", "Robotics"],
  },
  {
    icon: Smartphone,
    name: "Android Development",
    color: "from-emerald-400 to-teal-500",
    items: ["Android Studio", "XML", "Material Design", "Firebase", "APIs", "Google Maps"],
  },
  {
    icon: Network,
    name: "Computer Science",
    color: "from-amber-400 to-orange-500",
    items: ["Data Structures", "Algorithms", "OOP", "Problem Solving", "System Design"],
  },
  {
    icon: Palette,
    name: "UI/UX & Creative",
    color: "from-pink-500 to-rose-500",
    items: ["UI/UX Design", "Creative Coding", "3D UI", "Interactive Interfaces", "Motion Design"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Tech Stack"
      title={<><span className="text-gradient">Skills</span> & Capabilities</>}
      subtitle="A fluent multidisciplinary stack — from low-level algorithms to AI systems and pixel-perfect interfaces."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, idx) => {
          const Icon = g.icon;
          return (
            <motion.div
              key={g.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-3xl glass-strong p-6 transition hover:-translate-y-2 hover:neon-border"
            >
              <div
                className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${g.color} opacity-20 blur-2xl transition group-hover:opacity-40`}
              />
              <div className="relative">
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${g.color} text-white shadow-lg`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold">{g.name}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-lg border border-border bg-secondary/40 px-2.5 py-1 font-mono text-[11px] text-foreground/85 transition hover:border-primary hover:text-primary"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}