import { motion, useReducedMotion } from "motion/react"
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  Wrench,
} from "lucide-react"

import ChatBot from "@/components/ChatBot"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

/* ------------------------------------------------------------------ */
/*  Vipul's portfolio — his original identity, structured properly.    */
/*  Black base · Syne display type · green accent · claymorphism boxes */
/* ------------------------------------------------------------------ */

const EMAIL = "vipsviper2@gmail.com"

const links = {
  github: "https://github.com/vips725",
  linkedin: "https://www.linkedin.com/in/vipul-raj-shah-72617b388",
  fiverr: "https://www.fiverr.com/vipul_shah77",
  contra: "https://contra.com/vipulrajshah",
  freelancer: "https://www.freelancer.com/u/vipulrajshah",
  skylent: "https://www.linkedin.com/company/skylentglobal",
}

const nav = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
]

const stats = [
  { number: "4", label: "Live deployments" },
  { number: "1.3k+", label: "GitHub contributions" },
  { number: "6", label: "AI agents shipped" },
  { number: "3 mo", label: "Internship experience" },
]

type Project = {
  title: string
  desc: string
  img: string
  live: string
  source: string
  tags: string[]
  status: "Live" | "Building"
}

const projects: Project[] = [
  {
    title: "Multi-Agent AI Platform",
    desc: "Six specialist agents — coding, PDF Q&A with RAG, slides, vision, image generation and live web search — routed by LangGraph behind one message box.",
    img: "/projects/multi-agent.png",
    live: "https://multi-agent-base-7m8i.vercel.app",
    source: "https://github.com/vips725/Multi-Agent-Base",
    tags: ["LangGraph", "RAG", "Node.js", "Redis"],
    status: "Live",
  },
  {
    title: "Money Manager",
    desc: "Personal finance tracker with budgets, categories and JWT-secured accounts. Spring Boot API over PostgreSQL, React front end.",
    img: "/projects/money-manager.png",
    live: "https://frontend-three-navy-63.vercel.app/",
    source: "https://github.com/vips725/wallet-app",
    tags: ["Spring Boot", "React", "PostgreSQL", "JWT"],
    status: "Live",
  },
  {
    title: "Uber Maps",
    desc: "Ride-hailing backend as three Spring Boot microservices — location with Redis GEO, rides over Kafka, driver matching — deployed on Render with a Vercel front end.",
    img: "/projects/uber-maps.png",
    live: "https://uber-maps-frontend.vercel.app",
    source: "https://github.com/vips725/Uber_maps_Backend",
    tags: ["Microservices", "Kafka", "Redis GEO", "Docker"],
    status: "Live",
  },
  {
    title: "AI SaaS Application",
    desc: "Subscription AI tools suite built with Next.js and TypeScript on top of modern AI APIs — auth, billing-ready flows and a clean product UI.",
    img: "/projects/ai-saas.png",
    live: "https://ai-saas-app-eta-amber.vercel.app/",
    source: "https://github.com/vips725/ai-saas-app",
    tags: ["Next.js", "TypeScript", "AI APIs"],
    status: "Live",
  },
  {
    title: "Solana Validator Intelligence",
    desc: "Validator reliability engine in Rust — tonic gRPC ingestion of Solana RPC data into PostgreSQL/TimescaleDB, scoring validator health over time.",
    img: "/projects/solana-validator.png",
    live: "https://github.com/vips725/Solana_Nodes",
    source: "https://github.com/vips725/Solana_Nodes",
    tags: ["Rust", "Solana", "gRPC", "TimescaleDB"],
    status: "Building",
  },
]

