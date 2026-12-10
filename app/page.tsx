import { cn } from "cn";
import { ArrowUpRight, ClipboardList, CodeXml, Network, SquareTerminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  capabilities, contact, credentials, experience, otherBuilds, projectName, projects, roles, sections, stacks,
} from "./data";
import { Decode } from "./decode";
import { ProjectFile, StackFile } from "./files";
import { Shell } from "./shell";

const label = "font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground";
const pad = (n: number) => String(n + 1).padStart(2, "0");

function Ref({ item }: { item: string }) {
  return item.startsWith("prj-")
    ? <a className="relative z-10 underline decoration-accent decoration-2 underline-offset-4 hover:text-foreground" href={`#${item}`}>{projectName(item)}</a>
    : <span>{item}</span>;
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="relative z-10 inline-flex items-center gap-1 font-medium hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4">
      {children}<ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden />
    </a>
  );
}

// Key/value tag: solid key block + muted value block.
function Chip({ k, v, i = 0 }: { k: string; v: string; i?: number }) {
  return (
    <span className="chip inline-flex text-xs" style={{ "--i": i } as React.CSSProperties}>
      <span className="bg-foreground px-2 py-1 font-semibold text-background">{k}</span>
      <span className="bg-muted px-2 py-1">{v}</span>
    </span>
  );
}

function Section({ i, children }: { i: number; children: React.ReactNode }) {
  const { id, code, mono, title, Icon } = sections[i];
  return (
    <section id={id} className="scroll-mt-12 pt-24">
      <header className="sec-head relative mb-8 flex flex-wrap items-end gap-x-4 gap-y-3 border-b border-border pb-4">
        <span className="sec-icon grid size-11 shrink-0 place-items-center bg-foreground text-background">
          <Icon className="size-5" strokeWidth={1.5} aria-hidden />
        </span>
        <div>
          <p className={label}>Sec.{code} / {mono}</p>
          <h2 className="font-display text-2xl leading-tight font-extrabold font-stretch-expanded uppercase sm:text-3xl"><Decode text={title} /></h2>
        </div>
        <div className="ml-auto flex items-center gap-3 font-mono text-xs text-muted-foreground" aria-hidden>
          <span className="flex gap-1">
            {sections.map((s, j) => <span key={s.id} className={`h-1 w-4 ${j === i ? "seg-on bg-accent" : "bg-border"}`} />)}
          </span>
          <span><span className="text-accent">{code}</span> / {pad(sections.length - 1)}</span>
        </div>
      </header>
      {children}
    </section>
  );
}

function Hud() {
  return (
    <svg viewBox="0 0 200 200" className="size-72 text-foreground 2xl:size-96" aria-hidden>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeOpacity=".35" strokeDasharray="1 4.03"
        className="origin-center animate-[spin_90s_linear_infinite_reverse] [transform-box:fill-box]" />
      <g className="sweep">
        <path d="M100 100 L100 16" stroke="currentColor" strokeOpacity=".5" />
        <path d="M100 100 L100 16 A84 84 0 0 1 142 27.2 Z" fill="var(--accent)" fillOpacity=".35" />
      </g>
      <circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="140 30 12 30 60 256"
        className="origin-center animate-[spin_40s_linear_infinite] [transform-box:fill-box]" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeOpacity=".15" />
      <path d="M100 4v14M100 182v14M4 100h14M182 100h14" stroke="currentColor" strokeWidth="1.5" />
      <text x="100" y="112" textAnchor="middle" fill="currentColor" className="hud-core font-display font-extrabold font-stretch-expanded" fontSize="34">JM</text>
    </svg>
  );
}

const panel = "panel brackets rounded-none border border-border shadow-none ring-0";
const roleIcons = [CodeXml, Network, SquareTerminal, ClipboardList];

// Tools a role has actually used: tags of the projects cited as its evidence.
const toolkit = (evidence: string[]) => [...new Set(evidence.flatMap((e) =>
  projects.find((p) => p.id === e)?.tags ?? otherBuilds.find((b) => b.id === e)?.tech.split(" · ") ?? []))].slice(0, 6);

const stats: [number, string][] = [
  [projects.length + otherBuilds.length, "Field records"],
  [stacks.length, "Loadouts"],
  [credentials.length, "Clearances"],
  [experience.reduce((n, e) => n + e.roles.length, 0), "Roles held"],
];

