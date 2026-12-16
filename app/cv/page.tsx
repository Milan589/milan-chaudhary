
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CVViewer from "./components/cv-viewer";


export const metadata: Metadata = { title: "CV" };

export default function CV() {
  return (
    <>
      <PageHero
        title="Curriculum vitae"
        intro="Preview my CV below or download a copy."
      />
      <section className="section">
        <div className="container">
          <CVViewer />
        </div>
      </section>
    </>
  );
}