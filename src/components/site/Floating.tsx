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
    "flex size-12 sm:size-14 items-center justify-center rounded-full text-white shadow-xl transition-all duration-300 hover:scale-110 active:scale-95";

  return (
    <div
      className="fixed bottom-5 end-4 z-50 flex flex-col gap-2.5 sm:gap-3"
      role="region"
      aria-label={tr({ en: "Quick contact actions", ar: "أزرار التواصل السريع" })}
    >
      <a
        href={waLink(greeting)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-[#25D366] hover:bg-[#20ba59]`}
        aria-label={tr({ en: "Chat on WhatsApp", ar: "تواصل عبر واتساب" })}
        title={tr({ en: "WhatsApp", ar: "واتساب" })}
      >
        <MessageCircle className="size-6" />
      </a>
      <a
        href={`tel:${CONTACT.phone}`}
        className={`${base} bg-primary hover:bg-primary/90`}
        aria-label={tr(t.cta.call)}
        title={tr(t.cta.call)}
      >
        <Phone className="size-6" />
      </a>
      <a
        href={CONTACT.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-[#1877F2] hover:bg-[#166fe5]`}
        aria-label="Facebook"
        title="Facebook"
      >
        <Facebook className="size-6" />
      </a>
    </div>
  );
}