// Number counts up from 00 as it scrolls in (CSS @property); the real value is in the sr-only span.
function Count({ n }: { n: number }) {
  return <><span className="count" style={{ "--to": n } as React.CSSProperties} aria-hidden /><span className="sr-only">{n}</span></>;
}

// Hex emblem drawn per credential until a real badge image is added (data.ts → image).
function Emblem({ code, year, cert }: { code: string; year: string; cert: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className="emblem size-20 shrink-0 text-foreground" aria-hidden>
      <polygon points="50,2 92,26 92,74 50,98 8,74 8,26" fill="none" stroke="currentColor" strokeOpacity=".3" strokeDasharray="2 3" />
      <polygon className="emblem-ring" pathLength={100} points="50,9 86,30 86,70 50,91 14,70 14,30" fill="none" stroke="currentColor" strokeWidth={cert ? 3 : 1.5} />
      <polygon points="50,17 79,34 79,66 50,83 21,66 21,34" fill="currentColor" />
      {cert && <path d="M38 27 L50 21 L62 27" fill="none" stroke="var(--card)" strokeWidth="2" />}
      <text x="50" y="53" textAnchor="middle" fill="var(--card)" fontSize="13" fontWeight="600" className="font-mono">{code}</text>
      <text x="50" y="67" textAnchor="middle" fill="var(--card)" fontSize="8" className="font-mono" opacity=".75">{year}</text>
    </svg>
  );
}

