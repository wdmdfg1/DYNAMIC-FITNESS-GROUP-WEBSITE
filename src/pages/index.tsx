import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Users,
  Dumbbell,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  CalendarDays,
  Trophy,
  Target,
  Menu,
  X,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const MOTTO = "STRENGTH + DISCIPLINE = RESULTS";

const merchImages = [
  "/mnt/data/8761C162-E830-404C-AD2E-F209CB0041F9.jpeg",
  "/mnt/data/50900C8E-93A1-4FC7-82B5-0B76050655AD.jpeg",
  "/mnt/data/BBDBA744-353F-4159-9CAB-9B00C5E011C2.jpeg",
  "/mnt/data/4FB3F596-E316-490E-A9F0-19BD4E5E0650.jpeg",
  "/mnt/data/B71D2223-9ACE-42A3-BE37-3CBD2214F343.jpeg",
  "/mnt/data/5A088ECA-C9FC-4590-8B14-2D18E57A8E94.jpeg",
];

const products = [
  ["DFG Performance Collection", "$35-$85", "Tees, hoodies, joggers, hats, bags, and coordinated colorways.", merchImages[0]],
  ["DFG Long Sleeve", "$48", "Athletic-cut performance shirts built for training and comfort.", merchImages[1]],
  ["Dynamically Fit Ladies", "$35-$75", "Women's DFL collection with premium cuts and motivational graphics.", merchImages[2]],
  ["DFG Core Essentials", "$30-$90", "Tees, hoodies, shorts, tanks, accessories, and training sets.", merchImages[3]],
  ["DFG Signature Hoodies", "$85-$110", "Premium hoodies with clean styling and signature DFG branding.", merchImages[4]],
  ["DFG Summer Collection", "$30-$80", "Lightweight performance apparel with breathable seasonal colorways.", merchImages[5]],
];

const sanityChecks = {
  uniqueMerchImageCount: new Set(merchImages).size,
  merchImageCount: merchImages.length,
  productCount: products.length,
};

if (sanityChecks.uniqueMerchImageCount !== sanityChecks.merchImageCount) {
  console.warn("Duplicate merch image paths detected.");
}

if (sanityChecks.productCount !== merchImages.length) {
  console.warn("Each product should have one matching merch image.");
}

const values = [
  ["Discipline", "We build consistency through structure, accountability, and repeatable habits.", ShieldCheck],
  ["Community", "Members do not train alone. DFG creates energy, support, and shared momentum.", Users],
  ["Confidence", "Training and apparel help people feel stronger in and out of the gym.", Star],
  ["Results", "Every program is built around progress people can see, feel, and sustain.", Target],
];

const coachingOptions = [
  {
    id: "group-training",
    title: "Group Training",
    desc: "High-energy workouts that combine structure, community, accountability, and challenge-based progress.",
    image: "https://images.unsplash.com/photo-1517963628607-235ccdd5476c?q=80&w=1200&auto=format&fit=crop",
    bullets: ["Community workouts", "Strength + conditioning", "Accountability culture"],
    activities: ["Warm-up + mobility", "Strength circuit", "Conditioning finisher", "Cooldown and progress recap"],
    bestFor: "Members who want energy, structure, and accountability in a team environment.",
  },
  {
    id: "one-on-one-coaching",
    title: "1x1 Coaching",
    desc: "Personal coaching for people who want a focused plan, check-ins, guidance, and deeper accountability.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop",
    bullets: ["Personalized plan", "Weekly check-ins", "Goal-based coaching"],
    activities: ["Goal intake", "Custom workout plan", "Weekly accountability check-in", "Nutrition and habit guidance"],
    bestFor: "Members who want a more personal transformation experience and closer coaching support.",
  },
  {
    id: "dfg-challenges",
    title: "DFG Challenges",
    desc: "Short-term challenges designed to create momentum, community engagement, and measurable progress.",
    image: "https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1200&auto=format&fit=crop",
    bullets: ["30-day challenges", "Progress tracking", "Recognition + rewards"],
    activities: ["Challenge kickoff", "Weekly progress check", "Community leaderboard", "Final results and recognition"],
    bestFor: "Members who need a short-term push, competition, and community motivation.",
  },
];

