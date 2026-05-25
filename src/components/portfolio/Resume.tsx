import { motion } from "framer-motion";
import { Section } from "./Section";
import { FileText, Download, Eye } from "lucide-react";

export function Resume() {
  return (
    <Section
      id="resume"
      eyebrow="Resume"
      title={<>Recruiter-Ready <span className="text-gradient">Profile</span></>}
      subtitle="Download my full resume or preview it instantly. Built for hiring managers, AI teams and startup founders."
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl"
      >
        <div className="group relative overflow-hidden rounded-3xl glass-strong p-8 transition hover:neon-border md:p-10">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-cyber opacity-20 blur-3xl transition group-hover:opacity-40" />
          <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
            <div className="relative">
              <div className="flex h-24 w-20 items-center justify-center rounded-xl bg-gradient-cyber neon-glow transition group-hover:scale-110">
                <FileText className="h-10 w-10 text-primary-foreground" />
              </div>
              <div className="absolute -right-2 -top-2 h-4 w-4 rounded-full bg-emerald-400 shadow-[0_0_10px_currentColor] text-emerald-400" />
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary">resume.pdf</div>
              <h3 className="mt-1 font-display text-2xl font-bold">Orshu Poojitha — CV</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Full Stack · AI Engineer · Android Developer · UI/UX Designer
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                <span className="rounded border border-border bg-secondary/40 px-2 py-0.5">PDF</span>
                <span className="rounded border border-border bg-secondary/40 px-2 py-0.5">Updated 2026</span>
                <span className="rounded border border-border bg-secondary/40 px-2 py-0.5">1.2 MB</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-cyber px-5 py-3 text-sm font-semibold text-primary-foreground neon-glow transition hover:scale-105"
              >
                <Download className="h-4 w-4" />
                Download
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl glass px-5 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary"
              >
                <Eye className="h-4 w-4" />
                Preview
              </a>
            </div>
          </div>

          <div className="relative mt-6 rounded-2xl border border-border/60 bg-secondary/20 p-4 font-mono text-[11px] text-muted-foreground">
            Tip: Replace <span className="text-primary">public/resume.pdf</span> with your latest CV — the download button picks it up instantly.
          </div>
        </div>
      </motion.div>
    </Section>
  );
}