const skillGroups = [
  {
    title: "Backend",
    items: ["Spring Boot", "Node.js", "Express", "Java", "REST APIs", "Kafka"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "AI & Blockchain",
    items: ["LangGraph", "LangChain", "RAG", "Solana", "Rust", "Anchor"],
  },
  {
    title: "DevOps & Data",
    items: ["Docker", "CI/CD", "Nginx", "PostgreSQL", "Redis", "MongoDB"],
  },
]

const services = [
  {
    title: "Full-stack web app development",
    body: "Spring Boot or Node.js back end with a React / Next.js front end — auth, payments-ready flows, database design and deployment included. Starting at $50 on Fiverr and Contra.",
  },
  {
    title: "AI chatbot & multi-agent systems",
    body: "RAG assistants over your documents, LangGraph agent workflows, and AI features wired into your existing product. Starting at $40.",
  },
  {
    title: "Solana dApp & Rust development",
    body: "Solana programs and tooling in Rust, wallet flows, RPC data pipelines and validator infrastructure. Starting at $60.",
  },
  {
    title: "Dockerize, deploy & CI/CD setup",
    body: "Containerize your app, set up GitHub Actions pipelines and ship to Render, Vercel or AWS with proper env and health checks. Starting at $30.",
  },
]

/* ------------------------------ motion ------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

function Reveal({
  children,
  i = 0,
  className,
}: {
  children: React.ReactNode
  i?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      custom={i}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeader({
  pill,
  title,
  icon,
}: {
  pill: string
  title: string
  icon: React.ReactNode
}) {
  return (
    <Reveal>
      <p className="clay-chip inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium tracking-wide text-neutral-300 uppercase">
        <span className="text-green-400">{icon}</span>
        {pill}
      </p>
      <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
    </Reveal>
  )
}

/* --------------------------- profile card --------------------------- */

function ProfileCard() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="clay relative overflow-hidden p-6 sm:p-7 lg:sticky lg:top-24"
      aria-label="Profile"
    >
      <div
        aria-hidden
        className="clay-blob floaty absolute -top-10 -right-10 size-32 bg-green-400/90"
      />
      <div
        aria-hidden
        className="clay-blob floaty-slow absolute -bottom-14 -left-12 size-28 bg-neutral-700"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <h1 className="font-display text-3xl leading-none font-extrabold text-white">
            Vipul
            <span className="text-green-400">.</span>
          </h1>
          <p className="pt-1 text-right text-xs leading-snug text-neutral-400">
            Full-Stack Developer
            <br />
            Solana · AI Engineer
          </p>
        </div>

        <div className="clay-well mt-6 overflow-hidden p-2">
          <img
            src="/vipul.jpg"
            alt="Vipul Raj Shah"
            className="aspect-[4/3.4] w-full rounded-[16px] object-cover object-top"
            loading="eager"
          />
        </div>

        <dl className="mt-6 space-y-4 text-sm">
          <div>
            <dt className="text-neutral-500">Specialization</dt>
            <dd className="mt-0.5 font-medium text-white">
              Full-stack, AI agents & Solana
            </dd>
          </div>
          <div>
            <dt className="text-neutral-500">Based in</dt>
            <dd className="mt-0.5 flex items-center gap-1.5 font-medium text-white">
              <MapPin className="size-4 text-green-400" aria-hidden />
              Chennai, India · Remote only
            </dd>
          </div>
          <div>
            <dt className="text-neutral-500">Status</dt>
            <dd className="mt-1.5">
              <span className="clay-chip inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-green-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-green-400" />
                </span>
                Open to remote work worldwide
              </span>
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex gap-3">
          {[
            { href: links.github, label: "GitHub", Icon: Github },
            { href: links.linkedin, label: "LinkedIn", Icon: Linkedin },
            { href: `mailto:${EMAIL}`, label: "Email", Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
              className="clay-sm flex size-11 items-center justify-center rounded-full text-neutral-300 transition-colors hover:text-green-400"
            >
              <Icon className="size-5" />
            </motion.a>
          ))}
        </div>

        <motion.a
          href={`mailto:${EMAIL}`}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="clay-green font-display mt-6 flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold"
        >
          Let&apos;s Work
          <ArrowUpRight className="size-5" aria-hidden />
        </motion.a>
      </div>
    </motion.aside>
  )
}

/* ------------------------------ projects ----------------------------- */

