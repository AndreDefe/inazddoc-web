import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import clsx from "clsx";
import { NAV, type NavChild, type NavItem } from "@/data/nav";

function ContactIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function pathMatches(pathname: string, target: string) {
  if (target === "/" || target === "#") return pathname === "/";
  const base = target.replace(/\/$/, "");
  return (
    pathname === target ||
    pathname === base ||
    pathname.startsWith(`${base}/`)
  );
}

function isNavActive(pathname: string, item: NavItem) {
  if (item.path === "/") return pathname === "/";
  if (item.path === "#") {
    return item.children?.some((c) => pathMatches(pathname, c.path)) ?? false;
  }
  if (pathMatches(pathname, item.path)) return true;
  return (
    item.children?.some(
      (c) =>
        pathMatches(pathname, c.path) ||
        c.children?.some((g) => pathMatches(pathname, g.path)),
    ) ?? false
  );
}

function formatNavLabel(label: string) {
  const lower = label.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function navClass(active: boolean) {
  return clsx(
    "relative block whitespace-nowrap py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.08em] transition-colors duration-300",
    active ? "text-brand" : "text-[#111]/75 hover:text-brand",
  );
}

function DropdownMenu({ items }: { items: NavChild[] }) {
  const { pathname } = useLocation();
  return (
    <ul className="nav-dropdown invisible absolute left-1/2 top-[calc(100%+0.35rem)] z-50 min-w-[240px] -translate-x-1/2 rounded-2xl border border-black/5 bg-white py-2 opacity-0 shadow-[0_22px_48px_-18px_rgba(196,5,38,0.28)] group-hover:visible group-hover:opacity-100">
      {items.map((child) => {
        const childActive = pathMatches(pathname, child.path);
        return (
          <li key={child.path + child.label}>
            <Link
              to={child.path}
              className={clsx(
                "block px-4 py-2.5 text-[13px] font-medium transition-colors duration-300 hover:bg-brand/5 hover:text-brand",
                childActive ? "text-brand" : "text-[#333]/80",
              )}
            >
              {child.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ServicesMegaMenu({
  items,
  open,
  onEnter,
  onLeave,
  columnsClass = "sm:grid-cols-2 lg:grid-cols-5",
  emptyHint = "Scopri la soluzione",
}: {
  items: NavChild[];
  open: boolean;
  onEnter: () => void;
  onLeave: () => void;
  columnsClass?: string;
  emptyHint?: string;
}) {
  const { pathname } = useLocation();

  return (
    <div
      className={clsx(
        "absolute inset-x-0 top-full z-50 border-b border-black/5 bg-white shadow-[0_24px_48px_-20px_rgba(0,0,0,0.22)] transition-all duration-300",
        open
          ? "visible translate-y-0 opacity-100"
          : "invisible pointer-events-none -translate-y-1 opacity-0",
      )}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className={`mx-auto grid max-w-6xl gap-6 px-4 py-8 md:px-8 lg:gap-5 lg:py-10 ${columnsClass}`}>
        {items.map((child) => {
          const active = pathMatches(pathname, child.path);
          return (
            <div
              key={child.path + child.label}
              className="min-w-0 border-t border-[#f0f0f0] pt-4 first:lg:border-l-0 first:lg:pl-0 lg:border-t-0 lg:border-l lg:border-[#f0f0f0] lg:pt-0 lg:pl-5"
            >
              <Link
                to={child.path}
                className={clsx(
                  "inline-flex min-h-10 items-center transition hover:opacity-80",
                  active && "opacity-100",
                )}
              >
                {child.logo ? (
                  <img
                    src={child.logo}
                    alt={child.label}
                    className="!h-8 !max-h-8 !w-auto !max-w-full object-contain"
                  />
                ) : (
                  <span className="text-[15px] font-semibold text-[#222]">
                    {child.label}
                  </span>
                )}
              </Link>
              {child.children && child.children.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {child.children.map((g) => {
                    const gActive = pathMatches(pathname, g.path);
                    return (
                      <li key={g.path + g.label}>
                        <Link
                          to={g.path}
                          className={clsx(
                            "block text-[13px] leading-snug transition-colors hover:text-brand",
                            gActive
                              ? "font-semibold text-brand"
                              : "text-[#555]",
                          )}
                        >
                          {g.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-[13px] leading-snug text-[#777]">
                  {emptyHint} {child.label}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [serviziOpen, setServiziOpen] = useState(false);
  const [targetsOpen, setTargetsOpen] = useState(false);
  const serviziCloseTimer = useRef<number | null>(null);
  const targetsCloseTimer = useRef<number | null>(null);
  const { pathname } = useLocation();

  const openServizi = () => {
    if (serviziCloseTimer.current) {
      window.clearTimeout(serviziCloseTimer.current);
      serviziCloseTimer.current = null;
    }
    setTargetsOpen(false);
    setServiziOpen(true);
  };

  const closeServizi = () => {
    if (serviziCloseTimer.current) {
      window.clearTimeout(serviziCloseTimer.current);
    }
    serviziCloseTimer.current = window.setTimeout(() => {
      setServiziOpen(false);
      serviziCloseTimer.current = null;
    }, 120);
  };

  const openTargets = () => {
    if (targetsCloseTimer.current) {
      window.clearTimeout(targetsCloseTimer.current);
      targetsCloseTimer.current = null;
    }
    setServiziOpen(false);
    setTargetsOpen(true);
  };

  const closeTargets = () => {
    if (targetsCloseTimer.current) {
      window.clearTimeout(targetsCloseTimer.current);
    }
    targetsCloseTimer.current = window.setTimeout(() => {
      setTargetsOpen(false);
      targetsCloseTimer.current = null;
    }, 120);
  };

  useEffect(() => {
    setOpen(false);
    setServiziOpen(false);
    setTargetsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (serviziCloseTimer.current) {
        window.clearTimeout(serviziCloseTimer.current);
      }
      if (targetsCloseTimer.current) {
        window.clearTimeout(targetsCloseTimer.current);
      }
    };
  }, []);

  const serviziChildren =
    NAV.find((i) => i.label === "PIATTAFORME")?.children ?? [];
  const targetsChildren =
    NAV.find((i) => i.label === "GESTIONE DOCUMENTALE PER")?.children ?? [];

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white shadow-[0_8px_24px_-18px_rgba(0,0,0,0.12)]">
      <div className="relative mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-4 px-6 md:h-[5rem] md:px-8 lg:gap-6 lg:px-10 xl:px-12">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <img
            src="/assets/logos/LogoINAZ_Ddoc_officials.png"
            alt="INAZ DDoc"
            width={210}
            height={42}
            style={{ height: 42 }}
            className="w-auto object-contain"
          />
        </Link>

        <nav
          className="ml-auto hidden min-w-0 items-center gap-3.5 lg:flex xl:gap-4"
          aria-label="Principale"
        >
          {NAV.map((item) => {
            const active = isNavActive(pathname, item);
            const label = formatNavLabel(item.label);
            const isPiattaforme = item.label === "PIATTAFORME";
            const isTargets = item.label === "GESTIONE DOCUMENTALE PER";
            const megaOpen = isPiattaforme
              ? serviziOpen
              : isTargets
                ? targetsOpen
                : false;
            const openMega = isPiattaforme
              ? openServizi
              : isTargets
                ? openTargets
                : undefined;
            const closeMega = isPiattaforme
              ? closeServizi
              : isTargets
                ? closeTargets
                : undefined;

            if (item.mega && openMega && closeMega) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                >
                  <NavLink
                    to={item.path}
                    className={() => navClass(active || megaOpen)}
                    aria-current={active ? "page" : undefined}
                    aria-expanded={megaOpen}
                  >
                    {label}
                  </NavLink>
                </div>
              );
            }

            return (
              <div key={item.label} className="group relative">
                {item.path === "#" ? (
                  <span
                    className={clsx(navClass(active), "cursor-default")}
                    aria-current={active ? "page" : undefined}
                  >
                    {label}
                  </span>
                ) : (
                  <NavLink
                    to={item.path}
                    className={() => navClass(active)}
                    aria-current={active ? "page" : undefined}
                    end={item.path === "/"}
                  >
                    {label}
                  </NavLink>
                )}
                {item.children ? <DropdownMenu items={item.children} /> : null}
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
          <Link
            to="/richiedi-info-ddocuments/"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark sm:inline-flex"
          >
            <PhoneIcon />
            Contattaci
          </Link>
          <button
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[#1a1a1a]/20 bg-white/60 text-[#1a1a1a] transition-colors duration-300 hover:border-brand hover:text-brand lg:hidden"
            aria-expanded={open}
            aria-controls="site-mobile-menu"
            aria-label={open ? "Chiudi menu" : "Apri menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="relative block h-3.5 w-5" aria-hidden>
              <span
                className={clsx(
                  "absolute left-0 h-[1.5px] w-full bg-current transition-all duration-300",
                  open ? "top-1.5 rotate-45" : "top-0",
                )}
              />
              <span
                className={clsx(
                  "absolute left-0 top-1.5 h-[1.5px] w-full bg-current transition-all duration-300",
                  open && "opacity-0",
                )}
              />
              <span
                className={clsx(
                  "absolute left-0 h-[1.5px] w-full bg-current transition-all duration-300",
                  open ? "top-1.5 -rotate-45" : "top-3",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {targetsChildren.length > 0 ? (
        <div className="hidden lg:block">
          <ServicesMegaMenu
            items={targetsChildren}
            open={targetsOpen}
            onEnter={openTargets}
            onLeave={closeTargets}
            columnsClass="sm:grid-cols-2 lg:grid-cols-3"
            emptyHint="Scopri le soluzioni per"
          />
        </div>
      ) : null}

      {serviziChildren.length > 0 ? (
        <div className="hidden lg:block">
          <ServicesMegaMenu
            items={serviziChildren}
            open={serviziOpen}
            onEnter={openServizi}
            onLeave={closeServizi}
          />
        </div>
      ) : null}

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-30 bg-transparent lg:hidden"
            aria-label="Chiudi menu"
            onClick={() => setOpen(false)}
          />
          <div
            id="site-mobile-menu"
            className="absolute left-3 right-3 top-[calc(100%+0.4rem)] z-40 max-h-[min(70vh,560px)] overflow-y-auto rounded-2xl border border-white/60 bg-white/75 p-1.5 shadow-[0_22px_48px_-18px_rgba(196,5,38,0.35)] backdrop-blur-2xl supports-[backdrop-filter]:bg-white/55 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigazione"
          >
            <ul className="py-1">
              {NAV.map((item) => {
                const active = isNavActive(pathname, item);
                return (
                  <li key={item.label}>
                    {item.path === "#" ? (
                      <div
                        className={clsx(
                          "px-3 py-2.5 text-[0.9rem] font-semibold",
                          active && "text-brand",
                        )}
                      >
                        {formatNavLabel(item.label)}
                      </div>
                    ) : (
                      <Link
                        to={item.path}
                        className={clsx(
                          "block rounded-xl px-3 py-2.5 text-[0.9rem] font-medium transition-colors",
                          active
                            ? "bg-brand/5 text-brand"
                            : "text-[#1a1a1a]/80 hover:bg-brand/5 hover:text-brand",
                        )}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {formatNavLabel(item.label)}
                      </Link>
                    )}
                    {item.children ? (
                      <ul className="mb-2 ml-2 space-y-1 border-l border-[#eee] pl-2">
                        {item.children.map((c) => (
                          <li key={c.path + c.label}>
                            <Link
                              to={c.path}
                              className={clsx(
                                "flex items-center rounded-lg px-2 py-2",
                                pathMatches(pathname, c.path) && "bg-brand/5",
                              )}
                              onClick={() => setOpen(false)}
                            >
                              {c.logo ? (
                                <img
                                  src={c.logo}
                                  alt={c.label}
                                  className="!h-6 !max-h-6 !w-auto !max-w-[150px] object-contain"
                                />
                              ) : (
                                <span
                                  className={clsx(
                                    "text-[13px]",
                                    pathMatches(pathname, c.path)
                                      ? "font-semibold text-brand"
                                      : "text-[#555]",
                                  )}
                                >
                                  {c.label}
                                </span>
                              )}
                            </Link>
                            {c.children ? (
                              <ul className="mb-1 ml-2">
                                {c.children.map((g) => (
                                  <li key={g.path + g.label}>
                                    <Link
                                      to={g.path}
                                      className={clsx(
                                        "block px-2 py-1.5 text-[12px]",
                                        pathMatches(pathname, g.path)
                                          ? "font-semibold text-brand"
                                          : "text-[#777]",
                                      )}
                                      onClick={() => setOpen(false)}
                                    >
                                      {g.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-[#eee] p-2">
              <Link
                to="/richiedi-info-ddocuments/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                <PhoneIcon />
                Contattaci
              </Link>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
