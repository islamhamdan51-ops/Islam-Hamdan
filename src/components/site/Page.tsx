import type { ReactNode } from "react";
import { blue, certificate, contact, gharsa, home, href, jobs, links, num, pages, projects, slugs, stops, study, ui, type Lang, type PageId, type T } from "@/data/site";
import { Gallery } from "./Gallery";
import { Hose, Open, Reveals } from "./Motion";
import { Nav } from "./Nav";
import { base, Photo, sitePhoto } from "./Photo";
import { Sprout } from "./Sprout";
import { Count, Trees } from "./Trees";

const out = { target: "_blank", rel: "noreferrer" };

/** Every page opens the same way: a full band with its name, one sentence, and what is on it. */
function Head({ lang, page, parts, children }: { lang: Lang; page: PageId; parts: { id: string; title: string }[]; children?: ReactNode }) {
  return (
    <header className={`head head-${page}`}>
      {children}
      <div className="head-in">
        <h1>{pages[page].title[lang]}</h1>
        <p>{pages[page].intro[lang]}</p>
        <nav aria-label={ui.onPage[lang]}>
          <span>{ui.onPage[lang]}</span>
          {parts.map((p) => <a key={p.id} href={`#${p.id}`}>{p.title}</a>)}
        </nav>
      </div>
    </header>
  );
}

/** A topic. On wide screens its title stays beside the content until the topic ends. */
function Topic({ id, title, note, children }: { id: string; title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="topic" id={id}>
      <div className="topic-name"><h2>{title}</h2>{note}</div>
      <div>{children}</div>
    </section>
  );
}

function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1 aria-label="Islam Hamdan"><span aria-hidden="true"><b>Islam</b></span><span aria-hidden="true"><b>Hamdan</b></span></h1>
          <p className="lead">{home.lead[lang]}</p>
          <div className="actions">
            <a className="button" href={href(lang, "environment")}>{home.cta[lang]}</a>
            <a className="button line" href={base + links.cv} download>{ui.cv[lang]}</a>
          </div>
          <p className="now">{home.now[lang]}</p>
        </div>
        <div className="hero-photo"><Photo photo={sitePhoto("portrait")} alt={home.portrait[lang]} sizes="(min-width: 860px) max(44vw, 80vh), 100vw" eager /></div>
        <div className="row" aria-hidden="true">
          <svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path pathLength={1} d="M0 26C160 8 300 34 470 22S800 10 930 24s190 8 270 0" /></svg>
          <Sprout /><Sprout /><Sprout /><Sprout />
        </div>
      </section>
      <Topic id="what-i-do" title={home.doTitle[lang]}>
        <ol className="does">
          {home.does.map((d) => (
            <li key={d.photo}>
              <figure data-r="wipe"><Photo photo={sitePhoto(d.photo)} alt="" sizes="(min-width: 980px) 58vw, 92vw" /></figure>
              <h3>{d.title[lang]}</h3>
              <p>{d.text[lang]}</p>
            </li>
          ))}
        </ol>
      </Topic>
      <Topic id="explore" title={home.exploreTitle[lang]}>
        <ul className="doors">
          {slugs.slice(1).map((s) => (
            <li key={s}><a className={`door-${s}`} href={href(lang, s)}><strong>{pages[s].nav[lang]}</strong><span>{pages[s].intro[lang]}</span></a></li>
          ))}
        </ul>
      </Topic>
    </>
  );
}

