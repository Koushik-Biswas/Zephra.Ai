"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, Logo } from "./Icons";
import { ThemeSegment, ThemeToggle } from "./ThemeControls";
import { LINKS, NAV, type NavGroup, type NavItem } from "@/lib/content";

/* Deep-link data attributes understood by the page sections (stage, how-step, scenario). */
const dataAttrs = (it: NavItem) => ({
  ...(it.stage !== undefined ? { "data-stage": it.stage } : {}),
  ...(it.how !== undefined ? { "data-how": it.how } : {}),
  ...(it.sc !== undefined ? { "data-sc": it.sc } : {}),
});

function MegaPanel({ group, open }: { group: NavGroup; open: boolean }) {
  return (
    <div className={`mega${open ? " open" : ""}`} id={`mega-${group.id}`} role="region" aria-label={`${group.label} menu`}>
      <div className="mega-in">
        <div className={`mega-card cols-${group.columns.length}`}>
          {group.columns.map((col) => (
            <div className="mega-col" key={col.title}>
              <p className="mlabel mega-title">{col.title}</p>
              <ul className="mega-list">
                {col.items.map((it) => (
                  <li key={it.label}>
                    <a className="mega-item" href={it.href} {...dataAttrs(it)}>
                      <span className="tile"><Icon name={it.icon} /></span>
                      <span><b>{it.label}</b><small>{it.text}</small></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <a className="mega-feature" href={group.feature.href}>
            <span className="mlabel">{group.feature.tag}</span>
            <b>{group.feature.title}</b>
            <span>{group.feature.text}</span>
            <span className="mf-bars" aria-hidden="true"><i /><i /><i /></span>
            <span className="link">{group.feature.cta} <Icon name="arrow" className="fwd" /></span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeTimer = useRef(0);
  const hoverOpenedAt = useRef(0);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [drawerTop, setDrawerTop] = useState(68);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { setScrolled(window.scrollY > 4); ticking = false; });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openDrawer = useCallback((o: boolean) => {
    if (o && navRef.current) setDrawerTop(Math.max(0, navRef.current.getBoundingClientRect().bottom));
    setDrawer(o);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen((g) => { if (g) btnRefs.current[g]?.focus(); return null; });
      setDrawer((o) => { if (o) menuBtn.current?.focus(); return false; });
    };
    const onDown = (e: PointerEvent) => { if (linksRef.current && !linksRef.current.contains(e.target as Node)) setOpen(null); };
    const wide = matchMedia("(min-width: 1101px)");
    const onWide = () => { if (wide.matches) setDrawer(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      wide.removeEventListener("change", onWide);
    };
  }, []);
  useEffect(() => { document.body.classList.toggle("lock", drawer); }, [drawer]);

  const fineMouse = (e: React.PointerEvent) => e.pointerType === "mouse" && matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hoverOpen = (id: string) => (e: React.PointerEvent) => {
    if (!fineMouse(e)) return;
    clearTimeout(closeTimer.current);
    if (open !== id) { hoverOpenedAt.current = performance.now(); setOpen(id); }
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (!fineMouse(e)) return;
    clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 220);
  };

  const dismissAnnouncement = () => {
    document.documentElement.classList.add("no-ann");
    try { localStorage.setItem("zephra-ann", "0"); } catch {}
    document.querySelector<HTMLElement>(".wordmark")?.focus();
  };

  return (
    <>
      <div className="announce" role="region" aria-label="Announcement">
        <div className="wrap">
          <a href={LINKS.signup}>
            <span className="badge">Free</span>
            <span>Ad account assessment<span className="hide-sm"> — find wasted spend in 10–15 min · No campaign changes</span></span>
            <Icon name="arrow" />
          </a>
        </div>
        <button className="x" type="button" aria-label="Dismiss announcement" onClick={dismissAnnouncement}><Icon name="close" /></button>
      </div>

      <header className={`nav${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`} ref={navRef}>
        <div className="wrap nav-in">
          <a className="wordmark" href="/" aria-label="Zephra AI home"><Logo />zephra<em>AI</em></a>

          <nav className="nav-links" aria-label="Main navigation">
            <div className="dd-row" ref={linksRef}
              onBlur={(e) => { if (!linksRef.current?.contains(e.relatedTarget as Node)) setOpen(null); }}
              onClick={(e) => { if ((e.target as Element).closest(".mega a")) setOpen(null); }}>
              {NAV.map((g) => (
                <div className="dd" key={g.id} onPointerEnter={hoverOpen(g.id)} onPointerLeave={hoverClose}>
                  <button ref={(el) => { btnRefs.current[g.id] = el; }} type="button" aria-expanded={open === g.id} aria-controls={`mega-${g.id}`}
                    onClick={() => { if (open === g.id && performance.now() - hoverOpenedAt.current < 500) return; setOpen(open === g.id ? null : g.id); }}>
                    {g.label} <Icon name="chev" />
                  </button>
                  <MegaPanel group={g} open={open === g.id} />
                </div>
              ))}
            </div>
          </nav>

          <div className="nav-right">
            <ThemeToggle />
            <a className="nav-login" href={LINKS.signin}>Sign in</a>
            <a className="btn btn-primary btn-sm nav-cta" href={LINKS.demo}>Book a demo <Icon name="arrow" /></a>
            <button ref={menuBtn} className="icon-btn menu-btn" type="button" aria-expanded={drawer} aria-controls="drawer"
              aria-label={drawer ? "Close menu" : "Open menu"} onClick={() => openDrawer(!drawer)}>
              <span className="burger" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
        <i className="progress" aria-hidden="true" />
        <i className="nav-scrim" aria-hidden="true" />
      </header>

      <div className={`drawer${drawer ? " open" : ""}`} id="drawer" inert={!drawer} style={{ top: drawerTop }}
        onClick={(e) => { if ((e.target as Element).closest("a")) setDrawer(false); }}>
        <div className="wrap drawer-in">
          {NAV.map((g) => (
            <details className="d-group" key={g.id}>
              <summary>{g.label} <Icon name="chev" /></summary>
              <div className="d-sub">
                {g.columns.map((col) => (
                  <div key={col.title}>
                    <p className="mlabel d-title">{col.title}</p>
                    {col.items.map((it) => (
                      <a key={it.label} href={it.href} {...dataAttrs(it)}><span className="tile"><Icon name={it.icon} /></span>{it.label}</a>
                    ))}
                  </div>
                ))}
              </div>
            </details>
          ))}
          <a href={LINKS.signin}>Sign in <Icon name="arrow-ur" /></a>
          <div className="drawer-cta">
            <a className="btn btn-primary" href={LINKS.demo}>Book a demo <Icon name="arrow" /></a>
            <a className="btn btn-ghost" href={LINKS.signup}>Run a free assessment</a>
          </div>
          <div className="drawer-theme"><span className="mlabel">Theme</span><ThemeSegment /></div>
        </div>
      </div>
    </>
  );
}
