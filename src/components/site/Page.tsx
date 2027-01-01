import { Fragment, type CSSProperties, type ReactNode } from "react";
import { analytics, certificate, contact, gharsa, gharsaLink, home, href, jobs, links, num, pages, person, projectLabels, projects, research, slugs, speaking, study, ui, type Lang, type PageId, type T } from "@/data/site";
import { Gallery } from "./Gallery";
import { Open, Reveals, Stem } from "./Motion";
import { Nav } from "./Nav";
import { base, missionTeam, Photo, sitePhoto, youthDay } from "./Photo";
import { Sprout } from "./Sprout";
import { Trees } from "./Trees";

const out = { target: "_blank", rel: "noreferrer" };

/** Every page opens the same way: name, one sentence, what is on it, and a photo or key fact beside it. */
function Head({ lang, page, parts, children }: { lang: Lang; page: PageId; parts: { id: string; title: string }[]; children?: ReactNode }) {
  return (
    <header className={children ? "head with" : "head"}>
      <div>
        {/* each word rises on its own, like the name on the home page */}
        <h1>{pages[page].title[lang].split(" ").map((x, i) => <Fragment key={i}>{i > 0 && " "}<b style={{ "--i": i } as CSSProperties}>{x}</b></Fragment>)}</h1>
        <p className="intro">{pages[page].intro[lang]}</p>
        <nav aria-label={ui.onPage[lang]}>
          <ul>{parts.map((p) => <li key={p.id}><a href={`#${p.id}`}>{p.title}</a></li>)}</ul>
        </nav>
      </div>
      {children && <div className="head-side">{children}</div>}
    </header>
  );
}

/** A topic. On wide screens its title stays beside the content until the topic ends. */
function Topic({ id, title, tint, children }: { id: string; title: string; tint?: boolean; children: ReactNode }) {
  return (
    <section className={tint ? "topic tint" : "topic"} id={id}>
      <div className="topic-name"><h2>{title}</h2></div>
      <div>{children}</div>
    </section>
  );
}

function Home({ lang }: { lang: Lang }) {
  const mission = `${href(lang, "environment")}#${gharsa.south.id}`;
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1><span><b>{person.first[lang]}</b> </span><span><b>{person.last[lang]}</b></span></h1>
          <p className="role"><strong>{home.role[lang]}</strong> {home.place[lang]}</p>
          <p className="lead">{home.lead[lang]}</p>
          <div className="actions">
            <a className="button" href={mission} data-track="See my work">{home.cta[lang]}</a>
            <a className="button line" href={base + links.cv} download data-track="CV download">{ui.cv[lang]}</a>
          </div>
        </div>
        <div className="hero-photo"><Photo photo={sitePhoto("portrait")} alt={home.portrait[lang]} sizes="(min-width: 860px) max(44vw, 80vh), 100vw" eager /></div>
        <div className="row" aria-hidden="true">
          <svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path pathLength={1} d="M0 26C160 8 300 34 470 22S800 10 930 24s190 8 270 0" /></svg>
          <Sprout /><Sprout /><Sprout /><Sprout />
        </div>
      </section>
      <section className="proof-strip tint" aria-label={home.proofTitle[lang]}>
        <dl className="stats">
          {home.proof.map((s) => <div key={s.n}><dt>{s.label[lang]}</dt><dd className="big">{num(s.n, lang)}{s.plus && "+"}</dd></div>)}
        </dl>
      </section>
      <section className="feature tint">
        <div data-r="wipe"><Photo photo={missionTeam} alt={missionTeam[lang] ?? ""} sizes="(min-width: 860px) 56vw, 100vw" /></div>
        <div>
          <h2>{gharsa.south.title[lang]}</h2>
          <p>{home.mission.text[lang]}</p>
          <a className="button" href={mission} data-track="Read the case study">{home.mission.link[lang]}</a>
        </div>
      </section>
      <Topic id="explore" title={home.exploreTitle[lang]}>
        <ul className="doors">
          {slugs.slice(1).map((s) => (
            <li key={s}><a href={href(lang, s)}><strong>{pages[s].nav[lang]}</strong><span>{(s === "education" ? home.educationDoor : pages[s].intro)[lang]}</span></a></li>
          ))}
        </ul>
      </Topic>
      <Topic id="what-i-do" title={home.doTitle[lang]}>
        <ol className="does">
          {home.does.map((d) => (
            <li key={d.photo}>
              <div data-r="wipe"><Photo photo={sitePhoto(d.photo)} alt={d.alt[lang]} sizes="(min-width: 960px) 34vw, (min-width: 720px) 48vw, 90vw" /></div>
              <div><h3>{d.title[lang]}</h3><p>{d.text[lang]}</p></div>
            </li>
          ))}
        </ol>
      </Topic>
    </>
  );
}

