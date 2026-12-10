"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger, useSidebar,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { contact, sections } from "./data";
import { Decode } from "./decode";

const mono = "font-mono text-[10px] tracking-[0.2em] uppercase";

// Active = last section whose top has passed 45% of the viewport; re-checked on every scroll.
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = sections.map(({ id }) => document.getElementById(id)).filter((el) => el !== null);
    const onScroll = () => {
      const line = innerHeight * 0.45;
      let cur = "";
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      // At the very bottom the last section can't reach the line on tall screens: treat page end as last.
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = els.at(-1)?.id ?? cur;
      setActive(cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

function Nav({ active }: { active: string }) {
  const { isMobile, setOpenMobile } = useSidebar();
  const list = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ top: number; height: number } | null>(null);

  // Sliding indicator: follows the active item (and its size when the sidebar collapses).
  useLayoutEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const place = () => {
      const el = ul.querySelector("[data-active]")?.closest("li");
      setBar(el ? { top: el.offsetTop, height: el.offsetHeight } : null);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(ul);
    return () => ro.disconnect();
  }, [active]);

  return (
    <SidebarMenu ref={list} className="nav-in relative">
      <span aria-hidden className="nav-bar pointer-events-none absolute left-0 w-[3px] bg-sidebar-primary"
        style={bar ? { top: bar.top, height: bar.height } : { opacity: 0 }} />
      {sections.map(({ id, code, title, Icon }) => (
        <SidebarMenuItem key={id}>
          <SidebarMenuButton isActive={active === id} tooltip={title}
            render={<a href={`#${id}`} onClick={() => isMobile && setOpenMobile(false)} />}>
            <Icon strokeWidth={1.5} />
            <span>{title}</span>
            <span className="ml-auto font-mono text-[10px] text-sidebar-foreground/50">{code}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

// Feeds the panel spotlight (globals.css .panel::before) with the pointer position inside the panel.
function useSpotlight() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(".panel");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
}

export function Shell({ children }: { children: React.ReactNode }) {
  const active = useActiveSection();
  useSpotlight();
  const i = sections.findIndex((s) => s.id === active);
  const current = sections[i];

  return (
    <TooltipProvider>
      <SidebarProvider style={{ "--sidebar-width": "15rem", "--sidebar-width-icon": "3.25rem" } as React.CSSProperties}>
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <a href="#top" className="flex items-center gap-3 overflow-hidden p-1">
              <span className="chamfer grid size-9 shrink-0 place-items-center bg-sidebar-primary font-display text-[11px] font-extrabold font-stretch-expanded text-sidebar-primary-foreground">
                JM
              </span>
              <span className="leading-tight whitespace-nowrap transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0">
                <span className="block font-display text-sm font-extrabold font-stretch-expanded uppercase">J. L. Mayo</span>
                <span className={`${mono} block text-sidebar-foreground/60`}>Portfolio</span>
              </span>
            </a>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className={`${mono} text-sidebar-foreground/60`}>Sections</SidebarGroupLabel>
              <Nav active={active} />
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="group-data-[collapsible=icon]:hidden">
            <div className="flex flex-col gap-1 px-2 text-sm">
              {contact.map(([k, href]) => (
                <a key={k} href={href} className="inline-flex items-center gap-1 text-sidebar-foreground/70 hover:text-sidebar-foreground">
                  {k}<ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden />
                </a>
              ))}
            </div>
            <p className={`${mono} px-2 pt-2 text-sidebar-foreground/50`}>Davao, PH · 2026</p>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="min-w-0 bg-transparent">
          <header className="sticky top-0 z-30 flex h-12 shrink-0 items-center gap-3 border-b border-border bg-background px-3 sm:px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="h-4!" />
            <p className={`${mono} flex min-w-0 items-center gap-2 text-muted-foreground`}>
              <span className="hidden sm:inline">JLM</span>
              <span className="hidden sm:inline">/</span>
              <span className="truncate text-foreground">
                {current ? <>Sec.{current.code} / <Decode key={current.id} text={current.title} ms={450} /></> : "Personnel file"}
              </span>
            </p>
            <div className="ml-auto flex items-center gap-3 font-mono text-xs text-muted-foreground" aria-hidden>
              <span className="hidden gap-1 sm:flex">
                {sections.map((s, j) => (
                  <span key={s.id} className={`h-1 w-4 transition-colors duration-300 ${j <= i ? "bg-accent" : "bg-border"}`} />
                ))}
              </span>
              <span><span className="text-accent">{current ? current.code : "00"}</span> / {sections.length.toString().padStart(2, "0")}</span>
            </div>
          </header>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
