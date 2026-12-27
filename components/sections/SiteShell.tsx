"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, X } from "lucide-react";
import { VisitDrawer } from "@/components/sections/VisitDrawer";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { transitions } from "@/lib/motion";
import { brandInfo } from "@/lib/tokens";
import type { Property } from "@/lib/types/property";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface VisitDrawerContextValue {
  openVisitDrawer: (property?: Property | null) => void;
}

const VisitDrawerContext = createContext<VisitDrawerContextValue>({
  openVisitDrawer: () => {},
});

export function useVisitDrawer() {
  return useContext(VisitDrawerContext);
}

const PRIMARY_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/propiedades", label: "Propiedades" },
  { href: "/tasaciones", label: "Tasaciones" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

function getRouteLabel(pathname: string): string {
  if (pathname === "/") return "INICIO";
  if (pathname.startsWith("/propiedades")) return "PROPIEDADES";
  if (pathname.startsWith("/tasaciones")) return "TASACIONES";
  if (pathname.startsWith("/nosotros")) return "NOSOTROS";
  if (pathname.startsWith("/contacto")) return "CONTACTO";
  if (pathname.startsWith("/styleguide")) return "STYLEGUIDE";
  return "MENÚ";
}

/**
 * Architectural GA geometric house-roof monogram inspired by Gustavo Aldana Propiedades' official identity.
 */
function BrandMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-7", className)}
    >
      {/* Left gable G */}
      <path
        d="M17.2 3L3 11.2V26.5L17.2 24.2V14.2H11.5V17.4H13.8V21.1L6.6 22.3V13.1L17.2 7V3Z"
        fill="currentColor"
      />
      {/* Right gable A */}
      <path
        d="M18.8 3L33 11.2V26.5L29.2 25.8V20.5L22.5 19.2V24.5L18.8 23.8V3ZM22.5 10.6V15.9L29.2 17.2V13.1L22.5 10.6Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
    </svg>
  );
}

interface SiteShellProps {
  children: ReactNode;
  topBarTone?: "light" | "dark";
}

