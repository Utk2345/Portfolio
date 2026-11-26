import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { caseStudies, defaultProjects } from "@/data/projects";
import { useReveal } from "@/hooks/useReveal";
import NotFound from "@/pages/NotFound";

export default function CaseStudy() {
  const { slug = "" } = useParams<{ slug: string }>();
  const study = caseStudies[slug];
  const project = defaultProjects.find((item) => item.slug === slug);

  const withStudies = defaultProjects.filter((item) => item.slug && caseStudies[item.slug]);
  const nextProject = withStudies[(withStudies.findIndex((item) => item.slug === slug) + 1) % withStudies.length];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) document.title = `${project.title} · Case study · Utkarsha Vishwasu`;
  }, [project]);

  useReveal([slug]);

  if (!study || !project) return <NotFound />;

  return (
    <div className="site-shell" id="top">
      <SiteHeader onHome={false} />

      <main>
        <section className="cs-hero section-pad">
          <a className="text-link cs-back" href="/#work"><ArrowLeft size={14} /> All work</a>
          <p className="eyebrow"><span className="eyebrow-line" /> Case study · {project.category} · {project.year}</p>
          <h1>{project.title}</h1>
          <p className="cs-tagline">{study.tagline}</p>
          <dl className="cs-meta">
            <div><dt>Role</dt><dd>{study.role}</dd></div>
            <div><dt>Status</dt><dd>{study.status}</dd></div>
            <div><dt>Stack</dt><dd>{study.stack.join(" · ")}</dd></div>
          </dl>
          <div className="hero-actions">
            {project.liveUrl && <a className="button button--lime" href={project.liveUrl} target="_blank" rel="noreferrer">Visit the live site <ArrowUpRight size={16} /></a>}
            {project.sourceUrl && <a className={project.liveUrl ? "text-link" : "button button--dark"} href={project.sourceUrl} target="_blank" rel="noreferrer">View the source <Github size={15} /></a>}
          </div>
        </section>

        <figure className={`cs-cover cs-cover--${project.theme}${study.heroImageFit === "contain" ? " cs-cover--contain" : ""}`}>
          <img src={study.heroImage} alt={`${project.title} preview`} style={{ objectFit: study.heroImageFit ?? "cover" }} />
        </figure>

        <section className="cs-facts section-pad" aria-label="Key facts">
          {study.facts.map((fact) => (
            <div key={fact.label} className="reveal"><span>{fact.label}</span><strong>{fact.value}</strong></div>
          ))}
        </section>

        {study.gallery && study.gallery.length > 0 && (
          <section className="cs-gallery section-pad" aria-label={`${project.title} screenshots`}>
            <p className="eyebrow">A look inside</p>
            <div className="cs-gallery__grid">
              {study.gallery.map((shot) => (
                <figure key={shot.src} className="cs-shot reveal">
                  <a href={shot.src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${shot.caption}`}>
                    <img src={shot.src} alt={shot.alt} loading="lazy" />
                  </a>
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {study.sections.map((section, index) => (
          <section key={section.heading} className="cs-section section-pad reveal">
            <span className="section-index">{String(index + 1).padStart(2, "0")}</span>
            <h2>{section.heading}</h2>
            <div className="cs-section__content">
              {section.body?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.points && (
                <div className="cs-points">
                  {section.points.map((point) => (
                    <div key={point.title} className="cs-point">
                      <h3>{point.title}</h3>
                      <p>{point.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}

        <section className="cs-section section-pad reveal">
          <span className="section-index">{String(study.sections.length + 1).padStart(2, "0")}</span>
          <h2>What’s next</h2>
          <div className="cs-section__content">
            <ul className="cs-next">
              {study.next.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        {nextProject && nextProject.slug !== slug && (
          <Link href={`/work/${nextProject.slug}`} className="cs-next-project section-pad">
            <span className="eyebrow">Next case study</span>
            <span className="cs-next-project__title">{nextProject.title} <ArrowRight size={36} /></span>
          </Link>
        )}
      </main>

      <SiteFooter onHome={false} />
    </div>
  );
}
