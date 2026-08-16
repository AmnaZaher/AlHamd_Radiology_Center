import { Facebook, MessageCircle, Phone } from "lucide-react";
import { CONTACT, t, waLink } from "@/lib/site";
import { useSite } from "@/lib/i18n";

export function Floating() {
  const { tr } = useSite();
  const greeting = tr({
    en: "Hello El-Hamd Radiology Center, I'd like to ask about a test.",
    ar: "السلام عليكم مركز الحمد للأشعة، أود الاستفسار عن أحد الفحوصات.",
  });

  const base =
    "flex size-13 items-center justify-center rounded-full text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95";

  return (
    <div className="fixed bottom-5 end-4 z-50 flex flex-col gap-3">
      <a
        href={waLink(greeting)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-success`}
        aria-label={tr({ en: "Chat on WhatsApp", ar: "تواصل عبر واتساب" })}
      >
        <MessageCircle className="size-6" />
      </a>
      <a href={`tel:${CONTACT.phone}`} className={`${base} bg-primary`} aria-label={tr(t.cta.call)}>
        <Phone className="size-6" />
      </a>
      <a
        href={CONTACT.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-accent text-accent-foreground`}
        aria-label="Facebook"
      >
        <Facebook className="size-6" />
      </a>
    </div>
  );
}
