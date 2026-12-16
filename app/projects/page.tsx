
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import { projects, personalProjects } from "@/data/profile";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <PageHero
        title="Projects"
        intro="Selected work and personal builds. Open a project for the details."
      />

      <section className="section">
        <div className="container">
          <h2>Professional projects</h2>
        </div>
        <div className="container grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} tone={i} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Personal projects</h2>
        </div>
        <div className="container grid">
          {personalProjects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} tone={i} />
          ))}
        </div>
      </section>
    </>
  );
}