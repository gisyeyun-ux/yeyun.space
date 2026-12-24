import { assetPath } from "@/content/assetPath";
import { shotPreviews } from "@/content/shotPreviews";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projectBySlug, projects } from "@/content/projects";
import { site } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return { title: "项目未找到" };
  return {
    title: `${p.title} · ${site.name}`,
    description: p.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="dp">
      <Link href="/#work" className="back">
        ← 返回项目
      </Link>

      <div className="dpHead">
        <h1 className="dpTitle">{project.title}</h1>
        <div className="dpSub">{project.subtitle}</div>
        {project.fullName && (
          <div className="dpFull">{project.fullName}</div>
        )}

        <div className="dpFacts">
          {project.facts.map((f, i) => (
            <div
              key={i}
              className={f.emphasis ? "dpFact dpFactB" : "dpFact"}
            >
              {f.label}
              {f.value && <span> · {f.value}</span>}
            </div>
          ))}
        </div>

        <div className="dpTags">
          {project.tags.map((t) => (
            <span key={t} className="pill">
              {t}
            </span>
          ))}
        </div>
      </div>

      {project.images?.length ? (
        <div className="shots">
          {project.images.map((s, index) => (
            <figure
              key={s.src}
              className={s.wide ? "shot shotWide" : "shot"}
            >
              <figcaption className="shotCap">{s.caption}</figcaption>
              <img
                src={assetPath(s.src)}
                srcSet={shotPreviews[s.src] ? [640, 1080, s.width]
                  .map(w => `${assetPath(s.src.replace(/\.png$/, `-${w}.webp`))} ${w}w`)
                  .join(", ") : undefined}
                sizes={s.wide ? "min(92vw, 1072px)" : "(max-width: 860px) 92vw, min(45vw, 525px)"}
                style={shotPreviews[s.src] ? {
                  backgroundImage: `url(${shotPreviews[s.src]})`,
                  backgroundSize: "100% 100%",
                } : undefined}
                alt={s.alt}
                width={s.width}
                height={s.height}
                loading={index < 2 ? "eager" : "lazy"}
                fetchPriority={index < 2 ? "high" : "auto"}
                decoding="async"
              />
            </figure>
          ))}
        </div>
      ) : null}

      {project.sections.map((s) => (
        <section key={s.heading} className="dpSec">
          <h2 className="dpH2">{s.heading}</h2>
          {s.body && <p className="dpBody">{s.body}</p>}
          {s.items && (
            <dl className="dpItems">
              {s.items.map(({ label, text }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="dpBody">{text}</dd>
                </div>
              ))}
            </dl>
          )}
          {s.link && (
            <a className="projectSource" href={s.link.href} target="_blank" rel="noopener noreferrer">
              {s.link.label}
            </a>
          )}
        </section>
      ))}

      <div className="dpSec">
        <Link href="/#work" className="back">
          ← 返回项目
        </Link>
      </div>
    </article>
  );
}
