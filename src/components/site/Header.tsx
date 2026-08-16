import { useEffect, useState } from "react";
import { Menu, Moon, Phone, Sun, X, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSite } from "@/lib/i18n";
import { CONTACT, t, waLink } from "@/lib/site";

const LINKS = [
  { id: "home", label: t.nav.home },
  { id: "services", label: t.nav.services },
  { id: "why", label: t.nav.why },
  { id: "about", label: t.nav.about },
  { id: "faq", label: t.nav.faq },
  { id: "contact", label: t.nav.contact },
];

export function Header() {
  const { tr, toggleLang, lang, theme, toggleTheme } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled ? "border-b border-border bg-background/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:h-18">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="hero-gradient flex size-10 items-center justify-center rounded-xl text-primary-foreground">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 12h3l2-5 3 10 2.5-7 2 4h5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold sm:text-base">{tr(t.brand)}</span>
            <span className="text-[11px] text-muted-foreground">
              {lang === "ar" ? "El-Hamd Radiology Center" : "مركز الحمد للأشعة"}
            </span>
          </span>
        </a>

        <nav className="mx-auto hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {tr(l.label)}
            </a>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1.5 lg:ms-0">
          <Button variant="ghost" size="icon" onClick={toggleLang} aria-label="Switch language">
            <Languages className="size-5" />
            <span className="sr-only">{lang === "ar" ? "English" : "عربي"}</span>
          </Button>
          <span className="hidden text-xs font-semibold text-muted-foreground sm:inline">
            {lang === "ar" ? "EN" : "عربي"}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <a href={waLink(tr({ en: "Hello, I would like to book an appointment.", ar: "السلام عليكم، أرغب في حجز موعد." }))} target="_blank" rel="noopener noreferrer">
              {tr(t.cta.book)}
            </a>
          </Button>
          <Button asChild variant="secondary" size="icon" className="sm:hidden">
            <a href={`tel:${CONTACT.phone}`} aria-label={tr(t.cta.call)}>
              <Phone className="size-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 pb-4 lg:hidden">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-medium text-foreground/90 hover:bg-secondary"
            >
              {tr(l.label)}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
