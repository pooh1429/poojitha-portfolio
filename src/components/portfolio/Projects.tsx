import { motion } from "framer-motion";
import { Section } from "./Section";
import { Github, ExternalLink, ShoppingBag, Shield, Eye } from "lucide-react";

const projects = [
  {
    icon: ShoppingBag,
    title: "E-Commerce Platform",
    tag: "Full Stack",
    accent: "from-cyan-400 to-blue-500",
    desc: "End-to-end commerce experience with secure checkout, dashboard and responsive storefront.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Stripe API"],
    features: [
      "Secure payment gateway",
      "User authentication",
      "Shopping cart system",
      "Product management dashboard",
    ],
    github: "https://github.com/pooh1429",
    demo: "#",
  },
  {
    icon: Shield,
    title: "SheShieldAI — Women Safety App",
    tag: "Android · AI",
    accent: "from-fuchsia-500 to-rose-500",
    desc: "AI-powered Android safety companion with SOS, fake-call and live location sharing.",
    tech: ["Kotlin", "Android Studio", "XML", "Intent API", "Google Maps", "Material Design"],
    features: [
      "Emergency SOS",
      "Fake call system",
      "Live location sharing",
      "Safety tips & helplines",
    ],
    github: "https://github.com/pooh1429",
    demo: "#",
  },
  {
    icon: Eye,
    title: "Driver Drowsiness Detection",
    tag: "AI · Computer Vision",
    accent: "from-emerald-400 to-teal-500",
    desc: "Real-time fatigue detection using facial landmarks and computer vision pipelines.",
    tech: ["Python 3.9+", "OpenCV", "MediaPipe", "SciPy", "NumPy"],
    features: [
      "AI-powered fatigue detection",
      "Real-time webcam analysis",
      "Facial landmark tracking",
      "Smart alert system",
    ],
    github: "https://github.com/pooh1429",
    demo: "#",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Work"
      title={<>Engineered <span className="text-gradient">Projects</span></>}
      subtitle="Real-world products that blend AI, mobile and full stack engineering into shippable experiences."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl glass-strong transition hover:-translate-y-2"
            >
              {/* Preview */}
              <div className="relative h-44 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-30 transition group-hover:opacity-50`} />
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${p.accent} shadow-2xl transition group-hover:scale-110 group-hover:rotate-6`}>
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                </div>
                <div className="absolute right-3 top-3 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                  {p.tag}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>

                <ul className="mt-4 space-y-1.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-foreground/85">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary shadow-[0_0_6px_currentColor] text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-2 pt-4">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl glass px-3 py-2 text-xs font-semibold transition hover:border-primary hover:text-primary"
                  >
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                  <a
                    href={p.demo}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-cyber px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:scale-105"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}