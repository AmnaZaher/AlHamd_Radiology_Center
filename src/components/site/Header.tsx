import { useEffect, useState } from "react";
import { Facebook, Languages, Menu, MessageCircle, Moon, Phone, Sun, X } from "lucide-react";
import logoSrc from "@/assets/logo.jpg";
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md shadow-xs"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:h-18">
        <a href="#home" className="flex items-center gap-2.5 transition-transform hover:opacity-90">
          <img
            src={logoSrc}
            alt="El-Hamd Radiology Center Logo"
            className="size-10 rounded-xl object-contain shadow-xs"
          />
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
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground"
            >
              {tr(l.label)}
            </a>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1.5 lg:ms-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleLang}
            aria-label="Switch language"
            className="transition-transform hover:scale-105 active:scale-95"
          >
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
            className="transition-transform hover:scale-105 active:scale-95"
          >
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </Button>
          <Button
            asChild
            className="hidden sm:inline-flex transition-transform hover:scale-105 active:scale-95"
          >
            <a
              href={waLink(
                tr({
                  en: "Hello, I would like to book an appointment.",
                  ar: "السلام عليكم، أرغب في حجز موعد.",
                }),
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              {tr(t.cta.book)}
            </a>
          </Button>
          <Button
            asChild
            variant="secondary"
            size="icon"
            className="sm:hidden transition-transform hover:scale-105 active:scale-95"
          >
            <a href={`tel:${CONTACT.phone}`} aria-label={tr(t.cta.call)}>
              <Phone className="size-5" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden transition-transform hover:scale-105 active:scale-95"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background/95 backdrop-blur-md px-4 py-4 lg:hidden animate-in fade-in-0 duration-200">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-medium text-foreground/90 transition-colors hover:bg-secondary"
              >
                {tr(l.label)}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-border flex flex-col gap-3">
            <Button asChild className="w-full h-11">
              <a
                href={waLink(
                  tr({
                    en: "Hello, I would like to book an appointment.",
                    ar: "السلام عليكم، أرغب في حجز موعد.",
                  }),
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <MessageCircle className="size-5" />
                {tr(t.cta.book)}
              </a>
            </Button>
            <div className="flex items-center justify-around pt-1">
              <a
                href={waLink(
                  tr({ en: "Hello, I have a question.", ar: "السلام عليكم، لدي استفسار." }),
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex items-center gap-2 rounded-lg bg-secondary/80 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <MessageCircle className="size-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${CONTACT.phone}`}
                aria-label={tr(t.cta.call)}
                className="flex items-center gap-2 rounded-lg bg-secondary/80 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <Phone className="size-4 text-primary" />
                <span>{tr(t.cta.call)}</span>
              </a>
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex items-center gap-2 rounded-lg bg-secondary/80 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <Facebook className="size-4 text-[#1877F2]" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
