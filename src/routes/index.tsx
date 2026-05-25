import { createFileRoute } from "@tanstack/react-router";
import { AnimatedBackground } from "@/components/portfolio/AnimatedBackground";
import { CursorGlow } from "@/components/portfolio/CursorGlow";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Coding } from "@/components/portfolio/Coding";
import { AIRobotics } from "@/components/portfolio/AIRobotics";
import { Certificates } from "@/components/portfolio/Certificates";
import { UIUX } from "@/components/portfolio/UIUX";
import { Resume } from "@/components/portfolio/Resume";
import { Collaborate } from "@/components/portfolio/Collaborate";
import { Blog } from "@/components/portfolio/Blog";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orshu Poojitha — Full Stack Developer & AI Engineer" },
      {
        name: "description",
        content:
          "Futuristic portfolio of Orshu Poojitha — Full Stack Developer, AI Engineer, Android Developer, Robotics & IoT enthusiast and UI/UX designer.",
      },
      { property: "og:title", content: "Orshu Poojitha — AI Engineer & Full Stack Developer" },
      {
        property: "og:description",
        content: "Building futuristic AI-driven digital experiences. Available for internships and collaborations.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Coding />
        <AIRobotics />
        <Certificates />
        <UIUX />
        <Resume />
        <Collaborate />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