export function SiteShell({ children, topBarTone = "dark" }: SiteShellProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const openVisitDrawer = useCallback((property?: Property | null) => {
    setSelectedProperty(property ?? null);
    setMenuOpen(false);
    setDrawerOpen(true);
  }, []);

  const routeLabel = getRouteLabel(pathname);
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <VisitDrawerContext.Provider value={{ openVisitDrawer }}>
      <div className="relative flex min-h-screen flex-col">
        {/* Minimal architectural top bar */}
        <header
          className={cn(
            "z-30 w-full",
            topBarTone === "light"
              ? "absolute top-0 left-0 right-0 text-white"
              : "border-b border-hairline bg-canvas text-ink"
          )}
        >
          <Container className="flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-4">
            <Link
              href="/propiedades"
              className="mono-label relative hidden py-1 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-[cubic-bezier(1,0,0,1)] hover:text-gold hover:after:origin-left hover:after:scale-x-100 sm:inline-flex"
            >
              ↳ PROPIEDADES
            </Link>

            <Link
              href="/"
              className="group inline-flex min-w-0 items-center gap-2 text-base font-normal tracking-[-0.015em] sm:gap-2.5 sm:text-lg"
            >
              <BrandMonogram className="h-5 w-6 shrink-0 text-gold transition-transform duration-300 group-hover:scale-105 sm:h-6 sm:w-7" />
              <span className="truncate">
                Gustavo <span className="text-gold">Aldana</span>{" "}
                <span className="hidden opacity-75 sm:inline">Propiedades</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => openVisitDrawer(null)}
              className="mono-label relative shrink-0 cursor-pointer py-1 text-[10px] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-[cubic-bezier(1,0,0,1)] hover:text-gold hover:after:origin-left hover:after:scale-x-100 sm:text-[11px]"
            >
              <span className="hidden sm:inline">↳ AGENDAR VISITA</span>
              <span className="sm:hidden">↳ VISITAR</span>
            </button>
          </Container>
        </header>

        <main className="flex-1">{children}</main>

        {/* Full-bleed architectural Navy & Gold footer */}
        <footer className="relative overflow-hidden bg-inverse pb-32 pt-20 text-ink-inverse">
          <Container>
            <div className="flex flex-col items-center text-center">
              <BrandMonogram className="h-11 w-12 text-gold" />
              <p className="mono-label mt-6 text-gold-light">
                + {brandInfo.name.toUpperCase()} · {brandInfo.license}
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
                {brandInfo.address} · WhatsApp {brandInfo.phoneDisplay}.
                Asesoramiento inmobiliario personalizado y visitas coordinadas.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button
                  variant="accent"
                  onClick={() => openVisitDrawer(null)}
                >
                  Agendar visita
                </Button>
                <Button variant="smoked" href={whatsappUrl} external>
                  WhatsApp {brandInfo.phoneDisplay}
                </Button>
              </div>
            </div>

            <div className="mt-16 grid gap-8 border-t border-hairline-inverse pt-8 text-xs text-white/70 sm:grid-cols-3">
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {PRIMARY_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="mono-label text-[10px] text-white/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/styleguide"
                  className="mono-label text-[10px] text-white/80 transition-colors hover:text-gold"
                >
                  Styleguide
                </Link>
              </div>

              <div className="flex items-center justify-start sm:justify-center">
                <motion.button
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  aria-label="Volver arriba"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-ink"
                >
                  <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
                </motion.button>
              </div>

              <div className="flex flex-col items-start gap-1 sm:items-end">
                <span className="mono-label text-[10px] text-gold-light/90">
                  {brandInfo.address.toUpperCase()}
                </span>
                <span className="mono-label text-[10px] text-white/55">
                  © {new Date().getFullYear()} GUSTAVO ALDANA · {brandInfo.license}
                </span>
              </div>
            </div>

            {/* Oversized architectural watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none mt-12 select-none overflow-hidden text-center"
            >
              <p className="text-[clamp(3rem,11vw,10.5rem)] leading-[0.88] font-light tracking-[-0.04em] text-gold/[0.1]">
                Gustavo Aldana
              </p>
            </div>
          </Container>
        </footer>

        {/* Floating Bottom-Center Navy Smoked-Glass Navigation */}
        <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3 sm:bottom-5 sm:px-4">
          <nav
            aria-label="Navegación principal"
            className="pointer-events-auto glass-smoked flex h-13 w-full max-w-[360px] items-center justify-between px-4 text-ink-inverse"
          >
            <Link
              href="/"
              aria-label="Inicio Gustavo Aldana Propiedades"
              className="flex h-8 w-8 items-center justify-center text-gold transition-transform duration-200 hover:scale-110"
            >
              <BrandMonogram className="h-5 w-6" />
            </Link>

            <span className="mono-label text-[11px] text-white/95">
              {routeLabel}
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className="flex h-8 w-8 cursor-pointer flex-col items-center justify-center gap-1.5 text-gold-light transition-colors hover:text-gold"
            >
              <span
                className={cn(
                  "block h-px w-5 bg-current transition-transform duration-300",
                  menuOpen && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-px w-5 bg-current transition-opacity duration-200",
                  menuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-px w-5 bg-current transition-transform duration-300",
                  menuOpen && "-translate-y-[3.5px] -rotate-45"
                )}
              />
            </button>
          </nav>
        </div>

        {/* Expanded Smoked-Glass Menu Overlay */}
        <AnimatePresence>
          {menuOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Menú de navegación"
              className="fixed inset-0 z-40 flex flex-col items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transitions.fast}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 bg-black/55 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={transitions.base}
                className="relative z-10 flex w-full max-w-[400px] flex-col items-center"
              >
                <div className="glass-smoked-sheen w-full p-7 text-ink-inverse sm:p-8">
                  <p className="mono-label text-[10px] text-white/55">+ MENÚ</p>

                  <ul className="group/menu mt-5 space-y-2.5">
                    {PRIMARY_LINKS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className={cn(
                              "group/item flex items-center gap-3 text-2xl font-light tracking-tight transition-all duration-400 ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover/menu:opacity-40 hover:!opacity-100 hover:translate-x-2 hover:text-gold-light",
                              active ? "text-gold-light" : "text-white/90"
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-1.5 w-1.5 rotate-45 border border-gold bg-gold transition-all duration-300",
                                active
                                  ? "scale-100 opacity-100"
                                  : "scale-0 opacity-0 group-hover/item:scale-100 group-hover/item:opacity-100"
                              )}
                            />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-7 grid grid-cols-2 gap-3 border-t border-hairline-inverse pt-5 text-xs text-white/65">
                    <Link
                      href="/styleguide"
                      onClick={() => setMenuOpen(false)}
                      className="mono-label text-[10px] hover:text-white"
                    >
                      → STYLEGUIDE
                    </Link>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono-label text-[10px] hover:text-white"
                    >
                      → WHATSAPP
                    </a>
                  </div>

                  <div className="mt-6">
                    <Button
                      variant="frosted"
                      className="w-full"
                      onClick={() => openVisitDrawer(null)}
                    >
                      Agendar visita
                    </Button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Cerrar menú"
                  className="glass-smoked mt-3 flex h-11 w-11 cursor-pointer items-center justify-center text-white transition-colors hover:bg-white hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Global Visit & Inquiry Slide-Over Drawer */}
        <VisitDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          property={selectedProperty}
        />
      </div>
    </VisitDrawerContext.Provider>
  );
}