/** Case study: the photo opens, the facts stay beside the story, then the four stops. The decision carries the most weight. */
function Mission({ lang }: { lang: Lang }) {
  const m = gharsa.south;
  const most = Math.max(...m.results.rows.map((x) => x.n));
  const part = (x: { title: T; text: T }) => <div><h3>{x.title[lang]}</h3><p>{x.text[lang]}</p></div>;
  return (
    <section className="tint" aria-labelledby="mission-title">
      <Open id={m.id} photo={<Photo photo={sitePhoto("desert")} alt={m.photo[lang]} sizes="max(100vw, 150vh)" />}>
        <h2 id="mission-title">{m.title[lang]}</h2>
        <p>{m.meta[lang].split(" · ").map((x) => <span key={x}>{x}</span>)}</p>
      </Open>
      <div className="topic">
        <div className="topic-name"><dl className="stats facts">
          {m.facts.map((x) => <div key={x.n}><dt>{x.label[lang]}</dt><dd className="big">{num(x.n, lang)}</dd></div>)}
        </dl></div>
        <div className="case">
          <div className="pair">{part(m.why)}{part(m.role)}</div>
          <div className="decision"><h3>{m.decision.title[lang]}</h3><p>{m.decision.text[lang]}</p></div>
          <div className="pair">{part(m.planted)}<div data-r="wipe"><Photo photo={sitePhoto("planting")} alt={m.planted.photo[lang]} sizes="(min-width: 960px) 29vw, (min-width: 720px) 44vw, 90vw" /></div></div>
          <div>
            <h3>{m.results.title[lang]}</h3>
            <table className="bars">
              <caption>{m.results.caption[lang]}</caption>
              <tbody>
                {m.results.rows.map(({ place, n }) => (
                  <tr key={place.en}><th scope="row">{place[lang]}</th><td><i aria-hidden="true" style={{ width: `${(n / most) * 100}%` }} /></td><td>{num(n, lang)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          {part(m.next)}
        </div>
      </div>
      {/* each stop covers the previous one from below; the list keeps its place and marks the current stop */}
      <ol className="route">
        {m.stops.map((s, i) => (
          <li key={s.photo}>
            <Photo photo={sitePhoto(s.photo)} alt="" sizes="(min-width: 860px) 70vw, 100vw" />
            <div>
              <ul aria-hidden="true">{m.stops.map((x, j) => <li key={x.photo} data-at={j === i ? "now" : j < i ? "past" : undefined}>{x.place[lang]}</li>)}</ul>
              <h3>{s.place[lang]}</h3>
              <p>{s.text[lang]}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Environment({ lang }: { lang: Lang }) {
  const { season, south, field } = gharsa;
  return (
    <>
      <Head lang={lang} page="environment" parts={[season, south, field].map((s) => ({ id: s.id, title: s.title[lang] }))}>
        <Photo photo={missionTeam} alt={missionTeam[lang] ?? ""} sizes="(min-width: 860px) 44vw, 90vw" eager />
      </Head>
      <section className="season" id={season.id}>
        <h2>{season.title[lang]}</h2>
        <p>{season.text[lang]}</p>
        <Trees count={gharsa.count} label={`${num(gharsa.count, lang)} ${gharsa.countLabel[lang]}`} />
        <p className="total"><b>{num(gharsa.count, lang)}</b> {gharsa.countLabel[lang]}</p>
        <div className="seasons">
          <div>
            <h3>{gharsa.firstSeason[lang]}</h3>
            <dl className="stats">
              {gharsa.stats.map((s) => <div key={s.n}><dt>{s.label[lang]}</dt><dd className="big">{num(s.n, lang)}{s.plus && "+"}</dd></div>)}
            </dl>
          </div>
          <div>
            <h3>{gharsa.secondSeason.title[lang]}</h3>
            <dl className="stats">
              <div><dt>{gharsa.secondSeason.label[lang]}</dt><dd className="big">{num(gharsa.secondSeason.n, lang)}</dd></div>
            </dl>
          </div>
        </div>
        <a className="button" href={links.gharsa} {...out} data-track="Gharsa website">{gharsa.link[lang]}</a>
      </section>
      <Mission lang={lang} />
      <Topic id={field.id} title={field.title[lang]}><Gallery lang={lang} /></Topic>
    </>
  );
}

function Projects({ lang }: { lang: Lang }) {
  return (
    <>
      <Head lang={lang} page="projects" parts={projects.map((p) => ({ id: p.id, title: p.name[lang] }))} />
      {projects.map((p, i) => (
        <section className={i === 1 ? "project tint" : "project"} key={p.id} id={p.id} style={{ "--mark": p.mark } as CSSProperties}>
          <div>
            <h2>{p.name[lang]}</h2>
            <p className="about">{p.text[lang]}</p>
            <dl>
              <dt>{projectLabels.problem[lang]}</dt><dd>{p.problem[lang]}</dd>
              <dt>{projectLabels.role[lang]}</dt><dd>{p.role[lang]}</dd>
              <dt>{projectLabels.does[lang]}</dt><dd><ul className="list">{p.points.map((x) => <li key={x.en}>{x[lang]}</li>)}</ul></dd>
            </dl>
            <a className="button" href={p.url} {...out} aria-label={`${ui.visit[lang]}: ${p.name[lang]}`} data-track={`Project: ${p.name.en}`}>{ui.visit[lang]}</a>
          </div>
          <a className="screen" data-r="" href={p.url} {...out} tabIndex={-1} aria-hidden="true"><Photo photo={sitePhoto(p.photo)} alt="" sizes="(min-width: 860px) 56vw, 92vw" /></a>
        </section>
      ))}
    </>
  );
}

function Experience({ lang }: { lang: Lang }) {
  return (
    <>
      <Head lang={lang} page="experience" parts={jobs.map((g) => ({ id: g.id, title: g.title[lang] }))}>
        <Photo photo={sitePhoto("speaking")} alt={speaking[lang]} sizes="(min-width: 860px) 44vw, 90vw" eager />
      </Head>
      {jobs.map((g) => (
        <Topic key={g.id} id={g.id} title={g.title[lang]} tint={g.id === "community"}>
          <div className="path">
            <Stem />
            <ol>
              {g.items.map((j) => (
                <li key={j.role.en} data-r="">
                  <Sprout />
                  <p className="when">{j.when[lang]}</p>
                  <h3>{j.role[lang]}</h3>
                  <p className="org">{j.org[lang]}</p>
                  <ul className="list">{j.points.map((x) => <li key={x.en}>{x[lang]}</li>)}</ul>
                  {j.gharsa && <a className="more" href={href(lang, "environment")}>{gharsaLink[lang]}</a>}
                  {j.photo && <figure><Photo photo={j.photo === "youthDay" ? youthDay : sitePhoto(j.photo)} alt="" sizes="(min-width: 960px) 40vw, 84vw" /><figcaption>{(j.caption ?? (youthDay as Partial<T>))[lang]}</figcaption></figure>}
                </li>
              ))}
            </ol>
          </div>
        </Topic>
      ))}
    </>
  );
}

const species = (text: string) => text.split("*").map((x, i) => (i % 2 ? <i key={x} lang="la">{x}</i> : x));

function Education({ lang }: { lang: Lang }) {
  return (
    <>
      <Head lang={lang} page="education" parts={study.map((s) => ({ id: s.id, title: s.title[lang] }))}>
        <div className="fact"><p className="big">{study[0].rows[0].what[lang]}</p><p>{study[0].rows[0].note?.[lang]}</p></div>
      </Head>
      {study.map((s) => (
        <Topic key={s.id} id={s.id} title={s.title[lang]} tint={s.id === "training"}>
          <dl className="study">{s.rows.map((r) => <div key={r.what.en}><dt>{r.when[lang]}</dt><dd><strong>{r.what[lang]}</strong>{r.note && <span>{r.note[lang]}</span>}{r === study[0].rows[0] && (
            <div className="research"><h3>{research.title[lang]}</h3><p>{species(research.text[lang])}</p><p className="status">{research.status[lang]}</p></div>
          )}</dd></div>)}</dl>
          {s.id === "training" && <figure className="proof"><div data-r="wipe"><Photo photo={sitePhoto("certificate")} alt="" sizes="(min-width: 980px) 58vw, 92vw" /></div><figcaption>{certificate[lang]}</figcaption></figure>}
        </Topic>
      ))}
    </>
  );
}

const views = { home: Home, environment: Environment, projects: Projects, experience: Experience, education: Education };

export function Page({ lang, page }: { lang: Lang; page: PageId }) {
  const View = views[page];
  const next = page === "home" ? undefined : slugs[slugs.indexOf(page) + 1];
  const line = (name: string, label: T, value: string, to: string, ext = true) => (
    <li><a href={to} data-track={name} {...(ext && out)}><span>{label[lang]}</span><strong><bdi dir="ltr">{value}</bdi></strong></a></li>
  );
  return (
    <>
      <Nav lang={lang} page={page} />
      <main id="main"><View lang={lang} /></main>
      {next && <a className="next" href={href(lang, next)}><span>{ui.nextPage[lang]}</span><strong>{pages[next].nav[lang]}</strong></a>}
      <footer className="contact" id="contact">
        <Photo photo={sitePhoto("dusk")} alt="" sizes="max(100vw, 80vh)" />
        <div>
          <h2>{contact.title[lang]}</h2>
          <p>{contact.body[lang]}</p>
          <ul>
            {line("Email", contact.email, links.email, `mailto:${links.email}`, false)}
            {line("LinkedIn", contact.linkedin, "in/islam-hamdan", links.linkedin)}
            {line("WhatsApp", contact.whatsapp, "+218 91 406 1363", links.whatsapp)}
          </ul>
          {analytics.websiteId && <p className="counted">{ui.counted[lang]}</p>}
        </div>
      </footer>
      <Reveals />
    </>
  );
}
