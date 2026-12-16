import { forwardRef } from "react";
import {
  profile,
  cvExtras,
  personalProjects,
  experience,
  projects,
  education,
  certifications,
} from "@/data/profile";
import "../../cv-document.css";

const cleanSchool = (s: string) => s.replace(/,?\s*\(.*\)\s*$/, "").trim();

const FIRST_PAGE_PROJECTS = 5;
const MAX_FEATURES = 6;
const firstProjects = projects.slice(0, FIRST_PAGE_PROJECTS);
const restProjects = projects.slice(FIRST_PAGE_PROJECTS);

const PERSONAL_ON_PAGE_3 = 2;
const personalA = personalProjects.slice(0, PERSONAL_ON_PAGE_3);
const personalB = personalProjects.slice(PERSONAL_ON_PAGE_3);

const shortUrl = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "");

const CVDocument = forwardRef<HTMLDivElement>(function CVDocument(_, ref) {
  const x = cvExtras;

  return (
    <div className="cv-doc" ref={ref}>
      <div className="cv-page cv-page-1">
        <aside className="cv-side">
          <img className="cv-avatar" src={profile.avatar} alt={profile.name} />

          <h1 className="cv-name">{profile.name.toUpperCase()}</h1>
          <p className="cv-role">{profile.title}</p>

          <div className="cv-pill">{x.phone}</div>
          <div className="cv-pill">{profile.email}</div>
          <div className="cv-pill">{x.address}</div>

          <h2 className="cv-side-title">Social Media</h2>
          <ul className="cv-social">
            <li>
              <span className="cv-ico">
                <svg
                  viewBox="0 0 24 24"
                  width="9"
                  height="9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
                </svg>
              </span>
              <a href={`https://${x.website}`}>{x.website}</a>
            </li>
            <li>
              <span className="cv-ico">
                <svg
                  viewBox="0 0 24 24"
                  width="9"
                  height="9"
                  fill="currentColor"
                >
                  <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
                </svg>
              </span>
              <a href={profile.github}>{profile.github}</a>
            </li>
            <li>
              <span className="cv-ico">in</span>
              <a href={profile.linkedin}>{profile.linkedin}</a>
            </li>

            <li>
              <span className="cv-ico">f</span>
              <a href={`https://${x.facebook}`}>{x.facebook}</a>
            </li>
          </ul>

          <h2 className="cv-side-title">SKILLS</h2>
          <div className="cv-chips">
            {x.sidebarSkills.map((s) => (
              <span key={s} className="cv-chip">
                {s}
              </span>
            ))}
          </div>

          <h2 className="cv-side-title">SOFT SKILLS</h2>
          <div className="cv-chips">
            {x.softSkills.map((s) => (
              <span key={s} className="cv-chip">
                {s}
              </span>
            ))}
          </div>
        </aside>

        <main className="cv-main">
          <section>
            <h2 className="cv-h2 cv-h2-big">About Me</h2>
            <p className="cv-about">{profile.about.join(" ")}</p>
          </section>

          <section>
            <h2 className="cv-h2 cv-h2-big">Education</h2>
            <ol className="cv-timeline">
              {education.map((e, i) => (
                <li className="cv-tl-item cv-item" key={e.degree}>
                  <span className="cv-dot" />
                  <div className="cv-tl-head">
                    <h3 className="cv-tl-role">
                      {x.educationTitles?.[i] ??
                        `${e.degree}, ${cleanSchool(e.school)}`}
                    </h3>
                    <span className="cv-tl-period">{e.period}</span>
                  </div>
                  {e.notes?.length > 0 && (
                    <ul className="cv-feat">
                      {e.notes.map((note, index) => (
                        <li key={index}>{note}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="cv-h2 cv-h2-big">Work Experience</h2>
            <ol className="cv-timeline">
              {experience.map((j) => (
                <li className="cv-tl-item cv-item" key={j.role + j.period}>
                  <span className="cv-dot" />
                  <div className="cv-tl-head">
                    <h3 className="cv-tl-role">{j.role}</h3>
                    <span className="cv-tl-period">{j.period}</span>
                  </div>
                  <p className="cv-tl-org">{j.org}</p>
                  <ul className="cv-feat">
                    {j.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="cv-h2">Trainings</h2>
            {certifications.map((c) => (
              <p className="cv-body" key={c.name}>
                - {c.name.trim()}, {c.issuer} ({c.date})
              </p>
            ))}
          </section>
        </main>
      </div>

      <div className="cv-page cv-page-2">
        <main className="cv-main">
          <section>
            <h2 className="cv-h2 cv-h2-big">Professional Projects</h2>
            {firstProjects.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </section>
        </main>
      </div>

      <div className="cv-page cv-page-3">
        <main className="cv-main">
          {restProjects.length > 0 && (
            <section>
              <h2 className="cv-h2 cv-h2-big">Professional Projects</h2>
              <p className="cv-cont">continued</p>
              {restProjects.map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
            </section>
          )}

          <section>
            <h2 className="cv-h2 cv-h2-big">Personal Projects</h2>
            {personalA.map((p) => (
              <PersonalCard key={p.slug} p={p} />
            ))}
          </section>
        </main>
      </div>

      {personalB.length > 0 && (
        <div className="cv-page cv-page-4">
          <main className="cv-main">
            <section>
              <h2 className="cv-h2 cv-h2-big">Personal Projects</h2>
              <p className="cv-cont">continued</p>
              {personalB.map((p) => (
                <PersonalCard key={p.slug} p={p} />
              ))}
            </section>
          </main>
        </div>
      )}
    </div>
  );
});

type Project = (typeof projects)[number];
type Personal = (typeof personalProjects)[number];

function PersonalCard({ p }: { p: Personal }) {
  return (
    <article className="cv-card cv-item">
      <header className="cv-card-head">
        <h3 className="cv-card-title">{p.name}</h3>
        <span className="cv-card-period">{p.period}</span>
      </header>
      <p className="cv-card-meta">
        <span className="cv-badge">{p.role}</span>
      </p>
      <p className="cv-card-sum">{p.overview}</p>
      <ul className="cv-feat">
        {p.highlights.slice(0, MAX_FEATURES).map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="cv-tags">
        {p.stack.map((t) => (
          <span className="cv-tag" key={t}>
            {t}
          </span>
        ))}
      </div>
      {(p.link || p.repo) && (
        <p className="cv-card-links">
          {p.link && (
            <span>
              <b>Live</b> <a href={p.link}>{shortUrl(p.link)}</a>
            </span>
          )}
          {p.repo && (
            <span>
              <b>Code</b> <a href={p.repo}>{shortUrl(p.repo)}</a>
            </span>
          )}
        </p>
      )}
    </article>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="cv-card cv-item">
      <header className="cv-card-head">
        <h3 className="cv-card-title">{p.name}</h3>
        <span className="cv-card-period">{p.period}</span>
      </header>
      <p className="cv-card-meta">
        <span className="cv-badge">{p.role}</span>
        <span>{profile.company}</span>
      </p>
      <p className="cv-card-sum">{p.summary}</p>
      <ul className="cv-feat">
        {p.highlights.slice(0, MAX_FEATURES).map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="cv-tags">
        {p.stack.map((t) => (
          <span className="cv-tag" key={t}>
            {t}
          </span>
        ))}
      </div>
      {(p.link || p.repo) && (
        <p className="cv-card-links">
          {p.link && (
            <span>
              <b>Live</b> <a href={p.link}>{shortUrl(p.link)}</a>
            </span>
          )}
          {p.repo && (
            <span>
              <b>Code</b> <a href={p.repo}>{shortUrl(p.repo)}</a>
            </span>
          )}
        </p>
      )}
    </article>
  );
}

export default CVDocument;
