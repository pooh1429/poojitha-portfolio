import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, FolderGit2, Mail, Sparkles } from "lucide-react";

const phrases = [
  "Building futuristic AI-driven digital experiences",
  "Full Stack Development & Intelligent Systems",
  "Robotics • AI/ML • Android • Creative UI/UX Engineering",
];

function Typer() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = phrases[i];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(current.slice(0, text.length + 1));
          if (text === current) setTimeout(() => setDel(true), 1600);
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length <= 1) {
            setDel(false);
            setI((i + 1) % phrases.length);
          }
        }
      },
      del ? 30 : 55,
    );
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="font-mono text-base text-primary md:text-lg">
      {text}
      <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-primary animate-blink" />
    </span>
  );
}

const codeLines = [
  { p: "$", c: "init orshu.ai --mode=futuristic" },
  { p: ">", c: "load_stack [ Kotlin · Python · React · Firebase ]" },
  { p: ">", c: "load_ai   [ ML · RAG · OpenCV · MediaPipe ]" },
  { p: ">", c: "load_iot  [ Robotics · IoT · APIs ]" },
  { p: ">", c: "deploy android://sheshield_ai" },
  { p: "✓", c: "systems online — ready to build" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI Engineer · Open to Opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl"
          >
            <span className="text-foreground">Orshu</span>{" "}
            <span className="text-gradient animate-gradient">Poojitha</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg"
          >
            Full Stack Developer · AI Engineer · Android Developer · Web Developer
          </motion.p>

          <div className="mt-6 h-7">
            <Typer />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-cyber px-6 py-3 text-sm font-semibold text-primary-foreground neon-glow transition hover:scale-105"
            >
              <FolderGit2 className="h-4 w-4" />
              View Projects
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
            <a
              href="#skills"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
            >
              Explore Skills →
            </a>
          </motion.div>
        </div>

        {/* Right: holo profile + terminal */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative mx-auto h-72 w-72 md:h-80 md:w-80"
          >
            <div className="holo-ring absolute -inset-2 rounded-full opacity-60 blur-sm animate-spin-slow" />
            <div className="relative h-full w-full rounded-full glass-strong p-1 animate-pulse-glow">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-background">
                <div className="text-center">
                  <div className="font-display text-7xl font-bold text-gradient">OP</div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Developer · v2030
                  </div>
                </div>
              </div>
            </div>
            {/* Floating chips */}
            {["Kotlin", "Python", "React", "AI/ML", "RAG", "IoT"].map((t, idx) => (
              <div
                key={t}
                className="absolute glass rounded-full px-3 py-1 font-mono text-[11px] text-primary animate-float"
                style={{
                  top: `${[5, 15, 70, 85, 40, 55][idx]}%`,
                  left: `${[80, -5, 90, -8, 95, -10][idx]}%`,
                  animationDelay: `${idx * 0.6}s`,
                }}
              >
                {t}
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 overflow-hidden rounded-2xl glass-strong"
          >
            <div className="flex items-center gap-2 border-b border-border/40 px-4 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                orshu@portfolio ~ %
              </span>
            </div>
            <div className="space-y-1 p-4 font-mono text-[12px] leading-relaxed md:text-[13px]">
              {codeLines.map((l, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + i * 0.25 }}
                  className="flex gap-2"
                >
                  <span className="text-accent">{l.p}</span>
                  <span className="text-foreground/90">{l.c}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}