import { motion, useReducedMotion } from "motion/react"
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"

const EMAIL = "vipsviper2@gmail.com"

const links = {
  github: "https://github.com/vips725",
  linkedin: "https://www.linkedin.com/in/vipul-raj-shah-72617b388",
  fiverr: "https://www.fiverr.com/vipul_shah77",
  contra: "https://contra.com/vipulrajshah",
  freelancer: "https://www.freelancer.com/u/vipulrajshah",
  skylent: "https://www.linkedin.com/company/skylentglobal",
}

type Project = {
  index: string
  name: string
  tagline: string
  description: string
  stack: string[]
  image: string
  live?: string
  repo: string
  status: string
}

const projects: Project[] = [
  {
    index: "01",
    name: "Money Manager",
    tagline: "Personal finance, engineered properly",
    description:
      "A full-stack finance tracker with JWT-secured accounts, transaction analytics and a clean React dashboard over a Spring Boot API and PostgreSQL.",
    stack: ["React", "Spring Boot", "PostgreSQL", "JWT"],
    image: "/projects/money-manager.png",
    live: "https://frontend-three-navy-63.vercel.app/",
    repo: "https://github.com/vips725/wallet-app",
    status: "Live",
  },
  {
    index: "02",
    name: "Multi-Agent AI Platform",
    tagline: "Six agents. One message box.",
    description:
      "A modular multi-agent system with LangGraph routing across coding, PDF Q&A with RAG, web search, vision, image generation and document workflows.",
    stack: ["LangGraph", "LangChain", "RAG", "Node.js", "Redis"],
    image: "/projects/multi-agent.png",
    live: "https://multi-agent-base-7m8i.vercel.app",
    repo: "https://github.com/vips725/Multi-Agent-Base",
    status: "Live",
  },
  {
    index: "03",
    name: "Uber Maps",
    tagline: "Ride-hailing, split into microservices",
    description:
      "Three Spring Boot services — location, ride and matching — talking over Kafka, with Redis GEO for nearby drivers. Frontend on Vercel, backend on Render.",
    stack: ["Spring Boot", "Kafka", "Redis GEO", "Docker", "Render"],
    image: "/projects/uber-maps.png",
    live: "https://uber-maps-frontend.vercel.app",
    repo: "https://github.com/vips725/Uber_maps_Backend",
    status: "Live",
  },
  {
    index: "04",
    name: "AI SaaS Application",
    tagline: "AI features, productised",
    description:
      "A Next.js and TypeScript SaaS front end wired into AI APIs, with the kind of interface polish that makes a demo feel like a product.",
    stack: ["Next.js", "TypeScript", "AI APIs"],
    image: "/projects/ai-saas.png",
    live: "https://ai-saas-app-eta-amber.vercel.app/",
    repo: "https://github.com/vips725/ai-saas-app",
    status: "Live",
  },
  {
    index: "05",
    name: "Solana Validator Intelligence",
    tagline: "Watching the network's health, in Rust",
    description:
      "A validator reliability engine in Rust — tonic gRPC and Solana RPC feeding PostgreSQL/TimescaleDB, containerised with Docker. Currently in progress.",
    stack: ["Rust", "Solana RPC", "gRPC", "TimescaleDB", "Docker"],
    image: "/projects/solana-validator.png",
    repo: "https://github.com/vips725/Solana_Nodes",
    status: "In progress",
  },
]

const toolbox: { label: string; items: string[] }[] = [
  {
    label: "Backend",
    items: ["Spring Boot", "Node.js", "Express", "Java", "REST APIs", "Kafka"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    label: "Blockchain & AI",
    items: ["Solana", "Rust", "LangGraph", "LangChain", "RAG", "AI APIs"],
  },
  {
    label: "DevOps & Data",
    items: ["Docker", "CI/CD", "Nginx", "PostgreSQL", "Redis", "MongoDB"],
  },
]

const services = [
  {
    q: "Full-stack web applications",
    a: "Spring Boot or Node.js backends with React/Next.js front ends — auth, databases, payments-ready APIs and deployment included. Money Manager and Uber Maps are live examples.",
  },
  {
    q: "Solana programs and dApps",
    a: "Rust programs, wallet flows and validator tooling on Solana. I build in the open — the validator intelligence engine is my current public work.",
  },
  {
    q: "AI agents and RAG assistants",
    a: "LangGraph multi-agent systems, document Q&A with retrieval, and AI features integrated into existing products. The Multi-Agent Platform routes six specialists from one message box.",
  },
  {
    q: "Docker, deployment and CI/CD",
    a: "Containerise it, wire up GitHub Actions, and ship to Render, Vercel or AWS with Nginx and Redis where they earn their place.",
  },
]

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
      {children}
    </p>
  )
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/vipul.jpg"
            alt="Vipul Raj Shah"
            className="h-9 w-9 rounded-full object-cover"
            width={36}
            height={36}
          />
          <span className="font-serif text-lg tracking-tight">
            Vipul Raj Shah
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a className="transition-colors hover:text-foreground" href="#work">
            Work
          </a>
          <a
            className="transition-colors hover:text-foreground"
            href="#experience"
          >
            Experience
          </a>
          <a className="transition-colors hover:text-foreground" href="#about">
            About
          </a>
          <a
            className="transition-colors hover:text-foreground"
            href="#services"
          >
            Services
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild aria-label="GitHub">
            <a href={links.github} target="_blank" rel="noreferrer">
              <Github />
            </a>
          </Button>
          <Button size="sm" asChild>
            <a href={`mailto:${EMAIL}`}>Get in touch</a>
          </Button>
        </div>
      </div>
    </header>
  )
}

