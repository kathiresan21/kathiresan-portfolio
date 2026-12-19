import { useEffect, useState } from "react"
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  awards,
  education,
  experience,
  nav,
  profile,
  projects,
  skills,
  stats,
  ticker,
} from "@/data"

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    localStorage.setItem("theme", dark ? "dark" : "light")
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#120d22" : "#f6f2fb")
  }, [dark])
  return { dark, toggle: () => setDark((d) => !d) }
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal")
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in")
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function SectionTitle({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <h2 className="reveal mb-8 flex items-center gap-3 text-2xl font-semibold sm:text-3xl">
      <span className="font-mono text-sm text-primary">{index}</span>
      {children}
      <span className="ml-2 h-px flex-1 bg-gradient-to-r from-border to-transparent" />
    </h2>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <Badge key={t} variant="secondary" className="h-6 rounded-full px-2.5 font-normal">
          {t}
        </Badge>
      ))}
    </div>
  )
}

function Header({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener("change", close)
    return () => mq.removeEventListener("change", close)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        "pt-[env(safe-area-inset-top)]",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 sm:px-4",
          "mx-3 sm:mx-6 lg:mx-auto",
          scrolled && "glass",
        )}
      >
        <a href="#top" className="flex items-center gap-2 font-heading text-lg font-semibold">
          <img src="/avatar.svg" alt="" width={34} height={34} className="rounded-full" />
          <span>
            {profile.short}
            <span className="text-gradient">.fin</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="rounded-full" onClick={toggle} aria-label="Toggle theme">
            {dark ? <Sun /> : <Moon />}
          </Button>
          <a
            href={profile.resume}
            download
            className={cn(buttonVariants({ size: "sm" }), "btn-gradient hidden rounded-full px-3 sm:inline-flex")}
          >
            <Download /> Resume
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="rounded-full md:hidden" aria-label="Open menu" />}
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="glass w-[78%] border-l">
              <SheetHeader>
                <SheetTitle className="font-heading">Menu</SheetTitle>
              </SheetHeader>
              <ul className="flex flex-col gap-1 px-4">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-3 text-base transition-colors hover:bg-accent"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                <a
                  href={profile.resume}
                  download
                  className={cn(buttonVariants({ size: "lg" }), "btn-gradient h-11 w-full rounded-full")}
                >
                  <Download /> Download resume
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="grid items-center gap-10 pt-28 pb-12 sm:pt-36 lg:grid-cols-[1.25fr_1fr] lg:pt-40">
      <div className="reveal order-2 text-center lg:order-1 lg:text-left">
        <Badge variant="outline" className="glass mb-6 h-7 gap-2 rounded-full px-3 text-xs">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-mint" />
          </span>
          Open to FP&amp;A, valuation &amp; audit roles
        </Badge>
        <h1 className="text-[clamp(2.4rem,6.5vw,4.6rem)] leading-[1.05] font-bold">
          Hi, I'm <span className="text-gradient">{profile.name}</span>{" "}
          <span className="wave" aria-hidden>
            👋
          </span>
        </h1>
        <p className="mt-4 font-heading text-lg text-primary sm:text-xl">{profile.role}</p>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
          I build 3-statement models, DCF valuations and audit reviews in Excel, then explain what they mean for the
          business. <strong className="text-foreground">Global Rank 3</strong> in ACCA UK Taxation.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
          <a
            href={profile.resume}
            download
            className={cn(buttonVariants({ size: "lg" }), "btn-gradient h-11 rounded-full px-5 text-base shadow-lg")}
          >
            <Download /> Download resume
          </a>
          <a
            href="#contact"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "glass h-11 rounded-full px-5 text-base")}
          >
            Let's talk <Sparkles />
          </a>
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground lg:justify-start">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-foreground">
              LinkedIn <ArrowUpRight className="size-3.5" />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1 hover:text-foreground">
              <Mail className="size-3.5" /> Email
            </a>
          </li>
          <li className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" /> {profile.location}
          </li>
        </ul>
      </div>

      <div className="reveal relative order-1 mx-auto w-[min(52vw,340px)] sm:w-[min(60vw,340px)] lg:order-2">
        <div className="floaty relative aspect-square">
          <div className="ring-spin absolute -inset-1.5 rounded-full opacity-80 blur-[2px]" />
          <div className="absolute -inset-0.5 rounded-full bg-background" />
          <img
            src="/avatar.svg"
            alt="Anime-style avatar of Kathiresan with an upward chart badge"
            width={340}
            height={340}
            className="relative size-full rounded-full"
          />
        </div>
        <FloatCard className="-top-2 -left-6 sm:-left-12" value="ACCA ✓" label="Completed Dec 2026" />
        <FloatCard className="top-1/2 -right-6 sm:-right-14" value="Top 1%" label="ACCA best performer" delay />
        <FloatCard className="-bottom-6 left-0 sm:-left-6" value="All India Rank" label={<><b className="text-foreground">#1</b> UK Taxation<br /><b className="text-foreground">#3</b> Financial Reporting</>} />
      </div>
    </section>
  )
}

