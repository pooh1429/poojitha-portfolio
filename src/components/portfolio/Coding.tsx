import { motion } from "framer-motion";
import { Section } from "./Section";
import { Trophy, Code, Star, Zap } from "lucide-react";

const topics = [
  { name: "Trees", v: 42 },
  { name: "Graphs", v: 28 },
  { name: "Dynamic Programming", v: 35 },
  { name: "Arrays", v: 60 },
  { name: "Recursion", v: 35 },
];

export function Coding() {
  return (
    <Section
      id="coding"
      eyebrow="Competitive Coding"
      title={<>Algorithmic <span className="text-gradient">Achievements</span></>}
      subtitle="Sharpening problem-solving through deliberate practice on global platforms."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* CodeChef */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-3xl p-7"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Platform</div>
                <div className="font-display text-xl font-bold">CodeChef</div>
              </div>
            </div>
            <div className="flex gap-0.5">
              {[1, 2, 3].map((s) => (
                <Star key={s} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <Stat label="Rating" value="1500+" />
            <Stat label="Ranking" value="3★" />
            <Stat label="Contests" value="20+" />
          </div>

          {/* Heatmap */}
          <div className="mt-6">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Activity</div>
            <div className="mt-3 grid grid-cols-[repeat(26,1fr)] gap-1">
              {Array.from({ length: 26 * 7 }).map((_, i) => {
                const level = Math.floor(Math.random() * 5);
                const colors = [
                  "bg-secondary/40",
                  "bg-primary/20",
                  "bg-primary/40",
                  "bg-primary/70",
                  "bg-primary",
                ];
                return <div key={i} className={`h-2.5 w-2.5 rounded-[2px] ${colors[level]}`} />;
              })}
            </div>
          </div>
        </motion.div>

        {/* LeetCode */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-3xl p-7"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500">
              <Code className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Platform</div>
              <div className="font-display text-xl font-bold">LeetCode</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <Stat label="Solved" value="200+" />
            <Stat label="Streak" value="60d" />
            <Stat label="Badges" value="8" />
          </div>

          <div className="mt-6 space-y-3">
            {topics.map((t) => (
              <div key={t.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-muted-foreground">{t.name}</span>
                  <span className="font-mono text-primary">{t.v}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary/50">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${t.v}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-cyber"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { i: Zap, l: "Daily Practice", v: "Consistent" },
          { i: Trophy, l: "Hackathons", v: "Multiple" },
          { i: Star, l: "Achievements", v: "Top Tier" },
        ].map(({ i: I, l, v }) => (
          <div key={l} className="glass rounded-2xl p-4 text-center">
            <I className="mx-auto h-5 w-5 text-primary" />
            <div className="mt-2 font-display text-lg font-bold text-gradient">{v}</div>
            <div className="text-xs text-muted-foreground">{l}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-secondary/30 p-3 text-center">
      <div className="font-display text-2xl font-bold text-gradient">{value}</div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}