const memberships = [
  { id: "starter", title: "Starter", price: "$49/mo", desc: "For people who need structure and community.", perks: ["Group workouts", "Challenge access", "Community updates"], nextSteps: ["Join group sessions", "Complete monthly challenge", "Receive DFG community updates"] },
  { id: "elite", title: "Elite", price: "$99/mo", desc: "For members ready for stronger accountability.", perks: ["Advanced training", "Nutrition guidance", "Accountability support"], nextSteps: ["Advanced training track", "Monthly progress review", "Nutrition and habit support"] },
  { id: "transformation", title: "Transformation", price: "$199/mo", desc: "For people who want a high-touch coaching experience.", perks: ["1x1 coaching", "Weekly check-ins", "Custom plan"], nextSteps: ["Personal intake", "Custom plan buildout", "Weekly coaching check-ins"] },
];

const dflActivities = [
  { id: "dfl-training", title: "DFL Training", desc: "Women-focused training sessions built around strength, confidence, and community.", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop", activities: ["Strength circuits", "Glute and core focus", "Confidence-based coaching", "Community accountability"] },
  { id: "dfl-gear", title: "DFL Gear", desc: "Lifestyle and training apparel for Dynamically Fit Ladies.", image: merchImages[2], activities: ["Leggings and sets", "Crop tees", "Hoodies", "Lifestyle drops"] },
  { id: "dfl-challenges", title: "DFL Challenges", desc: "Transformation and wellness challenges for women who want support and momentum.", image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop", activities: ["30-day wellness challenge", "Progress photos", "Weekly affirmations", "DFL recognition"] },
];

const faqs = [
  ["What makes DFG different?", "DFG combines structured coaching, accountability, community, and apparel into one clean fitness lifestyle brand."],
  ["Do I need experience to join?", "No. DFG supports beginners, returning athletes, and experienced gym members."],
  ["Can I do 1x1 coaching?", "Yes. DFG offers personal coaching for members who want a more focused transformation plan."],
  ["Can I join group training only?", "Yes. Group training is available for people who want community, structure, and consistency."],
  ["How do I buy merch?", "Use the merch page to view collections and submit an ordering inquiry while ecommerce is being built."],
  ["What is DFL?", "Dynamically Fit Ladies is the women-focused extension of DFG for training, apparel, confidence, and community."],
];

function DFGLogo({ size = "md" }) {
  const sizes = {
    sm: "h-11 w-11 text-lg rounded-2xl",
    md: "h-20 w-20 text-4xl rounded-[1.75rem]",
    lg: "h-24 w-24 text-5xl rounded-[2rem]",
  };

  return (
    <div className={`relative flex ${sizes[size]} items-center justify-center overflow-hidden border border-red-500/40 bg-zinc-950 shadow-[0_0_28px_rgba(220,38,38,0.30)]`}>
      <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-zinc-950 to-black" />
      <div className="absolute left-0 top-0 h-full w-1/2 skew-x-[-18deg] bg-white/5" />
      <span className="relative font-black italic tracking-tight text-white drop-shadow-lg">DFG</span>
    </div>
  );
}

function SectionHeader({ eyebrow, title, desc, dark = true, align = "center" }) {
  const alignment = align === "left" ? "text-left mx-0" : "text-center mx-auto";

  return (
    <div className={`mb-12 max-w-3xl ${alignment}`}>
      <p className={`text-sm font-bold uppercase tracking-[0.25em] ${dark ? "text-red-500" : "text-red-600"}`}>{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">{title}</h2>
      {desc ? <p className={`mt-5 text-lg leading-8 ${dark ? "text-zinc-300" : "text-zinc-600"}`}>{desc}</p> : null}
    </div>
  );
}

function Header({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const navItems = [
    ["home", "Home"],
    ["coaching", "Coaching"],
    ["memberships", "Memberships"],
    ["merch", "Merch"],
    ["dfl", "DFL"],
    ["faq", "FAQ"],
    ["contact", "Contact"],
  ];

  const navigate = (id) => {
    setPage(id);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/92 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-6">
        <button onClick={() => navigate("home")} className="flex items-center gap-3 text-left">
          <DFGLogo size="sm" />
          <div>
            <p className="text-base font-black tracking-wide text-white md:text-lg">Dynamic Fitness Group</p>
            <p className="hidden text-xs uppercase tracking-[0.22em] text-zinc-400 sm:block">{MOTTO}</p>
          </div>
        </button>

        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-300 lg:flex">
          {navItems.map(([id, label]) => (
            <button key={id} onClick={() => navigate(id)} className={page === id ? "text-white" : "hover:text-white"}>{label}</button>
          ))}
        </nav>

        <div className="hidden sm:block">
          <Button onClick={() => navigate("contact")} className="rounded-2xl bg-white text-zinc-950 hover:bg-zinc-200">Start Inquiry</Button>
        </div>

        <button onClick={() => setOpen(!open)} className="rounded-xl border border-white/10 p-2 text-white lg:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-zinc-950 px-5 py-4 lg:hidden">
          <div className="grid gap-2">
            {navItems.map(([id, label]) => (
              <button key={id} onClick={() => navigate(id)} className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-zinc-200 hover:bg-white/5">{label}</button>
            ))}
            <Button onClick={() => navigate("contact")} className="mt-2 rounded-2xl bg-red-600 hover:bg-red-700">Start Inquiry</Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function BackButton({ setPage, label = "← Back to Home", target = "home" }) {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-8 md:px-6">
      <button onClick={() => setPage(target)} className="text-sm font-semibold text-zinc-400 transition hover:text-white">{label}</button>
    </div>
  );
}

function Hero({ setPage }) {
  return (
    <section className="relative overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.24),transparent_34%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:px-6 md:py-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="mb-7 flex items-center gap-5">
            <DFGLogo size="md" />
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-400">Fitness • Coaching • Merch</p>
              <p className="mt-2 text-zinc-400">A disciplined fitness lifestyle brand.</p>
            </div>
          </div>

          <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">Train with purpose. Wear the movement.</h1>
          <div className="mt-6 inline-flex items-center rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-bold uppercase tracking-[0.25em] text-red-200">
            <Flame className="mr-2 h-4 w-4" />
            {MOTTO}
          </div>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">Dynamic Fitness Group helps people build discipline, confidence, and results through personal coaching, group training, accountability, and premium apparel.</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button onClick={() => setPage("memberships")} size="lg" className="rounded-2xl bg-red-600 px-7 hover:bg-red-700">View Memberships <ArrowRight className="ml-2 h-4 w-4" /></Button>
            <Button onClick={() => setPage("merch")} size="lg" variant="outline" className="rounded-2xl border-white/20 bg-white/5 px-7 text-white hover:bg-white/10">Shop Merch</Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.1 }} className="overflow-hidden rounded-[2.25rem] border border-white/10 shadow-2xl">
          <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1600&auto=format&fit=crop" alt="DFG coaching workout" className="h-[420px] w-full object-cover md:h-[560px]" />
        </motion.div>
      </div>
    </section>
  );
}

function HomePage({ setPage }) {
  return (
    <>
      <Hero setPage={setPage} />

      <section className="bg-white px-5 py-16 text-zinc-950 md:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex justify-center">
            <div className="rounded-full border border-red-200 bg-red-50 px-6 py-3 text-sm font-black uppercase tracking-[0.25em] text-red-600 shadow-sm">{MOTTO}</div>
          </div>

          <SectionHeader eyebrow="Value Proposition" title="What makes DFG different." desc="DFG is not just workouts or apparel. It is a simple system for discipline, accountability, community, and confidence." dark={false} />
          <div className="grid gap-5 md:grid-cols-4">
            {values.map(([title, desc, Icon]) => (
              <div key={title} className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm">
                <Icon className="mb-4 h-8 w-8 text-red-600" />
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 px-5 py-16 text-white md:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Choose Your First Step" title="Start with coaching or shop the brand." desc="Two clear paths help potential clients quickly understand DFG and take action." />
          <div className="grid gap-8 lg:grid-cols-2">
            <button onClick={() => setPage("memberships")} className="group overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/5 text-left shadow-2xl transition hover:border-red-500/40">
              <img src="https://images.unsplash.com/photo-1517963628607-235ccdd5476c?q=80&w=1600&auto=format&fit=crop" alt="DFG group training" className="h-80 w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
              <div className="p-7 md:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">Membership</p>
                <h3 className="mt-3 text-3xl font-black md:text-4xl">Train with DFG.</h3>
                <p className="mt-4 leading-8 text-zinc-300">Explore group training, 1x1 coaching, and transformation-focused membership options.</p>
              </div>
            </button>

            <button onClick={() => setPage("merch")} className="group overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/5 text-left shadow-2xl transition hover:border-red-500/40">
              <img src={merchImages[0]} alt="DFG merch collection" className="h-80 w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
              <div className="p-7 md:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">Merch</p>
                <h3 className="mt-3 text-3xl font-black md:text-4xl">Wear the movement.</h3>
                <p className="mt-4 leading-8 text-zinc-300">View apparel collections designed for training, lifestyle, and brand pride.</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 text-zinc-950 md:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Coaching Options" title="Fitness support without overcomplication." desc="Clear programs give visitors enough detail to understand the offer and take the next step." dark={false} />
          <div className="grid gap-6 md:grid-cols-3">
            {coachingOptions.map((program) => (
              <Card key={program.title} className="overflow-hidden rounded-[2rem] border-zinc-200 bg-white shadow-xl">
                <div className="relative h-64 overflow-hidden">
                  <img src={program.image} alt={program.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                  <h3 className="absolute bottom-5 left-5 text-3xl font-black text-white">{program.title}</h3>
                </div>
                <CardContent className="p-6">
                  <p className="leading-7 text-zinc-600">{program.desc}</p>
                  <Button onClick={() => setPage(`program:${program.id}`)} className="mt-6 rounded-2xl bg-zinc-950 hover:bg-zinc-800">View Activities</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 px-5 py-16 text-white md:px-6 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3">
              {merchImages.map((image, index) => (
                <div key={image} className="overflow-hidden rounded-[1.75rem] border border-white/10 shadow-xl">
                  <img src={image} alt={`DFG Merch ${index + 1}`} className="h-52 w-full object-cover transition duration-500 hover:scale-[1.03]" />
                </div>
              ))}
            </div>

            <SectionHeader align="left" eyebrow="Featured Merch" title="A brand people can see, wear, and share." desc="Strong product visuals create trust, brand pride, and traffic to the merch inquiry funnel." />
            <Button onClick={() => setPage("merch")} className="rounded-2xl bg-red-600 px-8 py-6 text-lg hover:bg-red-700">Explore Merch</Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {products.slice(0, 4).map(([title, , , image]) => (
              <button key={title} onClick={() => setPage("merch")} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 text-left shadow-xl transition hover:scale-[1.01]">
                <img src={image} alt={title} className="h-52 w-full object-cover" />
                <div className="p-5"><p className="font-bold text-white">{title}</p></div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 text-zinc-950 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-zinc-100 p-8 md:p-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-600">Vision</p>
              <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">Built for the first step and the future scale.</h2>
              <p className="mt-6 text-lg leading-8 text-zinc-600">The first version of DFG should convert visitors into membership inquiries and merch interest. The same foundation can later expand into ecommerce, online coaching, DFL programming, events, partnerships, and physical gym locations.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["Membership Funnel", "Merch Revenue", "1x1 Coaching", "DFL Expansion"].map((item) => (
                <div key={item} className="rounded-2xl bg-white p-5 font-semibold shadow-sm"><CheckCircle2 className="mb-3 h-6 w-6 text-red-600" />{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function MerchPage({ setPage }) {
  return (
    <main className="bg-white text-zinc-950">
      <section className="bg-zinc-950 px-5 py-16 text-white md:px-6 md:py-20">
        <BackButton setPage={setPage} />
        <div className="mx-auto max-w-5xl pt-8 text-center">
          <ShoppingBag className="mx-auto mb-6 h-12 w-12 text-red-500" />
          <SectionHeader eyebrow="DFG Merch" title="Shop the movement." desc="A focused product experience built to turn brand interest into ordering inquiries and future ecommerce sales." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map(([title, price, desc, image]) => (
            <article key={title} className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-xl">
              <img src={image} alt={title} className="h-72 w-full object-cover" />
              <div className="p-7">
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="mt-2 text-2xl font-black text-red-600">{price}</p>
                <p className="mt-4 leading-7 text-zinc-600">{desc}</p>
                <div className="mt-6 grid gap-3">
                  <Button onClick={() => setPage(`product:${title}`)} className="w-full rounded-2xl bg-zinc-950 py-6 text-lg hover:bg-zinc-800">View Details</Button>
                  <Button onClick={() => setPage("contact")} variant="outline" className="w-full rounded-2xl border-zinc-300 py-6 text-lg">Ask About Ordering</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function ProductDetailPage({ setPage, productTitle }) {
  const product = products.find(([title]) => title === productTitle) || products[0];
  const [title, price, desc, image] = product;
  return (
    <main className="bg-white text-zinc-950">
      <BackButton setPage={setPage} label="← Back to Merch" target="merch" />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-6 md:py-20">
        <img src={image} alt={title} className="h-[560px] w-full rounded-[2.5rem] object-cover shadow-2xl" />
        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-600">Product Detail</p>
          <h1 className="mt-4 text-5xl font-black leading-tight">{title}</h1>
          <p className="mt-4 text-4xl font-black text-red-600">{price}</p>
          <p className="mt-6 text-lg leading-8 text-zinc-600">{desc}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["Colorway options", "Sizing inquiry", "Bulk order request", "Designer-ready concept"].map((item) => (
              <div key={item} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 font-semibold"><CheckCircle2 className="mb-3 h-5 w-5 text-red-600" />{item}</div>
            ))}
          </div>
          <Button onClick={() => setPage("contact")} className="mt-8 rounded-2xl bg-red-600 px-8 py-6 text-lg hover:bg-red-700">Start Product Inquiry</Button>
        </div>
      </section>
    </main>
  );
}

function CoachingPage({ setPage }) {
  return (
    <main className="bg-zinc-950 text-white">
      <BackButton setPage={setPage} />
      <section className="px-5 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Coaching" title="Personal and group coaching with structure." desc="DFG gives members a clear path: show up, stay accountable, build discipline, and track progress." />
          <div className="grid gap-8 lg:grid-cols-3">
            {coachingOptions.map((item, index) => {
              const Icon = index === 0 ? CalendarDays : index === 1 ? Dumbbell : Trophy;
              return (
                <div key={item.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl">
                  <Icon className="mb-6 h-10 w-10 text-red-500" />
                  <h3 className="text-3xl font-black">{item.title}</h3>
                  <p className="mt-4 leading-8 text-zinc-300">{item.desc}</p>
                  <div className="mt-6 space-y-3">
                    {item.bullets.map((bullet) => <p key={bullet} className="flex items-center gap-3 text-zinc-200"><CheckCircle2 className="h-5 w-5 text-red-500" />{bullet}</p>)}
                  </div>
                  <Button onClick={() => setPage(`program:${item.id}`)} className="mt-8 rounded-2xl bg-red-600 hover:bg-red-700">View Activities</Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

function ProgramDetailPage({ setPage, programId }) {
  const program = coachingOptions.find((item) => item.id === programId) || coachingOptions[0];
  return (
    <main className="bg-zinc-950 text-white">
      <BackButton setPage={setPage} label="← Back to Coaching" target="coaching" />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-6 md:py-20">
        <div className="overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl">
          <img src={program.image} alt={program.title} className="h-[560px] w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">Program Drill Down</p>
          <h1 className="mt-4 text-5xl font-black leading-tight md:text-6xl">{program.title}</h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300">{program.desc}</p>
          <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/5 p-7">
            <h2 className="text-2xl font-black">What happens inside this program</h2>
            <div className="mt-5 grid gap-4">
              {program.activities.map((activity) => (
                <div key={activity} className="flex items-center gap-3 rounded-2xl bg-black/25 p-4"><CheckCircle2 className="h-5 w-5 text-red-500" />{activity}</div>
              ))}
            </div>
          </div>
          <div className="mt-6 rounded-[2rem] border border-red-500/20 bg-red-500/10 p-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-300">Best For</p>
            <p className="mt-3 leading-8 text-zinc-200">{program.bestFor}</p>
          </div>
          <Button onClick={() => setPage("memberships")} className="mt-8 rounded-2xl bg-red-600 px-8 py-6 text-lg hover:bg-red-700">Choose Membership</Button>
        </div>
      </section>
    </main>
  );
}

function DFLPage({ setPage }) {
  return (
    <main className="bg-gradient-to-br from-pink-950 via-zinc-950 to-black text-white">
      <BackButton setPage={setPage} />
      <section className="px-5 py-16 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-5 inline-flex items-center rounded-full border border-pink-400/30 bg-pink-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-pink-200">Dynamically Fit Ladies</div>
            <h1 className="text-5xl font-black leading-tight md:text-7xl">Strong. Confident. Dynamically Fit.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">DFL extends the DFG vision through a women-focused fitness, apparel, and community experience centered on confidence, discipline, and support.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button onClick={() => setPage("memberships")} className="rounded-2xl bg-pink-500 px-7 hover:bg-pink-600">Join DFL</Button>
              <Button onClick={() => setPage("merch")} variant="outline" className="rounded-2xl border-white/20 bg-white/5 px-7 text-white hover:bg-white/10">Shop DFL Gear</Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl">
            <img src={merchImages[2]} alt="Dynamically Fit Ladies collection" className="h-[520px] w-full object-cover" />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <SectionHeader eyebrow="DFL Drill Downs" title="Explore the DFL experience." desc="Each DFL path can become its own page, campaign, or signup flow." />
          <div className="grid gap-8 md:grid-cols-3">
            {dflActivities.map((item) => (
              <button key={item.id} onClick={() => setPage(`dfl-activity:${item.id}`)} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 text-left shadow-xl transition hover:scale-[1.01]">
                <img src={item.image} alt={item.title} className="h-64 w-full object-cover" />
                <div className="p-7">
                  <h3 className="text-3xl font-black">{item.title}</h3>
                  <p className="mt-4 leading-7 text-zinc-300">{item.desc}</p>
                  <p className="mt-5 font-bold text-pink-300">View Details →</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function DFLActivityPage({ setPage, activityId }) {
  const activity = dflActivities.find((item) => item.id === activityId) || dflActivities[0];
  return (
    <main className="bg-gradient-to-br from-pink-950 via-zinc-950 to-black text-white">
      <BackButton setPage={setPage} label="← Back to DFL" target="dfl" />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-6 md:py-20">
        <img src={activity.image} alt={activity.title} className="h-[540px] w-full rounded-[2.5rem] object-cover shadow-2xl" />
        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-pink-300">DFL Detail</p>
          <h1 className="mt-4 text-5xl font-black leading-tight">{activity.title}</h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300">{activity.desc}</p>
          <div className="mt-8 grid gap-4">
            {activity.activities.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 font-semibold"><CheckCircle2 className="mb-2 h-5 w-5 text-pink-300" />{item}</div>
            ))}
          </div>
          <Button onClick={() => setPage("contact")} className="mt-8 rounded-2xl bg-pink-500 px-8 py-6 text-lg hover:bg-pink-600">Start DFL Inquiry</Button>
        </div>
      </section>
    </main>
  );
}

function MembershipsPage({ setPage }) {
  return (
    <main className="bg-zinc-950 text-white">
      <BackButton setPage={setPage} />
      <section className="px-5 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Memberships" title="Choose your DFG level." desc="Simple options for people ready to move from interest to action." />
          <div className="grid gap-8 lg:grid-cols-3">
            {memberships.map(({ id, title, price, desc, perks }) => (
              <div key={title} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl">
                <h3 className="text-3xl font-black">{title}</h3>
                <p className="mt-4 text-5xl font-black text-red-500">{price}</p>
                <p className="mt-6 leading-8 text-zinc-300">{desc}</p>
                <div className="mt-6 space-y-3">
                  {perks.map((perk) => <p key={perk} className="flex items-center gap-3 text-zinc-200"><CheckCircle2 className="h-5 w-5 text-red-500" />{perk}</p>)}
                </div>
                <div className="mt-8 grid gap-3">
                  <Button onClick={() => setPage(`membership:${id}`)} className="w-full rounded-2xl bg-red-600 py-6 text-lg hover:bg-red-700">View Plan Details</Button>
                  <Button onClick={() => setPage("contact")} variant="outline" className="w-full rounded-2xl border-white/20 bg-white/5 py-6 text-lg text-white hover:bg-white/10">Start Inquiry</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function MembershipDetailPage({ setPage, membershipId }) {
  const membership = memberships.find((item) => item.id === membershipId) || memberships[0];
  return (
    <main className="bg-zinc-950 text-white">
      <BackButton setPage={setPage} label="← Back to Memberships" target="memberships" />
      <section className="mx-auto max-w-5xl px-5 py-16 text-center md:px-6 md:py-20">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">Membership Detail</p>
        <h1 className="mt-4 text-6xl font-black">{membership.title}</h1>
        <p className="mt-4 text-5xl font-black text-red-500">{membership.price}</p>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-300">{membership.desc}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[...membership.perks, ...membership.nextSteps].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left font-semibold"><CheckCircle2 className="mb-3 h-6 w-6 text-red-500" />{item}</div>
          ))}
        </div>
        <Button onClick={() => setPage("contact")} className="mt-10 rounded-2xl bg-red-600 px-10 py-6 text-lg hover:bg-red-700">Start {membership.title} Inquiry</Button>
      </section>
    </main>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", interest: "Membership Interest", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please complete your name, email, and message before submitting.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    console.log("DFG Inquiry Submitted", { sendTo: "darnell.mcduffie@dynamicfitnessgroup.com", visibleEmail: "connect@dynamicfitnessgroup.com", inquiry: form });
    setSubmitted(true);
  };

  return (
    <main className="bg-zinc-900 px-5 py-16 text-white md:px-6 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">Contact DFG</p>
          <h1 className="mt-4 text-5xl font-black">Start your DFG journey.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">Submit an inquiry for memberships, 1x1 coaching, group training, merch ordering, DFL, collaborations, or corporate wellness.</p>
          <div className="mt-10 space-y-4 text-lg text-zinc-200">
            <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-red-500" /> Charlotte, North Carolina</p>
            <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-red-500" /> connect@dynamicfitnessgroup.com</p>
            <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-red-500" /> @DynamicFitnessGroup</p>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-2xl md:p-8">
          {submitted ? (
            <div className="rounded-[2rem] border border-green-400/30 bg-green-500/10 p-8 text-center">
              <CheckCircle2 className="mx-auto mb-5 h-14 w-14 text-green-400" />
              <h2 className="text-3xl font-black">Inquiry Submitted!</h2>
              <p className="mt-4 leading-8 text-zinc-300">Thanks, {form.name}. The DFG team received your inquiry for <span className="font-bold text-white">{form.interest}</span>.</p>
              <Button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", interest: "Membership Interest", message: "" }); }} className="mt-8 rounded-2xl bg-red-600 px-8 py-6 text-lg hover:bg-red-700">Submit Another Inquiry</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <input value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Full Name" className="w-full rounded-2xl border border-white/10 bg-black/30 p-4 text-white outline-none placeholder:text-zinc-500" />
              <input value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="Email Address" className="w-full rounded-2xl border border-white/10 bg-black/30 p-4 text-white outline-none placeholder:text-zinc-500" />
              <select value={form.interest} onChange={(event) => updateField("interest", event.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/30 p-4 text-white outline-none">
                <option>Membership Interest</option>
                <option>1x1 Coaching</option>
                <option>Group Training</option>
                <option>DFL</option>
                <option>Merch Order</option>
                <option>Corporate Wellness</option>
              </select>
              <textarea value={form.message} onChange={(event) => updateField("message", event.target.value)} placeholder="Tell us what you are interested in" className="h-40 w-full rounded-2xl border border-white/10 bg-black/30 p-4 text-white outline-none placeholder:text-zinc-500" />
              {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{error}</p> : null}
              <Button type="submit" className="w-full rounded-2xl bg-red-600 py-6 text-lg hover:bg-red-700">Submit Inquiry</Button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

function FAQPage({ setPage }) {
  return (
    <main className="bg-zinc-900 px-5 py-16 text-white md:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" desc="A simple overview of common questions about DFG, memberships, coaching, apparel, and community." />
        <div className="grid gap-6 md:grid-cols-2">
          {faqs.map(([question, answer]) => (
            <div key={question} className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-xl">
              <h3 className="text-2xl font-black leading-tight">{question}</h3>
              <p className="mt-4 leading-8 text-zinc-300">{answer}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-[2rem] border border-white/10 bg-gradient-to-r from-red-700 to-zinc-900 p-8 shadow-xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="text-3xl font-black">Ready to take the first step?</h3>
              <p className="mt-4 leading-8 text-zinc-200">Connect with DFG about memberships, coaching, apparel, challenges, or partnerships.</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <Button onClick={() => setPage("contact")} className="rounded-2xl bg-white px-8 py-6 text-lg text-zinc-950 hover:bg-zinc-100">Contact DFG</Button>
              <Button onClick={() => setPage("memberships")} variant="outline" className="rounded-2xl border-white/20 bg-white/10 px-8 py-6 text-lg text-white hover:bg-white/20">View Memberships</Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Footer({ setPage }) {
  const footerLinks = [["home", "Home"], ["coaching", "Coaching"], ["memberships", "Memberships"], ["merch", "Merch"], ["dfl", "DFL"], ["faq", "FAQ"], ["contact", "Contact"]];
  return (
    <footer className="border-t border-white/10 bg-zinc-950 px-5 py-10 text-white md:px-6">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 text-sm text-zinc-400 md:flex-row">
        <div>
          <p>© 2026 Dynamic Fitness Group. {MOTTO}.</p>
          <p className="mt-2">Fitness. Coaching. Apparel. Community.</p>
          <p className="mt-2 font-bold tracking-[0.2em] text-red-400">{MOTTO}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {footerLinks.map(([id, label]) => <button key={id} onClick={() => setPage(id)} className="hover:text-white">{label}</button>)}
        </div>
      </div>
    </footer>
  );
}

export default function DFGWebsiteHomepage() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    if (page.startsWith("program:")) return <ProgramDetailPage setPage={setPage} programId={page.replace("program:", "")} />;
    if (page.startsWith("product:")) return <ProductDetailPage setPage={setPage} productTitle={page.replace("product:", "")} />;
    if (page.startsWith("membership:")) return <MembershipDetailPage setPage={setPage} membershipId={page.replace("membership:", "")} />;
    if (page.startsWith("dfl-activity:")) return <DFLActivityPage setPage={setPage} activityId={page.replace("dfl-activity:", "")} />;
    if (page === "merch") return <MerchPage setPage={setPage} />;
    if (page === "coaching") return <CoachingPage setPage={setPage} />;
    if (page === "dfl") return <DFLPage setPage={setPage} />;
    if (page === "memberships") return <MembershipsPage setPage={setPage} />;
    if (page === "contact") return <ContactPage />;
    if (page === "faq") return <FAQPage setPage={setPage} />;
    return <HomePage setPage={setPage} />;
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Header page={page} setPage={setPage} />
      {renderPage()}
      <Footer setPage={setPage} />
    </div>
  );
}