function Environment({ lang }: { lang: Lang }) {
  const { season, south, field } = gharsa;
  return (
    <>
      <Head lang={lang} page="environment" parts={[season, south, field].map((s) => ({ id: s.id, title: s.title[lang] }))} />
      <section className="season" id={season.id}>
        <h2>{season.title[lang]}</h2>
        <p>{season.text[lang]}</p>
        <Trees count={gharsa.count} label={`${num(gharsa.count, lang)} ${gharsa.countLabel[lang]}`} />
        <p className="total"><b><Count n={gharsa.count} lang={lang} /></b> {gharsa.countLabel[lang]}</p>
        <h3>{gharsa.firstSeason[lang]}</h3>
        <dl className="stats">
          {gharsa.stats.map((s) => <div key={s.n}><dd><Count n={s.n} plus={s.plus} lang={lang} /></dd><dt>{s.label[lang]}</dt></div>)}
        </dl>
        <h3>{gharsa.secondSeason.title[lang]}</h3>
        <dl className="stats">
          <div><dd><Count n={gharsa.secondSeason.n} lang={lang} /></dd><dt>{gharsa.secondSeason.label[lang]}</dt></div>
        </dl>
        <a className="button" href={links.gharsa} {...out}>{gharsa.link[lang]}</a>
      </section>
      <section className="south" id={south.id}>
        <Open photo={<Photo photo={sitePhoto("desert")} alt={south.photo[lang]} sizes="max(100vw, 150vh)" />}>
          <h2>{south.title[lang]}</h2>
          <p>{south.text[lang]}</p>
        </Open>
        {/* each stop covers the previous one from below; the list keeps its place and marks the current stop */}
        <ol className="route">
          {stops.map((s, i) => (
            <li key={s.photo}>
              <Photo photo={sitePhoto(s.photo)} alt="" sizes="(min-width: 860px) 70vw, 100vw" />
              <div>
                <ul aria-hidden="true">{stops.map((x, j) => <li key={x.photo} data-at={j === i ? "now" : j < i ? "past" : undefined}>{x.place[lang]}</li>)}</ul>
                <h3>{s.place[lang]}</h3>
                <p>{s.text[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <Topic id={field.id} title={field.title[lang]}><Gallery lang={lang} /></Topic>
    </>
  );
}

const wave = "M0 40C120 10 240 10 360 40s240 30 360 0 240-30 360 0 240 30 360 0V120H0Z";
function BlueHorizon({ lang }: { lang: Lang }) {
  return (
    <>
      <header className="blue-head">
        <h1><img src={`${base}/brand/blue-horizon.svg`} alt="Blue Horizon" width={522} height={338} /></h1>
        <p>{pages["blue-horizon"].intro[lang]}</p>
      </header>
      <section className="sea" id={blue.id}>
        <div className="waves" aria-hidden="true">{[0, 1, 2].map((i) => <svg key={i} viewBox="0 0 1440 120" preserveAspectRatio="none"><path d={wave} /></svg>)}</div>
        <div className="school" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <svg key={i} viewBox="0 0 60 24"><path d="M2 12C14 0 34 0 46 12 34 24 14 24 2 12ZM43 12l14-10-4 10 4 10Z" /></svg>)}</div>
        <div className="sea-in">
          <h2>{blue.title[lang]}</h2>
          <ul>{blue.items.map((x) => <li key={x.title.en} data-r=""><h3>{x.title[lang]}</h3><p>{x.text[lang]}</p></li>)}</ul>
        </div>
      </section>
    </>
  );
}

function Projects({ lang }: { lang: Lang }) {
  return (
    <>
      <Head lang={lang} page="projects" parts={projects.map((p) => ({ id: p.id, title: p.name }))} />
      {projects.map((p) => (
        <section className="project" key={p.id} id={p.id} style={{ backgroundColor: p.tint }}>
          <div>
            <h2>{p.name}</h2>
            <p className="role">{p.role[lang]}</p>
            <p>{p.text[lang]}</p>
            <ul>{p.points.map((x) => <li key={x.en}>{x[lang]}</li>)}</ul>
            <a className="button" href={p.url} {...out} aria-label={`${ui.visit[lang]}: ${p.name}`}>{ui.visit[lang]}</a>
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
      <Head lang={lang} page="experience" parts={jobs.map((g) => ({ id: g.id, title: g.title[lang] }))} />
      {jobs.map((g) => (
        <Topic key={g.id} id={g.id} title={g.title[lang]}>
          <div className="path">
            <Hose />
            <ol>
              {g.items.map((j) => (
                <li key={j.role.en} data-r="">
                  <Sprout />
                  <p className="when">{j.when[lang]}</p>
                  <h3>{j.role[lang]}</h3>
                  <p className="org">{j.org[lang]}</p>
                  <p>{j.text[lang]}</p>
                  {j.award && <figure><Photo photo={sitePhoto("award")} alt="" sizes="(min-width: 980px) 48vw, 84vw" /><figcaption>{j.award[lang]}</figcaption></figure>}
                </li>
              ))}
            </ol>
          </div>
        </Topic>
      ))}
    </>
  );
}

function Education({ lang }: { lang: Lang }) {
  return (
    <>
      <Head lang={lang} page="education" parts={study.map((s) => ({ id: s.id, title: s.title[lang] }))} />
      {study.map((s) => (
        <Topic key={s.id} id={s.id} title={s.title[lang]}>
          <dl className="study">{s.rows.map((r) => <div key={r.what.en}><dt>{r.when[lang]}</dt><dd><strong>{r.what[lang]}</strong>{r.note && <span>{r.note[lang]}</span>}</dd></div>)}</dl>
          {s.id === "training" && <figure className="proof" data-r="wipe"><Photo photo={sitePhoto("certificate")} alt="" sizes="(min-width: 980px) 58vw, 92vw" /><figcaption>{certificate[lang]}</figcaption></figure>}
        </Topic>
      ))}
    </>
  );
}

const views = { home: Home, environment: Environment, "blue-horizon": BlueHorizon, projects: Projects, experience: Experience, education: Education };

export function Page({ lang, page }: { lang: Lang; page: PageId }) {
  const View = views[page];
  const next = page === "home" ? undefined : slugs[slugs.indexOf(page) + 1];
  const line = (label: T | string, value: string, to: string, ext = true) => (
    <li><a href={to} {...(ext && out)}><span>{typeof label === "string" ? label : label[lang]}</span><strong>{value}</strong></a></li>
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
            {line(contact.email, links.email, `mailto:${links.email}`, false)}
            {line("LinkedIn", "in/islam-hamdan", links.linkedin)}
            {line("WhatsApp", "+218 91 406 1363", links.whatsapp)}
          </ul>
        </div>
      </footer>
      <Reveals />
    </>
  );
}