function Terminal() {
  const lines: { prompt?: boolean; text: string; accent?: boolean }[] = [
    { prompt: true, text: "whoami" },
    { text: "vipul — full-stack · solana · ai engineer" },
    { prompt: true, text: "status --availability" },
    { text: "remote only · open to internships & freelance, worldwide", accent: true },
    { prompt: true, text: "ls projects/live" },
    { text: "money-manager  multi-agent  uber-maps  ai-saas" },
  ]
  const reduce = useReducedMotion()
  return (
    <div className="overflow-hidden rounded-2xl bg-[#1f1e1b] text-[#e8e6dc] shadow-[0_24px_60px_-24px_rgba(31,30,27,0.45)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="ml-3 font-mono text-xs text-white/50">
          vipul@chennai: ~
        </span>
      </div>
      <div className="space-y-2.5 px-5 py-6 font-mono text-[13px] leading-relaxed sm:text-sm">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.35, duration: 0.4 }}
            className={line.accent ? "text-accent" : undefined}
          >
            {line.prompt && <span className="mr-2 text-accent">$</span>}
            {line.text}
          </motion.p>
        ))}
        <motion.span
          aria-hidden
          className="inline-block h-4 w-2 translate-y-0.5 bg-accent"
          animate={reduce ? undefined : { opacity: [1, 0, 1] }}
          transition={{ duration: 1.1, repeat: Infinity }}
        />
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24">
      <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Remote only</Badge>
              <Badge>
                <MapPin className="mr-1 h-3 w-3" /> Chennai, India
              </Badge>
              <Badge>Open to work</Badge>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-7 font-serif text-5xl leading-[1.04] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              I build software that{" "}
              <em className="text-accent not-italic underline decoration-accent/30 decoration-2 underline-offset-8">
                ships
              </em>
              .
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Full-stack developer, Solana/Rust blockchain developer and AI
              engineer. Spring Boot and Node.js backends, React front ends,
              LangGraph agents — designed carefully, deployed properly.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <a href="#work">
                  See the work <ArrowDown />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={`mailto:${EMAIL}`}>
                  <Mail /> {EMAIL}
                </a>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6">
              {[
                ["4", "live products"],
                ["3 mo", "industry internship"],
                ["2029", "B.E. CSE, CIT"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-serif text-3xl tracking-tight">{value}</dd>
                  <dd className="mt-1 text-xs tracking-wide text-muted-foreground uppercase">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <Terminal />
        </Reveal>
      </div>
    </section>
  )
}

function Marquee() {
  const words = [
    "Spring Boot",
    "Node.js",
    "React",
    "Next.js",
    "Solana",
    "Rust",
    "LangGraph",
    "RAG",
    "Kafka",
    "Docker",
    "PostgreSQL",
    "Redis",
  ]
  const row = [...words, ...words]
  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-border bg-secondary/60 py-4"
    >
      <div className="marquee flex w-max items-center gap-8 pr-8">
        {row.map((word, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-serif text-xl whitespace-nowrap text-muted-foreground italic"
          >
            {word}
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <Reveal>
      <article
        className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
          flip ? "" : ""
        }`}
      >
        <a
          href={project.live ?? project.repo}
          target="_blank"
          rel="noreferrer"
          className={`group block overflow-hidden rounded-2xl border border-border bg-card ${
            flip ? "lg:order-2" : ""
          }`}
        >
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            width={1200}
            height={800}
            className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </a>
        <div className={flip ? "lg:order-1" : ""}>
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm text-accent">
              {project.index}
            </span>
            <Separator className="w-10" />
            <Badge variant={project.live ? "accent" : "secondary"}>
              {project.status}
            </Badge>
          </div>
          <h3 className="mt-5 font-serif text-4xl tracking-tight">
            {project.name}
          </h3>
          <p className="mt-2 font-serif text-xl text-muted-foreground italic">
            {project.tagline}
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {project.live && (
              <Button asChild>
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live site <ArrowUpRight />
                </a>
              </Button>
            )}
            <Button variant="outline" asChild>
              <a href={project.repo} target="_blank" rel="noreferrer">
                <Github /> Source
              </a>
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8">
      <Reveal>
        <SectionLabel>Selected work</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl tracking-tight text-balance sm:text-5xl">
          Projects with live links, not screenshots of promises.
        </h2>
      </Reveal>
      <div className="mt-16 space-y-24">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-y border-border bg-secondary/50"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal>
          <SectionLabel>Experience</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl tracking-tight sm:text-5xl">
            Where I've worked
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-10 lg:grid-cols-[220px_1fr]">
            <div className="font-mono text-sm text-muted-foreground">
              <p>May — Aug 2026</p>
              <p className="mt-1">3 months · Remote</p>
              <p className="mt-1">Odisha, India</p>
            </div>
            <div className="relative border-l border-border pl-8">
              <span className="absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent" />
              <h3 className="font-serif text-3xl tracking-tight">
                Full-Stack Developer Intern
              </h3>
              <a
                href={links.skylent}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-lg text-accent hover:underline"
              >
                <Briefcase className="h-4 w-4" /> Skylent Global
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                Built learning-management features end to end — admin and
                student authentication, course creation, lesson-progress
                tracking, assignment grading and analytics dashboards — and
                ran the stack behind it with Docker, Redis and Nginx.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["LMS", "Docker", "Redis", "Nginx", "Full-stack"].map(
                  (tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ),
                )}
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 grid gap-10 lg:grid-cols-[220px_1fr]">
            <div className="font-mono text-sm text-muted-foreground">
              <p>2025 — 2029</p>
              <p className="mt-1">Chennai, India</p>
            </div>
            <div className="relative border-l border-border pl-8">
              <span className="absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-accent bg-background" />
              <h3 className="font-serif text-3xl tracking-tight">
                B.E. Computer Science Engineering
              </h3>
              <p className="mt-1 text-lg text-muted-foreground">
                Chennai Institute of Technology
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                Second-year student building production systems outside the
                classroom — microservices, Solana programs and AI agents,
                shipped and deployed.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <SectionLabel>About</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
            A student by day, a shipping engineer by night.
          </h2>
          <img
            src="/vipul.jpg"
            alt="Vipul Raj Shah"
            loading="lazy"
            width={800}
            height={800}
            className="mt-10 aspect-square w-full max-w-sm rounded-2xl border border-border object-cover"
          />
        </Reveal>
        <div>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                I'm Vipul, a full-stack developer in Chennai working across
                three worlds that usually don't meet:{" "}
                <span className="text-foreground">Spring Boot and Node.js</span>{" "}
                backends, <span className="text-foreground">Solana programs in Rust</span>,
                and <span className="text-foreground">AI agents with LangGraph and RAG</span>.
              </p>
              <p>
                I care about the unglamorous parts — clean APIs, Dockerised
                deploys, interfaces that don't look machine-generated — and
                about finishing: everything in the work section above is live
                and clickable.
              </p>
              <p>
                I'm available for{" "}
                <span className="text-foreground">
                  remote internships and freelance work, worldwide
                </span>
                . Remote only — college keeps me in Chennai, the work doesn't
                have to be.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <h3 className="mt-12 font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Toolbox
            </h3>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {toolbox.map((group) => (
                <div key={group.label}>
                  <h4 className="font-serif text-xl tracking-tight">
                    {group.label}
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <h3 className="mt-12 font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Interests
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Solana infrastructure, AI agents and retrieval, system design,
              DevOps and cloud deploys, open source — and shipping products
              people can actually open.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-y border-border bg-secondary/50"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <SectionLabel>Services</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
              What I can build for you
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Freelance engagements and remote internships. Fixed scope, live
              demos along the way, deployment included.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {[
                ["Fiverr", links.fiverr],
                ["Contra", links.contra],
                ["Freelancer", links.freelancer],
              ].map(([label, href]) => (
                <Button key={label} variant="outline" size="sm" asChild>
                  <a href={href} target="_blank" rel="noreferrer">
                    {label} <ArrowUpRight />
                  </a>
                </Button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible defaultValue="item-0">
              {services.map((service, i) => (
                <AccordionItem key={service.q} value={`item-${i}`}>
                  <AccordionTrigger>{service.q}</AccordionTrigger>
                  <AccordionContent>{service.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28 text-center sm:px-8">
      <Reveal>
        <SectionLabel>Contact</SectionLabel>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-5xl tracking-tight text-balance sm:text-6xl">
          Have something to build?{" "}
          <em className="text-accent italic">Let's ship it.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
          Remote internships and freelance projects, worldwide. I reply fast
          and demo early.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" variant="accent" asChild>
            <a href={`mailto:${EMAIL}`}>
              <Mail /> {EMAIL}
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              <Linkedin /> LinkedIn
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={links.github} target="_blank" rel="noreferrer">
              <Github /> GitHub
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} Vipul Raj Shah · Chennai, India ·
          Remote worldwide
        </p>
        <p className="font-mono text-xs">ship. learn. repeat.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Experience />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
