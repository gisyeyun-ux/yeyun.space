import { assetPath } from "@/content/assetPath";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { awards } from "@/content/awards";
import { education, experience } from "@/content/cv";

/** 细线图标：只描边、无填充、1.5px，统一由 .ico 控制 */
const ICONS: Record<string, ReactNode> = {
  about: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20c1.2-3.4 3.6-5.2 6.5-5.2s5.3 1.8 6.5 5.2" />
    </>
  ),
  education: (
    <>
      <path d="M2.5 8.5 12 4.5l9.5 4-9.5 4z" />
      <path d="M6.5 10.8v4c0 1.6 2.5 2.9 5.5 2.9s5.5-1.3 5.5-2.9v-4" />
      <path d="M20 9.2v5.4" />
    </>
  ),
  experience: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M9 7.5V6a1.8 1.8 0 0 1 1.8-1.8h2.4A1.8 1.8 0 0 1 15 6v1.5" />
      <path d="M3 12.5h18" />
    </>
  ),
  work: (
    <>
      <rect x="3.5" y="4.5" width="10" height="12" rx="1.5" />
      <path d="M8 19.5h9.5a2.5 2.5 0 0 0 2.5-2.5V8.5" />
      <path d="M6.5 8.5h4M6.5 11.5h5.5" />
    </>
  ),
  awards: (
    <>
      <circle cx="12" cy="14.5" r="5.5" />
      <path d="M8.2 9.6 6 3.5h12l-2.2 6.1" />
      <path d="M12 12.4l1 2 2.1.3-1.6 1.5.4 2.1-1.9-1-1.9 1 .4-2.1L9 14.7l2.1-.3z" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M4 7.5l8 6 8-6" />
    </>
  ),
};

function Head({
  icon,
  no,
  title,
  note,
}: {
  icon: keyof typeof ICONS;
  no: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="secHead">
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
        {ICONS[icon]}
      </svg>
      <h2 className="secTitle">{title}</h2>
      <span className="secNo">{no}</span>
      {note && <span className="secNote">{note}</span>}
    </div>
  );
}

export default function Home() {
  const { claim, meta, about } = site;
  const works = projects.filter((p) => p.slug !== "enterprise-ai-internship");

  return (
    <>
      <section className="hero">
        <div className="heroMain">
          <h1 className="heroName">{site.name}</h1>
          <p className="heroClaim">
            {claim.line1}
            {claim.line2Prefix}
            <span className="emphasis">{claim.emphasis}</span>
            {claim.line2Suffix}
          </p>
          <div className="chips">
            {meta.map((m) => (
              <span key={m.k} className="chip">
                {m.v}
              </span>
            ))}
          </div>
        </div>
        <img
          className="portrait"
          src={assetPath("/portrait.jpg")}
          width={1200}
          height={800}
          alt="叶韵在雾天山野间的照片"
        />
      </section>

      <section className="sec" id="about">
        <Head icon="about" no="01" title="自我介绍" note="ABOUT" />
        <div className="intro">
          <p className="introText">
            {about.lead.map((part, i) =>
              typeof part === "string" ? (
                <span key={i}>{part}</span>
              ) : (
                <span key={i} className="aboutBold">
                  {part.bold}
                </span>
              ),
            )}
          </p>
          <div>
            {about.facts.map((f) => (
              <div key={f.k} style={{ marginTop: "10px" }}>
                <div className="factK" style={{ marginTop: 0 }}>
                  {f.k}
                </div>
                <div className="factV">{f.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="education">
        <Head icon="education" no="02" title="教育经历" note="EDUCATION" />
        <div className="entries">
          {education.map((e) => (
            <div key={e.period + e.role} className="entry">
              <div className="entryStrip">
                <span>{e.period}</span>
                <span>{e.role}</span>
              </div>
              <div className="entryOrg">
                {e.mark && (
                  <span className="markPlate">
                    <img
                      className="entryMark"
                      src={assetPath(e.mark)}
                      alt={`${e.org} 标志`}
                      width={84}
                      height={19}
                    />
                  </span>
                )}
                <span>{e.org}</span>
              </div>
              <ul className="entryLines">
                {e.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="experience">
        <Head icon="experience" no="03" title="实习经历" note="EXPERIENCE" />
        <div className="entries">
          {experience.map((e) => (
            <div key={e.period} className="entry">
              <div className="entryStrip">
                <span>{e.period}</span>
                <span>{e.role}</span>
              </div>
              <div className="entryOrg">
                {e.mark && (
                  <span className="markPlate">
                    <img
                      className="entryMark"
                      src={assetPath(e.mark)}
                      alt={`${e.org} 标志`}
                      width={84}
                      height={19}
                    />
                  </span>
                )}
                <span>{e.org}</span>
              </div>
              <div>
                <ul className="entryLines">
                  {e.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                {e.href && (
                  <Link href={e.href} className="entryLink">
                    详情 →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="work">
        <Head
          icon="work"
          no="04"
          title="项目经历"
          note={`SELECTED WORK / ${works.length}`}
        />
        <div className="cards">
          {works.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}/`} className="card">
              <div className="cardTitle">{p.title}</div>
              <div className="cardSub">{p.subtitle}</div>
              <p className="cardText">{p.summary}</p>
              <div className="cardTags">
                {p.tags.slice(0, 5).map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>
              <span className="cardMore">详情 →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec" id="awards">
        <Head icon="awards" no="05" title="竞赛与培训" note="RECOGNITION" />
        <div className="awards">
          {awards.map((a) => (
            <div key={a.name} className="award">
              <span className="awardYear">{a.year}</span>
              <span className="awardName">{a.name}</span>
              <span className="awardResult">{a.result}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
