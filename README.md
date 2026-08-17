# مركز الحمد للأشعة — El-Hamd Radiology Center

> A modern, bilingual (Arabic / English) marketing website for **El-Hamd Radiology Center** — a medical imaging facility offering ultrasound, Doppler, echocardiography, and cardiac diagnostics.

---

## ✨ Features

- 🌐 **Bilingual** — full Arabic (RTL) and English (LTR) support with seamless language switching
- 📅 **Online Booking** — integrated WhatsApp-powered appointment booking flow
- 🗺️ **Google Maps** — embedded clinic location
- ⚡ **SSR / SSG** — server-side rendered with TanStack Start for fast first load and SEO
- 🎨 **Responsive Design** — mobile-first layout with Tailwind CSS v4
- 🔍 **SEO Ready** — structured data (Schema.org `MedicalClinic`), Open Graph, Twitter Card, and canonical tags baked in

---

## 🛠️ Tech Stack

| Layer           | Technology                                                                  |
| --------------- | --------------------------------------------------------------------------- |
| Framework       | [TanStack Start](https://tanstack.com/start) (React 19, file-based routing) |
| Language        | TypeScript                                                                  |
| Styling         | Tailwind CSS v4                                                             |
| UI Components   | Radix UI + shadcn/ui primitives                                             |
| Data Fetching   | TanStack Query                                                              |
| Forms           | React Hook Form + Zod                                                       |
| Icons           | Lucide React                                                                |
| Fonts           | Cairo (Arabic) · Plus Jakarta Sans (Latin)                                  |
| Build Tool      | Vite 8                                                                      |
| Package Manager | Bun                                                                         |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 20 **or** [Bun](https://bun.sh/) ≥ 1.1

### Install & Run

```bash
# Clone the repo
git clone <repository-url>
cd AlHamd

# Install dependencies (Bun recommended)
bun install
# or: npm install

# Start the dev server
bun run dev
# or: npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
bun run build
# or: npm run build
```

### Preview the Production Build

```bash
bun run preview
# or: npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── site/          # Page-level components (Header, Footer, Sections, …)
│   └── ui/            # Reusable UI primitives (Button, Card, Dialog, …)
├── hooks/             # Custom React hooks
├── lib/
│   ├── i18n.tsx       # Bilingual content & SiteProvider context
│   ├── site.ts        # All copywriting (Arabic + English)
│   └── utils.ts       # Shared utilities
├── routes/
│   ├── __root.tsx     # App shell — global head tags, error boundary
│   └── index.tsx      # Home page (/)
└── styles.css         # Global styles & Tailwind theme tokens
```

---

## 🌍 Internationalisation

Language content lives in [`src/lib/site.ts`](src/lib/site.ts). The `SiteProvider` context (in `src/lib/i18n.tsx`) exposes a `lang` toggle that flips the entire page between Arabic and English, adjusting text direction (`dir="rtl"` / `dir="ltr"`) automatically.

---

## 📞 Contact & Clinic Info

|                      |                                                   |
| -------------------- | ------------------------------------------------- |
| **Clinic**           | مركز الحمد للأشعة — El-Hamd Radiology Center      |
| **Phone / WhatsApp** | +20 101 764 8434                                  |
| **Hours**            | Sat–Thu 09:00–23:00 · Fri 15:00–23:00             |
| **Specialty**        | Radiology (Ultrasound, Doppler, Echocardiography) |

---

## 📜 License

This project is proprietary. All rights reserved © El-Hamd Radiology Center.