function FloatCard({ className, value, label, delay }: { className: string; value: string; label: React.ReactNode; delay?: boolean }) {
  return (
    <div
      className={cn("glass floaty absolute rounded-2xl bg-background/70 px-3 py-2 text-left sm:px-4", className)}
      style={delay ? { animationDelay: "-3s" } : undefined}
    >
      <b className="block font-heading text-base text-gradient sm:text-lg">{value}</b>
      <span className="block text-[11px] leading-snug text-muted-foreground sm:text-xs">{label}</span>
    </div>
  )
}

function Ticker() {
  const row = [...ticker, ...ticker]
  return (
    <div className="ticker glass relative -mx-4 overflow-hidden py-3 sm:mx-0 sm:rounded-full" aria-hidden>
      <div className="ticker-track">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-2 px-6 font-heading text-sm tracking-widest whitespace-nowrap">
            {t}
            <span className="text-mint">▲</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Stats() {
  return (
    <section aria-label="Highlights" className="grid grid-cols-2 gap-3 py-12 sm:gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.sub + s.label} className="glass glass-hover reveal rounded-3xl text-center ring-0">
          <CardContent className="py-2">
            <b className="block font-heading text-4xl text-gradient sm:text-5xl">{s.value}</b>
            <p className="mt-1 font-medium">{s.label}</p>
            <p className="text-xs text-muted-foreground">{s.sub}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-12 sm:py-16">
      <SectionTitle index="01">About me</SectionTitle>
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card className="glass reveal rounded-3xl ring-0">
          <CardContent className="space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              I'm a B.Com graduate (2026) from Dwaraka Doss Goverdhan Doss Vaishnav College in Chennai, and I completed
              the <strong className="text-foreground">ACCA</strong> qualification alongside my degree in December 2026. My
              ACCA results put me in the top 1% of candidates worldwide, among the best performers.
            </p>
            <p>
              Most of my work is FP&amp;A and valuation: integrated 3-statement models, rolling forecasts, DCF with comps
              cross-checks, and audit-style reviews of internal controls. I've also worked at a stock broker and at a
              robotics company. I like taking a messy spreadsheet and turning it into a clear decision.
            </p>
          </CardContent>
        </Card>
        <Card className="glass reveal rounded-3xl ring-0">
          <CardHeader>
            <CardTitle className="text-lg">Currently</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              {[
                ["✅", "ACCA completed, Dec 2026"],
                ["🎓", "B.Com graduate, May 2026"],
                ["📊", "Building valuation & FP&A models"],
                ["🔎", "Looking for finance internships & analyst roles"],
              ].map(([e, t]) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-secondary">{e}</span>
                  <span className="pt-1.5">{t}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-16">
      <SectionTitle index="02">Experience</SectionTitle>
      <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
        {experience.map((x) => (
          <li key={x.org} className="reveal relative">
            <span className="absolute top-6 -left-[31px] size-3.5 rounded-full bg-gradient-to-br from-lilac to-rose ring-4 ring-background sm:-left-[39px]" />
            <Card className="glass glass-hover rounded-3xl ring-0">
              <CardHeader>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <CardTitle className="text-lg sm:text-xl">{x.title}</CardTitle>
                  <time className="font-mono text-xs text-muted-foreground">{x.period}</time>
                </div>
                <p className="text-sm">
                  <span className="font-medium text-primary">{x.org}</span>
                  <span className="text-muted-foreground"> · {x.meta}</span>
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-primary">
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <Tags items={x.tags} />
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16">
      <SectionTitle index="03">Projects</SectionTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Card key={p.title} className={cn("glass glass-hover reveal rounded-3xl ring-0", p.wide && "md:col-span-2")}>
            <CardHeader>
              <div className="mb-2 flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-2xl">{p.emoji}</span>
                <time className="font-mono text-xs text-muted-foreground">{p.period}</time>
              </div>
              <CardTitle className="text-lg sm:text-xl">{p.title}</CardTitle>
              {p.subtitle && <p className="text-sm text-muted-foreground">{p.subtitle}</p>}
            </CardHeader>
            <CardContent className="space-y-4">
              {p.metrics && (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl border bg-secondary/50 p-3">
                      <b className="block font-heading text-xl text-gradient">{m.value}</b>
                      <span className="text-xs text-muted-foreground">{m.label}</span>
                    </div>
                  ))}
                </div>
              )}
              <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-primary">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <Tags items={p.tags} />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16">
      <SectionTitle index="04">Skills</SectionTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <Card key={s.title} className="glass glass-hover reveal rounded-3xl ring-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <span aria-hidden>{s.icon}</span> {s.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tags items={s.items} />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

function Awards() {
  return (
    <section id="awards" className="py-12 sm:py-16">
      <SectionTitle index="05">Awards &amp; achievements</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {awards.map((a) => (
          <div key={a.title} className="glass glass-hover reveal flex items-center gap-4 rounded-3xl p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-secondary text-2xl">{a.icon}</span>
            <div>
              <h3 className="font-semibold">{a.title}</h3>
              <p className="text-sm text-muted-foreground">{a.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="py-12 sm:py-16">
      <SectionTitle index="06">Education</SectionTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((e) => (
          <Card key={e.title} className="glass glass-hover reveal rounded-3xl ring-0">
            <CardHeader>
              <GraduationCap className="mb-2 size-6 text-primary" />
              <CardTitle className="text-lg">{e.title}</CardTitle>
              <time className="font-mono text-xs text-muted-foreground">{e.period}</time>
            </CardHeader>
            <CardContent className="text-muted-foreground">{e.detail}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <section id="contact" className="py-12 sm:py-20">
      <div className="glass reveal relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16">
        <div className="absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-lilac/30 blur-3xl" aria-hidden />
        <h2 className="relative text-[clamp(1.8rem,4.5vw,3rem)] leading-tight font-bold">
          Let's build something <span className="text-gradient">that adds up</span> ✨
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-muted-foreground">
          Open to internships and analyst roles in FP&amp;A, valuation, audit and corporate finance. The fastest way to
          reach me is email.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className={cn(buttonVariants({ size: "lg" }), "btn-gradient h-11 max-w-full rounded-full px-5 text-sm sm:text-base")}
          >
            <Mail /> <span className="truncate">{profile.email}</span>
          </a>
          <Button variant="outline" size="lg" className="glass h-11 rounded-full px-5" onClick={copy}>
            {copied ? <Check /> : <Copy />} {copied ? "Copied!" : "Copy email"}
          </Button>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "glass h-11 rounded-full px-5")}
          >
            LinkedIn <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const { dark, toggle } = useTheme()
  useReveal()

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="aurora" aria-hidden>
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>
      <span id="top" />
      <Header dark={dark} toggle={toggle} />
      <main id="main" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Hero />
        <Ticker />
        <Stats />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Awards />
        <Education />
        <Contact />
      </main>
      <Separator className="mx-auto max-w-6xl" />
      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 pb-[calc(2rem+env(safe-area-inset-bottom))] text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · Chennai, India
        </p>
        <a href="#top" className="hover:text-foreground">
          Back to top ↑
        </a>
      </footer>
    </>
  )
}
