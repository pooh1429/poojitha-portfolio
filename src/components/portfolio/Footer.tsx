import { Github, Linkedin, Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/40 px-4 py-12">
      <div className="absolute inset-0 -z-10 bg-gradient-mesh opacity-30" />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-cyber animate-pulse-glow" />
          <span className="font-display text-lg font-bold text-gradient">ORSHU.AI</span>
        </div>

        <p className="text-center font-mono text-xs text-muted-foreground">
          Designed & Developed by <span className="text-foreground">Orshu Poojitha</span> · © {new Date().getFullYear()}
        </p>

        <div className="flex gap-2">
          {[
            { i: Github, href: "https://github.com/pooh1429" },
            { i: Linkedin, href: "https://www.linkedin.com/in/poojitha-orshu-94a019400" },
            { i: Instagram, href: "https://www.instagram.com/poojaa_1429?igsh=dGRhOTM1cDJyejlj" },
            { i: Mail, href: "mailto:poojithapooj149@gmail.com" },
          ].map(({ i: I, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg glass p-2 transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <I className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}