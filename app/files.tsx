"use client";

import { FileText, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { capabilities, otherBuilds, projects, stacks } from "./data";

const label = "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground";
const pad = (n: number) => String(n + 1).padStart(2, "0");

// Shared "personnel file" frame: REC header, bracketed title, colour strip. Animation lives in globals.css (.file-modal).
function FileModal({ trigger, tag, title, children }: {
  trigger: React.ReactNode; tag: string; title: string; children: React.ReactNode;
}) {
  return (
    <Dialog>
      {/* after:inset-0 stretches the hit area over the whole card (.panel is position: relative). */}
      <DialogTrigger render={<Button variant="outline" size="sm" className="card-trigger cursor-pointer gap-1.5 after:absolute after:inset-0" />}>
        {trigger}
      </DialogTrigger>
      <DialogContent className="file-modal brackets max-h-[88svh] gap-0 overflow-y-auto rounded-none border border-border bg-card p-0 shadow-none ring-0 sm:max-w-3xl">
        <div className="m-stagger p-6 sm:p-9">
          <p className={`${label} flex items-center gap-2`}>
            <span className="rec-dot size-1.5 bg-[#ff3d9a]" aria-hidden />[ File ] {tag}
          </p>
          <DialogTitle className="mt-4 pr-8 font-display text-2xl leading-tight font-extrabold font-stretch-semi-expanded sm:text-4xl">
            <span className="font-light text-muted-foreground">[ </span>{title}<span className="font-light text-muted-foreground"> ]</span>
          </DialogTitle>
          <div className="strip mt-3 h-1 max-w-xs" aria-hidden />
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProjectFile({ id }: { id: string }) {
  const p = projects.find((x) => x.id === id)!;
  const usedIn = stacks.filter((s) => s.used.includes(id)).map((s) => s.title);
  const roles = capabilities.filter((c) => c.evidence.includes(id)).map((c) => c.role);

  return (
    <FileModal trigger={<><FileText strokeWidth={1.5} />Open file</>} tag={`${id.toUpperCase()} · ${p.year}`} title={p.name}>
      <DialogDescription className="mt-6 text-base leading-relaxed text-muted-foreground">{p.text}</DialogDescription>

      <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_230px]">
        <div>
          <p className={label}>Highlights</p>
          <ol className="mt-3 space-y-3">
            {p.highlights.map((h, i) => (
              <li key={h} className="grid grid-cols-[2.25rem_1fr] border-b border-border pb-3 text-[15px] last:border-0">
                <span className="font-mono text-xs text-accent">{pad(i)}</span>{h}
              </li>
            ))}
          </ol>
        </div>
        <dl className="brackets h-fit space-y-4 border border-border bg-background/40 p-4 text-sm">
          {usedIn.length > 0 && <div><dt className={label}>Stack</dt><dd className="mt-1">{usedIn.join(", ")}</dd></div>}
          {roles.length > 0 && <div><dt className={label}>Evidence for</dt><dd className="mt-1">{roles.join(", ")}</dd></div>}
          {p.team && <div><dt className={label}>Team</dt><dd className="mt-1">{p.team}</dd></div>}
          <div>
            <dt className={label}>Tags</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {p.tags.map((t) => <Badge key={t} variant="outline" className="rounded-none font-mono text-[11px]">{t}</Badge>)}
            </dd>
          </div>
        </dl>
      </div>

    </FileModal>
  );
}

export function StackFile({ i }: { i: number }) {
  const s = stacks[i];
  return (
    <FileModal trigger={<><Layers strokeWidth={1.5} />Details</>} tag={`STK-${pad(i)} · Loadout`} title={s.title}>
      <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-base">
        {s.formula.map((f, j) => (
          <span key={f} className="inline-flex items-center gap-2 whitespace-nowrap">
            {j > 0 && <span className="bg-accent px-1.5 text-accent-foreground" aria-hidden>+</span>}
            <span className="border border-border px-2 py-1">{f}</span>
          </span>
        ))}
      </p>

      <p className={`${label} mt-8`}>Field deployments</p>
      <ul className="mt-3 space-y-4">
        {s.used.map((id) => {
          const p = projects.find((x) => x.id === id);
          const b = otherBuilds.find((x) => x.id === id);
          return (
            <li key={id} className="brackets border border-border bg-background/40 p-5">
              <p className={label}>{id.toUpperCase()}{p && ` · ${p.year}`}{b && ` · ${b.tech}`}</p>
              <p className="mt-1 text-lg font-semibold">{p?.name ?? b?.name}</p>
              {p && <p className="mt-2 leading-relaxed text-muted-foreground">{p.text}</p>}
            </li>
          );
        })}
      </ul>
    </FileModal>
  );
}