export default function Home() {
  return (
    <Shell>
      <div className="scroll-progress" aria-hidden />
      <div className="boot" aria-hidden>
        <div className="w-64 font-mono text-[11px] tracking-[0.2em] uppercase">
          <p className="flex justify-between"><span>JLM // Operator dossier</span><span className="rec-dot">_</span></p>
          <div className="mt-3 h-0.5 bg-border"><div className="boot-bar h-full bg-foreground" /></div>
          <p className="mt-3 text-muted-foreground">Loading personnel file</p>
        </div>
      </div>
      <div id="top" className="pb-24">
        {/* Profile: light "personnel file" panel */}
        <header className="light relative isolate flex min-h-[calc(100svh-3rem)] items-center overflow-hidden bg-background text-foreground">
          <span className="watermark parallax pointer-events-none absolute -top-4 right-0 -z-10 font-display text-[clamp(9rem,28vw,24rem)] leading-none font-black font-stretch-expanded select-none" aria-hidden>
            JLM
          </span>
          <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-5 pt-12 pb-24 sm:px-8 lg:grid-cols-[1fr_auto] lg:px-12">
            <div className="rise min-w-0">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                <span className="inline-flex items-center gap-1.5"><span className="rec-dot size-1.5 bg-[#ff3d9a]" aria-hidden /><span className="text-muted-foreground">[</span> REC <span className="text-muted-foreground">]</span></span>
                <span className="text-muted-foreground">Personnel file · JLM-2026</span>
              </div>
              <div className="mt-2 h-0.5 max-w-sm bg-border"><div className="boot-fill h-full w-1/3 bg-foreground" /></div>

              <h1 className="wipe mt-10 font-display text-[clamp(2.1rem,5.2vw,3.9rem)] leading-[1.05] font-extrabold font-stretch-semi-expanded">
                <span className="font-light text-muted-foreground">[ </span>Jonathan Lance <span className="whitespace-nowrap">S. Mayo<span className="font-light text-muted-foreground"> ]</span></span>
              </h1>
              <div className="strip mt-4 h-1 max-w-md" aria-hidden />

              <div className="mt-6 flex flex-wrap gap-2">
                {roles.map((r, i) => <Chip key={r} i={i} k={`R-${pad(i)}`} v={r} />)}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <Chip i={4} k="Status" v="System Integrator intern · TESDA XI" />
                <Chip i={5} k="Program" v="BS Information Systems" />
                <Chip i={6} k="Base" v="Davao City, PH" />
              </div>

              <blockquote className="mt-8 max-w-prose border-l-[3px] border-accent pl-4 text-lg font-medium">
                &ldquo;I take messy real-world processes and turn them into systems people actually use.&rdquo;
              </blockquote>
              <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
                Information Systems student at Mapúa Malayan Colleges Mindanao, working from the requirements
                document to the deployed app. Three years in student leadership, most recently President of the
                Information Systems Student Association (15 officers, 100+ members). AWS Certified AI Practitioner;
                uses AI coding tools daily while keeping codebases small and readable.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#work" className={buttonVariants({ size: "lg" })}>View selected work</a>
                <a href="mailto:jlmayo@mcm.edu.ph" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-foreground")}>Get in touch</a>
              </div>
              <div className="mt-5 flex gap-5 text-sm lg:hidden">
                {contact.map(([k, href]) => <Ext key={k} href={href}>{k}</Ext>)}
              </div>
            </div>

            <div className="hidden flex-col items-center gap-6 lg:flex">
              <Hud />
              <div className="flex gap-5 text-sm">
                {contact.map(([k, href]) => <Ext key={k} href={href}>{k}</Ext>)}
              </div>
            </div>
          </div>
          <a href="#capabilities" className="scroll-cue absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase hover:text-foreground sm:flex">
            Scroll<span className="cue-line h-10 w-px bg-foreground" aria-hidden />
          </a>
        </header>

        {/* Signal band */}
        <div className="flex items-stretch bg-accent text-accent-foreground">
          <span className="hatch hidden w-36 shrink-0 sm:block" aria-hidden />
          <div className="px-5 py-4 sm:px-8">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase">Jonathan Lance S. Mayo / Portfolio</p>
            <p className="font-display text-2xl leading-tight font-extrabold font-stretch-expanded uppercase"><Decode text="Operator dossier" ms={900} /></p>
          </div>
          <span className="ml-auto hidden self-center pr-8 font-mono text-xs sm:block">SYS.2026 // 06 SEC</span>
        </div>

        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        <Section i={0}>
          <dl className="reveal mb-4 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
            {stats.map(([n, l]) => (
              <div key={l} className="bg-card p-4 sm:p-5">
                <dt className={label}>{l}</dt>
                <dd className="mt-1 font-display text-4xl font-extrabold font-stretch-expanded"><Count n={n} /></dd>
              </div>
            ))}
          </dl>
          <ul className="grid gap-4 md:grid-cols-2">
            {capabilities.map((c, i) => {
              const Icon = roleIcons[i];
              const tools = toolkit(c.evidence);
              return (
                <li key={c.role} className={`${panel} reveal flex flex-col gap-5 bg-card p-5 sm:p-6`}>
                  <span className="watermark pointer-events-none absolute -right-2 -bottom-6 font-display text-[7rem] leading-none font-black select-none" aria-hidden>{pad(i)}</span>
                  <div className="flex items-start gap-4">
                    <span className="role-icon grid size-12 shrink-0 place-items-center bg-foreground text-background">
                      <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                    </span>
                    <div>
                      <p className={label}>R-{pad(i)} / Role</p>
                      <h3 className="font-display text-xl leading-tight font-extrabold font-stretch-semi-expanded uppercase">{c.role}</h3>
                    </div>
                  </div>
                  <p className="text-lg leading-snug">{c.scope}</p>
                  <div className="relative grid gap-5 border-t border-border pt-4 sm:grid-cols-2">
                    <div>
                      <p className={label}>Evidence</p>
                      <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                        {c.evidence.map((e) => (
                          <li key={e} className="flex gap-2"><span className="mt-2 size-1 shrink-0 bg-foreground" aria-hidden /><Ref item={e} /></li>
                        ))}
                      </ul>
                    </div>
                    {tools.length > 0 && (
                      <div>
                        <p className={label}>Toolkit</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {tools.map((t) => <Badge key={t} variant="outline" className="rounded-none font-mono text-[11px]">{t}</Badge>)}
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section i={1}>
          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {projects.map((p) => (
              <Card key={p.id} id={p.id} className={`${panel} is-link reveal scroll-mt-20`}>
                <CardHeader>
                  <p className={label}>{p.id.toUpperCase()} · {p.year}</p>
                  <CardTitle className="text-xl font-semibold">{p.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="leading-relaxed text-muted-foreground">{p.text}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => <Badge key={t} variant="outline" className="rounded-none font-mono text-[11px]">{t}</Badge>)}
                  </div>
                </CardContent>
                <CardFooter className="mt-auto justify-end">
                  <ProjectFile id={p.id} />
                </CardFooter>
              </Card>
            ))}
          </div>

          <h3 className={`${label} mt-12 mb-3`}>Other builds</h3>
          <ul className="border-t border-border">
            {otherBuilds.map((b) => (
              <li key={b.id} id={b.id} className="reveal grid scroll-mt-20 grid-cols-[64px_1fr] gap-x-4 gap-y-1 border-b border-border py-3 sm:grid-cols-[64px_1fr_auto]">
                <span className="font-mono text-xs text-muted-foreground">{b.id.toUpperCase()}</span>
                <span>{b.name}</span>
                <span className="col-start-2 font-mono text-xs text-muted-foreground sm:col-start-3">{b.tech}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section i={2}>
          <p className={`${label} mb-4 flex items-center gap-3`}>
            Earliest <span className="h-px flex-1 bg-border" /> Latest
          </p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {stacks.map((s, i) => (
              <li key={s.title} className={`${panel} is-link reveal flex flex-col gap-4 bg-card p-5`}>
                <div>
                  <p className={label}>STK-{pad(i)}</p>
                  <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                </div>
                <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[13px]">
                  {s.formula.map((f, j) => (
                    <span key={f} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      {j > 0 && <span className="plus bg-accent px-1 text-accent-foreground" style={{ "--j": j } as React.CSSProperties} aria-hidden>+</span>}
                      {f}
                    </span>
                  ))}
                </p>
                <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-3 text-sm text-muted-foreground">
                  <p>
                    <span className={`${label} mr-2 text-[10px]`}>Used in</span>
                    {s.used.map((u, j) => <span key={u}>{j > 0 && ", "}<Ref item={u} /></span>)}
                  </p>
                  <StackFile i={i} />
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section i={3}>
          <ol className="space-y-4">
            {experience.map((e, i) => (
              <li key={e.org} className={`${panel} reveal grid gap-6 bg-card p-5 sm:grid-cols-[240px_1fr] sm:p-6`}>
                <div className="flex items-start gap-4 sm:flex-col">
                  <span className="chamfer grid h-12 min-w-16 shrink-0 place-items-center bg-foreground px-2 font-mono text-xs font-semibold tracking-wider text-background">{e.code}</span>
                  <div>
                    <p className="font-semibold leading-snug">{e.org}</p>
                    <p className={`${label} mt-1`}>{e.kind}</p>
                  </div>
                </div>
                <ol className="timeline relative">
                  {e.roles.map((r, j) => (
                    <li key={r.title} className="rung relative pb-6 pl-7 last:pb-0">
                      <span className={`absolute top-1.5 -left-[5px] size-3 ${i === 0 && j === 0 ? "pulse bg-accent outline-2 outline-foreground" : j === 0 ? "bg-foreground" : "border-2 border-foreground bg-card"}`} aria-hidden />
                      <p className={label}>{r.when}</p>
                      <p className="mt-1 text-lg font-semibold">{r.title}</p>
                      {r.note && <p className="text-muted-foreground">{r.note}</p>}
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ol>
        </Section>

        <Section i={4}>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {credentials.map((c) => {
              const cert = /Certified|MOS/.test(c.title);
              return (
              <li key={c.title} className={`${panel} reveal flex items-center gap-4 bg-card p-4`}>
                {c.image
                  ? <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/badges/${c.image}`} alt="" className="emblem size-20 shrink-0 object-contain" />
                  : <Emblem code={c.code} year={c.year} cert={cert} />}
                <div className="flex flex-col gap-1">
                  <p className={label}>{cert ? "Certification" : "Badge"}</p>
                  <p className="leading-snug font-medium">{c.title}</p>
                  <p className="text-sm text-muted-foreground">{c.issuer} · {c.year}</p>
                  {c.verify && <span className="mt-1 text-sm"><Ext href={c.verify}>Verify</Ext></span>}
                </div>
              </li>
              );
            })}
          </ul>
        </Section>

        <Section i={5}>
          <div className={`${panel} reveal flex flex-wrap items-baseline justify-between gap-2 bg-card p-5`}>
            <div>
              <p className="text-lg font-semibold">BS Information Systems</p>
              <p className="text-muted-foreground">Mapúa Malayan Colleges Mindanao</p>
            </div>
            <p className={label}>In progress</p>
          </div>
        </Section>

        <footer className={`${label} mt-24 flex flex-wrap justify-between gap-4 border-t border-border pt-6`}>
          <span>End of file · © 2026 Jonathan Lance S. Mayo</span>
          <a href="#top" className="hover:text-foreground">Back to top ↑</a>
        </footer>
        </div>
      </div>
    </Shell>
  );
}
