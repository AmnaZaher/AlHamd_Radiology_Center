import { useState, type ReactNode } from "react";
import {
  Clock,
  Facebook,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Star,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Icon } from "./icon";
import { Reveal, useSite } from "@/lib/i18n";
import { CATEGORIES, CONTACT, HOURS, t, waLink } from "@/lib/site";
import heroImage from "@/assets/hero-radiology.jpg";

function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4">{children}</div>
    </section>
  );
}

function Heading({ title, sub }: { title: string; sub?: string }) {
  return (
    <Reveal className="mb-10 text-center">
      <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

export function Hero() {
  const { tr } = useSite();
  const wa = waLink(
    tr({
      en: "Hello, I would like to book an appointment.",
      ar: "السلام عليكم، أرغب في حجز موعد.",
    }),
  );

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      <div className="surface-gradient absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        <Reveal className="text-center lg:text-start">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <Star className="size-3.5" aria-hidden="true" />
            {tr(t.hero.badge)}
          </span>
          <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            {tr(t.brand)}
          </h1>
          <p className="mt-3 text-xl font-semibold text-primary sm:text-2xl">
            {tr(t.hero.tagline)}
          </p>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground lg:mx-0">{tr(t.hero.sub)}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              className="h-12 text-base transition-transform hover:scale-105 active:scale-95"
            >
              <a href={wa} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-5" />
                {tr(t.cta.book)}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="h-12 text-base transition-transform hover:scale-105 active:scale-95"
            >
              <a href={`tel:${CONTACT.phone}`}>
                <Phone className="size-5" />
                {tr(t.cta.call)}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 text-base transition-transform hover:scale-105 active:scale-95"
            >
              <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer">
                <MapPin className="size-5" />
                {tr(t.cta.directions)}
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <img
            src={heroImage}
            width={1600}
            height={1200}
            alt={tr({
              en: "Ultrasound probe emitting imaging waves — Al-Hamd Radiology Center",
              ar: "مجس سونار يصدر موجات التصوير — مركز الحمد للأشعة",
            })}
            className="card-elevated w-full rounded-3xl border border-border object-cover transition-transform duration-500 hover:scale-[1.01]"
          />
        </Reveal>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-3 px-4 sm:grid-cols-4">
        {t.badges.map((b, i) => (
          <Reveal key={b.en} delay={i * 60}>
            <div className="flex h-full items-center gap-2.5 rounded-2xl border border-border bg-card p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
              <Icon name={b.icon} className="size-5 shrink-0 text-primary" />
              <span className="text-sm font-semibold">{tr(b)}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  const { tr } = useSite();
  return (
    <Section id="services" className="bg-secondary/40">
      <Heading title={tr(t.services.title)} sub={tr(t.services.sub)} />
      <div className="space-y-12">
        {CATEGORIES.map((cat) => (
          <div key={cat.id}>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <Icon name={cat.icon} className="size-6" />
              </span>
              <h3 className="text-xl font-bold sm:text-2xl">{tr(cat)}</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.tests.map((test, i) => (
                <Reveal key={test.en} delay={i * 50}>
                  <article className="card-elevated flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <Icon name={test.icon} className="size-6 text-accent" />
                    <h4 className="mt-3 text-base font-bold">{tr(test)}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {tr({ en: test.ar, ar: test.en })}
                    </p>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="mt-4 w-full transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <a
                        href={waLink(
                          tr({
                            en: `Hello, I would like to book: ${test.en}`,
                            ar: `السلام عليكم، أرغب في حجز فحص: ${test.ar}`,
                          }),
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {tr(t.cta.bookTest)}
                      </a>
                    </Button>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function WhyUs() {
  const { tr } = useSite();
  return (
    <Section id="why">
      <Heading title={tr(t.why.title)} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.why.items.map((item, i) => (
          <Reveal key={item.en} delay={i * 50}>
            <div className="h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <Icon name={item.icon} className="size-7 text-primary" />
              <h3 className="mt-3 font-bold">{tr(item)}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {tr({ en: item.enD, ar: item.arD })}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Hours() {
  const { tr } = useSite();
  return (
    <Section id="hours" className="bg-secondary/40">
      <Heading title={tr(t.hours.title)} sub={tr(t.hours.note)} />
      <Reveal className="mx-auto max-w-xl">
        <div className="card-elevated overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300">
          {HOURS.map((h) => (
            <div
              key={h.en}
              className="flex items-center justify-between border-b border-border p-5 last:border-b-0"
            >
              <span className="flex items-center gap-2 font-semibold">
                <Clock className="size-4 text-primary" aria-hidden="true" />
                {tr(h)}
              </span>
              <span className="text-muted-foreground">{tr(h.time)}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

export function About() {
  const { tr } = useSite();
  return (
    <Section id="about">
      <Heading title={tr(t.about.title)} />
      <Reveal className="mx-auto max-w-3xl">
        <p className="text-center text-lg leading-relaxed text-muted-foreground">
          {tr(t.about.body)}
        </p>
      </Reveal>

      <div className="mt-14">
        <Heading title={tr(t.team.title)} sub={tr(t.team.sub)} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.team.members.map((m, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <UserRound className="size-10" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-bold">{tr(m)}</h3>
                <p className="text-sm text-muted-foreground">
                  {tr({ en: m.specEn, ar: m.specAr })}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Testimonials() {
  const { tr } = useSite();
  return (
    <Section id="testimonials" className="bg-secondary/40">
      <Heading title={tr(t.testimonials.title)} />
      <div className="grid gap-4 sm:grid-cols-3">
        {t.testimonials.items.map((item, i) => (
          <Reveal key={i} delay={i * 60}>
            <blockquote className="h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <Quote className="size-6 text-accent" aria-hidden="true" />
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tr(item)}</p>
              <div className="mt-4 flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Faq() {
  const { tr } = useSite();
  return (
    <Section id="faq">
      <Heading title={tr(t.faq.title)} />
      <Reveal className="mx-auto max-w-3xl">
        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border border-border bg-card px-5"
        >
          {t.faq.items.map((item, i) => (
            <AccordionItem key={i} value={`i${i}`}>
              <AccordionTrigger className="text-start text-base font-semibold">
                {tr(item.q)}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{tr(item.a)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}

export function Booking() {
  const { tr, lang } = useSite();
  const [form, setForm] = useState({ name: "", phone: "", test: "", date: "", notes: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      lang === "ar"
        ? `طلب حجز موعد:\nالاسم: ${form.name}\nالهاتف: ${form.phone}\nالفحص: ${form.test}\nالموعد المفضل: ${form.date}\nملاحظات: ${form.notes}`
        : `Appointment request:\nName: ${form.name}\nPhone: ${form.phone}\nTest: ${form.test}\nPreferred time: ${form.date}\nNotes: ${form.notes}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <Section id="booking" className="bg-secondary/40">
      <Heading title={tr(t.booking.title)} sub={tr(t.booking.sub)} />
      <Reveal className="mx-auto max-w-2xl">
        <form
          onSubmit={submit}
          className="card-elevated grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2"
        >
          <div className="grid gap-2 min-w-0">
            <Label htmlFor="name">{tr(t.booking.name)}</Label>
            <Input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="h-10"
            />
          </div>
          <div className="grid gap-2 min-w-0">
            <Label htmlFor="phone">{tr(t.booking.phone)}</Label>
            <Input
              id="phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="h-10"
            />
          </div>
          <div className="grid gap-2 min-w-0">
            <Label htmlFor="test">{tr(t.booking.test)}</Label>
            <select
              id="test"
              required
              value={form.test}
              onChange={(e) => setForm({ ...form, test: e.target.value })}
              className="h-10 w-full min-w-0 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">—</option>
              {CATEGORIES.flatMap((c) => c.tests).map((test) => (
                <option key={test.en} value={tr(test)}>
                  {tr(test)}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-2 min-w-0">
            <Label htmlFor="date">{tr(t.booking.date)}</Label>
            <Input
              id="date"
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="h-10"
            />
          </div>
          <div className="grid gap-2 sm:col-span-2 min-w-0">
            <Label htmlFor="notes">{tr(t.booking.notes)}</Label>
            <Textarea
              id="notes"
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="h-12 sm:col-span-2 transition-transform hover:scale-[1.01] active:scale-[0.99]"
          >
            <MessageCircle className="size-5" />
            {tr(t.booking.submit)}
          </Button>
        </form>
      </Reveal>
    </Section>
  );
}

export function Contact() {
  const { tr } = useSite();
  return (
    <Section id="contact">
      <Heading title={tr(t.contact.title)} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="card-elevated h-full rounded-2xl border border-border bg-card p-6">
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{tr(t.contact.address)}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <a href={`tel:${CONTACT.phone}`} className="font-semibold" dir="ltr">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{HOURS.map((h) => `${tr(h)}: ${tr(h.time)}`).join(" · ")}</span>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-11 flex-1 transition-transform hover:scale-105 active:scale-95"
              >
                <a
                  href={waLink(
                    tr({ en: "Hello, I have a question.", ar: "السلام عليكم، لدي استفسار." }),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-5" />
                  WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="h-11 flex-1 transition-transform hover:scale-105 active:scale-95"
              >
                <a href={`tel:${CONTACT.phone}`}>
                  <Phone className="size-5" />
                  {tr(t.cta.call)}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 flex-1 transition-transform hover:scale-105 active:scale-95"
              >
                <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer">
                  <MapPin className="size-5" />
                  {tr(t.cta.directions)}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <iframe
            src={CONTACT.mapEmbed}
            title={tr({
              en: "Al-Hamd Radiology Center location map",
              ar: "خريطة موقع مركز الحمد للأشعة",
            })}
            loading="lazy"
            className="h-80 w-full rounded-2xl border border-border lg:h-full"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </Section>
  );
}

export function CtaBand() {
  const { tr } = useSite();
  return (
    <section className="hero-gradient py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 text-center text-primary-foreground">
        <h2 className="text-2xl font-bold sm:text-3xl">{tr(t.hero.tagline)}</h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="h-12 text-base transition-transform hover:scale-105 active:scale-95"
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
              <MessageCircle className="size-5" />
              {tr(t.cta.book)}
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 bg-transparent text-base text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            <a href={`tel:${CONTACT.phone}`}>
              <Phone className="size-5" />
              {tr(t.cta.call)}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { tr } = useSite();
  const links = [t.nav.home, t.nav.services, t.nav.why, t.nav.about, t.nav.faq, t.nav.contact];
  const ids = ["home", "services", "why", "about", "faq", "contact"];

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <h3 className="font-bold">{tr(t.brand)}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {tr({ en: "مركز الحمد للأشعة", ar: "Al-Hamd Radiology Center" })}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">{tr(t.footer.desc)}</p>
          <div className="mt-4 flex gap-3">
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded-full bg-secondary p-2.5 text-foreground transition-all duration-200 hover:scale-110 hover:bg-[#1877F2] hover:text-white"
            >
              <Facebook className="size-5" />
            </a>
            <a
              href={waLink(
                tr({
                  en: "Hello Al-Hamd Radiology Center, I'd like to ask a question.",
                  ar: "السلام عليكم مركز الحمد للأشعة، أود الاستفسار عن خدمة.",
                }),
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="rounded-full bg-secondary p-2.5 text-foreground transition-all duration-200 hover:scale-110 hover:bg-[#25D366] hover:text-white"
            >
              <MessageCircle className="size-5" />
            </a>
            <a
              href={`tel:${CONTACT.phone}`}
              aria-label={tr(t.cta.call)}
              className="rounded-full bg-secondary p-2.5 text-foreground transition-all duration-200 hover:scale-110 hover:bg-primary hover:text-primary-foreground"
            >
              <Phone className="size-5" />
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-bold">{tr(t.footer.links)}</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {links.map((l, i) => (
              <li key={ids[i]}>
                <a href={`#${ids[i]}`} className="transition-colors hover:text-foreground">
                  {tr(l)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold">{tr(t.contact.title)}</h3>
          <p className="mt-3 text-sm text-muted-foreground">{tr(t.contact.address)}</p>
          <p className="mt-2 text-sm text-muted-foreground" dir="ltr">
            {CONTACT.phone}
          </p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            {HOURS.map((h) => (
              <li key={h.en}>
                {tr(h)}: {tr(h.time)}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {tr(t.brand)} — {tr(t.footer.rights)}
      </div>
    </footer>
  );
}
