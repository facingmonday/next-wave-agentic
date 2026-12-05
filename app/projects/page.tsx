import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Projects | Next Wave Agentic",
  description:
    "Explore our portfolio of AI-powered projects, campaigns, and digital experiences.",
  openGraph: {
    title: "Projects | Next Wave Agentic",
    description:
      "Discover our portfolio of innovative projects and digital experiences.",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />

      <section className="mx-auto max-w-7xl px-5 pt-28 pb-16 sm:px-8 md:pt-36 md:pb-24">
        <div className="max-w-3xl mx-auto text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] uppercase">
            Projects
          </h1>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={project.href}
              className="agency-panel group overflow-hidden rounded-2xl transition-colors hover:border-neon-pink/60"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 390px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-semibold">{project.title}</h2>
                <p className="mt-3 leading-relaxed text-cool-white/80">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