function ProjectBox({ project, i }: { project: Project; i: number }) {
  return (
    <Reveal i={i % 2} className="h-full">
      <motion.article
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="clay group relative flex h-full flex-col p-4 sm:p-5"
      >
        {/* Whole box is the link to the deployed project */}
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} — open ${project.status === "Live" ? "live site" : "repository"}`}
          className="absolute inset-0 z-10 rounded-[30px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-400"
        />

        <div className="clay-well relative overflow-hidden p-2">
          <img
            src={project.img}
            alt={`${project.title} preview`}
            loading="lazy"
            className="aspect-video w-full rounded-[15px] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <span
            className={`absolute top-4 left-4 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase ${
              project.status === "Live"
                ? "bg-green-400 text-black"
                : "bg-neutral-800/90 text-neutral-200"
            }`}
          >
            {project.status}
          </span>
          <span className="clay-chip absolute right-4 bottom-4 flex size-9 items-center justify-center rounded-full text-white transition-colors group-hover:text-green-400">
            <ArrowUpRight className="size-4.5" aria-hidden />
          </span>
        </div>

        <h3 className="font-display mt-5 text-xl font-bold text-white">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
          {project.desc}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="clay-chip px-3 py-1 text-xs font-medium text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/6 pt-4 text-sm">
          <span className="font-semibold text-green-400">
            {project.status === "Live" ? "Visit live site" : "View progress"}
            <ArrowUpRight className="ml-1 inline size-4" aria-hidden />
          </span>
          <a
            href={project.source}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-20 inline-flex items-center gap-1.5 font-medium text-neutral-400 transition-colors hover:text-white"
          >
            <Github className="size-4" aria-hidden />
            Source
          </a>
        </div>
      </motion.article>
    </Reveal>
  )
}

/* -------------------------------- app -------------------------------- */

export default function App() {
  const reduce = useReducedMotion()

  return (
    <div className="relative min-h-dvh">
      {/* quiet dotted texture + matte clay shapes, from the original design */}
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[560px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="clay-blob floaty-slow pointer-events-none absolute top-40 -left-24 hidden size-44 bg-neutral-800 lg:block" />
      <div aria-hidden className="clay-blob floaty pointer-events-none absolute top-[720px] -right-20 hidden size-36 bg-green-400/80 lg:block" />

      {/* nav */}
      <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Main"
          className="clay-sm mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-5"
        >
          <a href="#home" className="font-display text-lg font-extrabold text-white">
            Vipul<span className="text-green-400">.</span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-1.5 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/6 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <motion.a
            href="#contact"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            className="clay-green px-4 py-2 text-sm font-bold"
          >
            Hire me
          </motion.a>
        </nav>
      </header>

      <main className="relative mx-auto grid max-w-7xl gap-8 px-4 pt-8 pb-20 sm:px-6 lg:grid-cols-[370px_minmax(0,1fr)] lg:gap-10 lg:pt-12">
        <ProfileCard />

        <div className="min-w-0">
          {/* hero */}
          <section id="home" className="scroll-mt-28">
            <Reveal>
              <p className="clay-chip inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium tracking-wide text-neutral-300 uppercase">
                <Sparkles className="size-3.5 text-green-400" aria-hidden />
                Introduction
              </p>
            </Reveal>
            <Reveal i={1}>
              <h2 className="font-display mt-5 max-w-2xl text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                I&apos;m Vipul Shah,{" "}
                <span className="text-green-400">Full-Stack Developer</span>{" "}
                and AI Engineer
              </h2>
            </Reveal>
            <Reveal i={2}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400">
                I build and ship complete products — Spring Boot and Node.js
                back ends, React front ends, LangGraph AI agents and Solana
                programs in Rust. College student in Chennai, working remote
                with clients and teams worldwide.
              </p>
            </Reveal>
            <Reveal i={3}>
              <div className="mt-7 flex flex-wrap gap-3">
                <motion.a
                  href="#projects"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="clay-green font-display inline-flex items-center gap-2 px-6 py-3 font-bold"
                >
                  My Projects
                  <ArrowUpRight className="size-4.5" aria-hidden />
                </motion.a>
                <motion.a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="clay-sm font-display inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white"
                >
                  <Github className="size-4.5" aria-hidden />
                  GitHub
                </motion.a>
              </div>
            </Reveal>

            {/* stats — the original clay stat boxes */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} i={i}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="clay-sm flex flex-col items-center px-3 py-5 text-center"
                  >
                    <p className="font-display text-2xl font-extrabold text-green-400 tabular-nums">
                      {s.number}
                    </p>
                    <p className="mt-1 text-xs text-neutral-400">{s.label}</p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* skills marquee */}
          <div
            aria-hidden
            className="mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
          >
            <div className="marquee flex w-max items-center gap-3 pr-3">
              {[...skillGroups.flatMap((g) => g.items), ...skillGroups.flatMap((g) => g.items)].map(
                (skill, i) => (
                  <span
                    key={i}
                    className="clay-chip px-4 py-1.5 text-sm font-medium whitespace-nowrap text-neutral-300"
                  >
                    {skill}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* about */}
          <section id="about" className="mt-20 scroll-mt-28">
            <SectionHeader
              pill="About"
              title="Transforming complexity into effortless design"
              icon={<Sparkles className="size-3.5" aria-hidden />}
            />
            <Reveal i={1}>
              <div className="clay mt-6 p-6 sm:p-8">
                <p className="leading-relaxed text-neutral-300">
                  From curiosity to mastery, my journey has been late-night
                  debugging sessions, breakthrough moments of clarity, and a
                  relentless pursuit of building things that actually ship.
                  What began as a fascination with how systems work became
                  disciplined work across languages, frameworks and
                  architectures — microservices with Kafka, multi-agent AI
                  systems, and Solana infrastructure in Rust.
                </p>
                <p className="mt-4 leading-relaxed text-neutral-400">
                  I&apos;m a second-year B.E. Computer Science student at
                  Chennai Institute of Technology (2029), available for remote
                  internships of 3–6 months and freelance projects, starting
                  immediately.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Remote only", "Chennai, India", "CIT · 2029", "Starts immediately"].map(
                    (chip) => (
                      <Badge
                        key={chip}
                        variant="outline"
                        className="clay-chip border-0 px-3 py-1 text-xs text-neutral-200"
                      >
                        {chip}
                      </Badge>
                    ),
                  )}
                </div>
              </div>
            </Reveal>
          </section>

          {/* projects — separate column boxes, whole box clickable */}
          <section id="projects" className="mt-20 scroll-mt-28">
            <SectionHeader
              pill="Projects"
              title="Things I have built & deployed"
              icon={<Rocket className="size-3.5" aria-hidden />}
            />
            <Reveal i={1}>
              <p className="mt-3 max-w-xl text-sm text-neutral-400">
                Every box opens the deployed project. Source code is linked
                inside each card.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {projects.map((project, i) => (
                <ProjectBox key={project.title} project={project} i={i} />
              ))}

              {/* closing box keeps the grid rhythm */}
              <Reveal i={1} className="h-full">
                <motion.a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -8 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="clay group flex h-full min-h-56 flex-col items-start justify-between p-6"
                >
                  <span className="clay-sm flex size-12 items-center justify-center rounded-full text-green-400">
                    <Code2 className="size-6" aria-hidden />
                  </span>
                  <span>
                    <span className="font-display block text-xl font-bold text-white">
                      More on GitHub
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-neutral-400">
                      Hackathon builds, Solana experiments, DSA and everything
                      in between — 1.3k+ contributions and counting.
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-400">
                      github.com/vips725
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </span>
                  </span>
                </motion.a>
              </Reveal>
            </div>
          </section>

          {/* experience */}
          <section id="experience" className="mt-20 scroll-mt-28">
            <SectionHeader
              pill="Experience"
              title="Where I have worked & studied"
              icon={<Briefcase className="size-3.5" aria-hidden />}
            />
            <div className="clay mt-8 p-6 sm:p-8">
              <div className="relative space-y-10 border-l-2 border-dashed border-neutral-700 pl-7">
                <Reveal>
                  <div className="relative">
                    <span className="clay-green absolute top-1 -left-[37px] flex size-5 items-center justify-center rounded-full">
                      <span className="size-1.5 rounded-full bg-black" />
                    </span>
                    <p className="font-mono text-xs tracking-wide text-green-400 uppercase">
                      May – Aug 2026 · 3 months · Remote
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-bold text-white">
                      Full-Stack Developer Intern —{" "}
                      <a
                        href={links.skylent}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-green-400/50 decoration-2 underline-offset-4 transition-colors hover:text-green-300"
                      >
                        Skylent Global
                      </a>
                    </h3>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-400">
                      <li>
                        Built LMS features end to end: admin/student auth,
                        course creation, lesson-progress tracking, assignment
                        grading and analytics dashboards.
                      </li>
                      <li>
                        Ran the stack on Docker with Redis caching behind
                        Nginx, keeping deploys repeatable for the team.
                      </li>
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["React", "Node.js", "Docker", "Redis", "Nginx"].map((t) => (
                        <span key={t} className="clay-chip px-3 py-1 text-xs text-neutral-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal i={1}>
                  <div className="relative">
                    <span className="clay-sm absolute top-1 -left-[37px] flex size-5 items-center justify-center rounded-full">
                      <GraduationCap className="size-3 text-green-400" aria-hidden />
                    </span>
                    <p className="font-mono text-xs tracking-wide text-neutral-400 uppercase">
                      2025 – 2029 · Chennai
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-bold text-white">
                      B.E. Computer Science Engineering
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                      Chennai Institute of Technology. Second year, building
                      production projects alongside coursework — available for
                      remote internships during term.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* skills */}
          <section id="skills" className="mt-20 scroll-mt-28">
            <SectionHeader
              pill="Toolbox"
              title="Tools I reach for"
              icon={<Wrench className="size-3.5" aria-hidden />}
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {skillGroups.map((group, gi) => (
                <Reveal key={group.title} i={gi % 2} className="h-full">
                  <div className="clay h-full p-6">
                    <h3 className="font-display text-base font-bold text-white">
                      {group.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <motion.span
                          key={item}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="clay-chip cursor-default px-3.5 py-1.5 text-sm font-medium text-neutral-200"
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* services */}
            <Reveal className="mt-5">
              <div className="clay p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-white">
                  Work with me
                </h3>
                <p className="mt-2 text-sm text-neutral-400">
                  Freelance services, remote worldwide. Fixed starting prices,
                  no surprises.
                </p>
                <Accordion type="single" collapsible className="mt-4">
                  {services.map((service) => (
                    <AccordionItem
                      key={service.title}
                      value={service.title}
                      className="border-white/8"
                    >
                      <AccordionTrigger className="font-display text-left font-semibold text-white hover:no-underline">
                        {service.title}
                      </AccordionTrigger>
                      <AccordionContent className="leading-relaxed text-neutral-400">
                        {service.body}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <div className="mt-6 flex flex-wrap gap-3">
                  {[
                    { label: "Fiverr", href: links.fiverr },
                    { label: "Contra", href: links.contra },
                    { label: "Freelancer", href: links.freelancer },
                  ].map(({ label, href }) => (
                    <Button
                      key={label}
                      asChild
                      variant="outline"
                      className="clay-sm rounded-full border-0 px-5 font-semibold text-white hover:text-green-300"
                    >
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {label}
                        <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    </Button>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          {/* contact */}
          <section id="contact" className="mt-20 scroll-mt-28">
            <Reveal>
              <div className="clay relative overflow-hidden p-8 text-center sm:p-12">
                <div
                  aria-hidden
                  className={`clay-blob absolute -top-12 -right-12 size-36 bg-green-400/90 ${reduce ? "" : "floaty"}`}
                />
                <div
                  aria-hidden
                  className={`clay-blob absolute -bottom-16 -left-12 size-32 bg-neutral-700 ${reduce ? "" : "floaty-slow"}`}
                />
                <div className="relative">
                  <p className="clay-chip inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium tracking-wide text-neutral-300 uppercase">
                    <Mail className="size-3.5 text-green-400" aria-hidden />
                    Contact
                  </p>
                  <h2 className="font-display mx-auto mt-5 max-w-lg text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Let&apos;s build something that ships
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
                    Remote internships and freelance projects, worldwide. I
                    reply fast — usually the same day.
                  </p>
                  <motion.a
                    href={`mailto:${EMAIL}`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="clay-green font-display mt-8 inline-flex items-center gap-2 px-7 py-3.5 font-bold break-all"
                  >
                    <Mail className="size-5 shrink-0" aria-hidden />
                    {EMAIL}
                  </motion.a>
                </div>
              </div>
            </Reveal>
          </section>

          <footer className="mt-14 flex flex-col items-center justify-between gap-3 text-center text-sm text-neutral-500 sm:flex-row sm:text-left">
            <p>
              © {new Date().getFullYear()} Vipul Raj Shah · Chennai, India
            </p>
            <p className="font-mono text-xs tracking-wide uppercase">
              ship. learn. repeat.
            </p>
          </footer>
        </div>
      </main>
      <ChatBot />
    </div>
  )
}