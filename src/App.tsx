import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react"
import ChatBot from "./components/ChatBot"

/* Layout inspired by the animated 3D portfolio in the reference video
   (loading → landing avatar → about → what I do → career → work →
   techstack spheres → contact). All code and content are Vipul's own. */

const PROJECTS = [
  {
    title: "Multi-Agent AI Platform",
    desc: "Six AI agents — chat, coding, PDF/RAG, PPT, vision, search — in one message box.",
    tags: ["LangGraph", "RAG", "Node.js", "Redis"],
    img: "/projects/multi-agent.png",
    live: "https://multi-agent-base-7m8i.vercel.app",
    repo: "https://github.com/vips725/Multi-Agent-Base",
    status: "Live",
  },
  {
    title: "Money Manager",
    desc: "Personal finance app with JWT auth, budgets and analytics dashboards.",
    tags: ["React", "Spring Boot", "PostgreSQL", "JWT"],
    img: "/projects/money-manager.png",
    live: "https://frontend-three-navy-63.vercel.app/",
    repo: "https://github.com/vips725/wallet-app",
    status: "Live",
  },
  {
    title: "Uber Maps Backend",
    desc: "Ride-hailing microservices: location, ride and matching with Kafka events.",
    tags: ["Spring Boot", "Kafka", "Redis GEO", "Docker"],
    img: "/projects/uber-maps.png",
    live: "https://uber-maps-frontend.vercel.app",
    repo: "https://github.com/vips725/Uber_maps_Backend",
    status: "Live",
  },
  {
    title: "AI SaaS Application",
    desc: "Next.js SaaS with AI APIs, auth and a polished product dashboard.",
    tags: ["Next.js", "TypeScript", "AI APIs"],
    img: "/projects/ai-saas.png",
    live: "https://ai-saas-app-eta-amber.vercel.app/",
    repo: "https://github.com/vips725/ai-saas-app",
    status: "Live",
  },
  {
    title: "Solana Validator Engine",
    desc: "Validator intelligence & reliability engine in Rust — gRPC, RPC, TimescaleDB.",
    tags: ["Rust", "Solana", "gRPC", "TimescaleDB"],
    img: "/projects/solana-validator.png",
    live: "https://github.com/vips725/Solana_Nodes",
    repo: "https://github.com/vips725/Solana_Nodes",
    status: "Building",
  },
]

const STACK = [
  "React", "Next.js", "TypeScript", "Spring Boot", "Node.js", "Rust",
  "Solana", "Python", "PostgreSQL", "Redis", "Kafka", "Docker",
  "LangGraph", "Tailwind", "AWS", "Git",
]

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/vips725", Icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vipul-raj-shah-72617b388", Icon: Linkedin },
  { label: "Email", href: "mailto:vipsviper2@gmail.com", Icon: Mail },
]

function Reveal({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Reveal>
      <h2 className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-6xl">
        {children}
      </h2>
    </Reveal>
  )
}

function Loader({ done }: { done: () => void }) {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const t = setInterval(() => {
      setPct((p) => {
        if (p >= 100) { clearInterval(t); setTimeout(done, 250); return 100 }
        return p + Math.ceil(Math.random() * 14)
      })
    }, 70)
    return () => clearInterval(t)
  }, [done])
  return (
    <motion.div
      exit={{ y: "-100%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#060608]"
      aria-hidden
    >
      <p className="font-display text-2xl font-bold tracking-[0.35em] text-zinc-300">
        VIPUL<span className="text-violet-400">.</span>DEV
      </p>
      <p className="mt-4 font-mono text-sm text-violet-300">{Math.min(pct, 100)}%</p>
      <div className="mt-3 h-[3px] w-52 overflow-hidden rounded-full bg-zinc-800">
        <div className="h-full bg-violet-500 transition-all duration-150" style={{ width: `${Math.min(pct, 100)}%` }} />
      </div>
    </motion.div>
  )
}

function Avatar() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 140, damping: 16 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 140, damping: 16 })
  return (
    <div
      ref={ref}
      className="relative mx-auto w-[min(78vw,430px)] [perspective:1100px]"
      onMouseMove={(e) => {
        if (reduce || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onMouseLeave={() => { mx.set(0); my.set(0) }}
    >
      <div className="absolute inset-6 rounded-full bg-violet-600/35 blur-3xl" aria-hidden />
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
        <div className="floaty overflow-hidden rounded-[2.2rem] border border-violet-300/25 shadow-[0_50px_110px_rgba(76,29,149,0.55)]">
          <img
            src="/avatar.png"
            alt="3D avatar of Vipul Raj Shah"
            className="aspect-square w-full object-cover"
            loading="eager"
          />
        </div>
        <div
          className="absolute -left-4 top-8 rounded-2xl border border-white/10 bg-[#12121a]/90 px-3.5 py-2 font-mono text-[11px] text-violet-200 backdrop-blur sm:-left-10"
          style={{ transform: "translateZ(55px)" }}
        >
          Solana · Rust
        </div>
        <div
          className="absolute -right-3 bottom-16 rounded-2xl border border-white/10 bg-[#12121a]/90 px-3.5 py-2 font-mono text-[11px] text-violet-200 backdrop-blur sm:-right-8"
          style={{ transform: "translateZ(55px)" }}
        >
          Spring Boot · React
        </div>
        <div
          className="absolute -bottom-4 left-8 flex items-center gap-2 rounded-full border border-white/10 bg-[#12121a]/90 px-3.5 py-2 text-[11px] font-medium backdrop-blur"
          style={{ transform: "translateZ(55px)" }}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Open to remote work
        </div>
      </motion.div>
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  return (
    <div className="min-h-dvh bg-[#060608] text-zinc-100 antialiased">
      <AnimatePresence>{loading && <Loader done={() => setLoading(false)} />}</AnimatePresence>

      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#060608]/80 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
          <a href="#top" className="font-display text-lg font-extrabold tracking-[0.25em]">
            VIPUL<span className="text-violet-400">.</span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            {[["About", "#about"], ["What I Do", "#what-i-do"], ["Career", "#career"], ["Work", "#work"], ["Contact", "#contact"]].map(([l, h]) => (
              <a key={h} href={h} className="transition hover:text-violet-300">{l}</a>
            ))}
          </div>
          <a
            href="mailto:vipsviper2@gmail.com"
            className="rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
          >
            Hire Me
          </a>
        </nav>
      </header>

      {/* Fixed social rail */}
      <div className="fixed bottom-0 left-5 z-40 hidden flex-col items-center gap-4 lg:flex">
        {SOCIALS.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
            className="text-zinc-400 transition hover:-translate-y-0.5 hover:text-violet-300">
            <Icon size={19} />
          </a>
        ))}
        <span className="h-24 w-px bg-zinc-700" aria-hidden />
      </div>

      <main id="top">
        {/* Landing */}
        <section className="relative flex min-h-dvh flex-col justify-center overflow-hidden px-5 pb-20 pt-28 sm:px-8">
          <p aria-hidden className="outline-text pointer-events-none absolute left-1/2 top-[16%] -translate-x-1/2 whitespace-nowrap font-display text-[19vw] font-extrabold uppercase leading-none opacity-60">
            Developer
          </p>
          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_auto_1fr]">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="text-center lg:text-left">
              <p className="font-mono text-sm tracking-widest text-violet-300">Hello! I'm</p>
              <h1 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.95] sm:text-7xl">
                Vipul<br />Raj Shah
              </h1>
              <p className="mx-auto mt-5 flex max-w-sm items-center justify-center gap-1.5 text-sm text-zinc-400 lg:mx-0 lg:justify-start">
                <MapPin size={14} className="text-violet-400" /> Chennai, India · Remote worldwide
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3 }}>
              <Avatar />
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="text-center lg:text-right">
              <p className="font-mono text-sm tracking-widest text-violet-300">A Full-Stack</p>
              <p className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.98] sm:text-6xl">
                Developer<br />
                <span className="text-violet-400">&amp; AI</span><br />
                Engineer
              </p>
              <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-zinc-400 lg:ml-auto">
                Spring Boot · Node.js · React · Solana/Rust · LangGraph/RAG · DevOps.
                I build software that ships.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-end">
                <a href="#work" className="rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500">
                  View My Work
                </a>
                <a href="#contact" className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold transition hover:border-violet-400 hover:text-violet-300">
                  Contact Me
                </a>
              </div>
            </motion.div>
          </div>
          <a href="#about" aria-label="Scroll down" className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-zinc-500">
            Scroll
            <span className="flex h-9 w-6 justify-center rounded-full border border-zinc-700 pt-2">
              <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-violet-400" />
            </span>
            <ArrowDown size={13} className="sr-only" />
          </a>
        </section>

        {/* Marquee */}
        <div className="overflow-hidden border-y border-white/5 py-4" aria-hidden>
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-lg font-bold uppercase text-zinc-600">
            {[...STACK, ...STACK].map((s, i) => (
              <span key={i} className="flex items-center gap-10">{s}<span className="text-violet-500">✦</span></span>
            ))}
          </div>
        </div>

        {/* About */}
        <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
          <SectionTitle>About <span className="text-violet-400">Me</span></SectionTitle>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <p className="text-xl leading-relaxed text-zinc-300 sm:text-2xl">
                I'm a full-stack developer, Solana/Rust blockchain developer, AI engineer
                and DevOps practitioner who blends solid engineering with interactive design.
              </p>
              <p className="mt-5 leading-relaxed text-zinc-400">
                2nd-year B.E. Computer Science student at Chennai Institute of Technology
                (graduating 2029). I have shipped production-style systems end to end —
                microservices with Kafka and Redis, multi-agent AI platforms with RAG,
                and deployed products real people can click. Available for remote
                internships and freelance work, worldwide.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                {[["5+", "Shipped projects"], ["3 mo", "Skylent internship"], ["6", "AI agents built"], ["100%", "Remote ready"]].map(([n, l]) => (
                  <div key={l} className="rounded-3xl border border-white/8 bg-[#0d0d12] p-5">
                    <p className="font-display text-3xl font-extrabold text-violet-300">{n}</p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-zinc-500">{l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* What I Do */}
        <section id="what-i-do" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
          <SectionTitle>What <span className="text-violet-400">I Do</span></SectionTitle>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                n: "01", t: "Development",
                d: "Full-stack products with Spring Boot, Node.js, React and Next.js — clean APIs, auth, PostgreSQL, Redis, Kafka microservices, Docker deploys on Render/Vercel.",
                tags: ["Spring Boot", "Node.js", "React", "Next.js", "PostgreSQL", "Docker"],
              },
              {
                n: "02", t: "Blockchain & AI",
                d: "Solana programs and validator tooling in Rust, plus multi-agent AI systems with LangGraph, LangChain and RAG pipelines that answer from your data.",
                tags: ["Solana", "Rust", "LangGraph", "RAG", "gRPC", "AI Agents"],
              },
            ].map((c, i) => (
              <Reveal key={c.n} delay={i * 0.1}>
                <article className="group h-full rounded-[2rem] border border-white/8 bg-[#0d0d12] p-8 transition hover:border-violet-400/40">
                  <p className="font-mono text-sm text-violet-400">{c.n}</p>
                  <h3 className="mt-3 font-display text-3xl font-extrabold uppercase">{c.t}</h3>
                  <p className="mt-4 leading-relaxed text-zinc-400">{c.d}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span key={t} className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300">{t}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Career */}
        <section id="career" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
          <SectionTitle>My Career <span className="text-violet-400">&amp; Experience</span></SectionTitle>
          <div className="relative mt-14 space-y-0 border-l border-zinc-800 pl-8 sm:ml-40">
            {[
              {
                when: "NOW", role: "Open to Remote Internships & Freelance",
                org: "Worldwide · Remote only",
                d: "Full-stack, Solana and AI roles. Available to start anytime, 3 or 6 months, full-time remote.",
              },
              {
                when: "2026", role: "Full-Stack Developer Intern",
                org: "Skylent Global · Odisha (Remote) · 3 months, May–Aug 2026",
                d: "Built LMS features — admin/student auth, course creation, lesson-progress tracking, assignment grading, analytics dashboards. Docker, Redis and Nginx stack.",
                href: "https://www.linkedin.com/company/skylentglobal",
              },
              {
                when: "2025 — 2029", role: "B.E. Computer Science Engineering",
                org: "Chennai Institute of Technology, Chennai",
                d: "2nd-year student building production projects alongside coursework — microservices, AI agents and Solana infrastructure.",
              },
            ].map((e, i) => (
              <Reveal key={e.role} delay={i * 0.08} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-4 border-[#060608] bg-violet-500" aria-hidden />
                <p className="font-mono text-sm font-semibold tracking-widest text-violet-300 sm:absolute sm:-left-48 sm:top-1 sm:w-32 sm:text-right">
                  {e.when}
                </p>
                <h3 className="font-display text-2xl font-bold">{e.role}</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {e.href ? (
                    <a href={e.href} target="_blank" rel="noreferrer" className="underline decoration-violet-400/50 underline-offset-4 hover:text-violet-300">{e.org}</a>
                  ) : e.org}
                </p>
                <p className="mt-3 max-w-2xl leading-relaxed text-zinc-400">{e.d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Work */}
        <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
          <SectionTitle>My <span className="text-violet-400">Work</span></SectionTitle>
          <p className="mt-4 text-zinc-400">Click any project box to open the deployed site.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <a
                  href={p.live} target="_blank" rel="noreferrer"
                  aria-label={`${p.title} — open deployed project`}
                  className="group block h-full overflow-hidden rounded-[1.8rem] border border-white/8 bg-[#0d0d12] transition duration-300 hover:-translate-y-1.5 hover:border-violet-400/50"
                >
                  <div className="relative overflow-hidden">
                    <img src={p.img} alt={`${p.title} preview`} loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold ${p.status === "Live" ? "bg-emerald-400 text-emerald-950" : "bg-amber-300 text-amber-950"}`}>
                      {p.status}
                    </span>
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-xs text-violet-400">0{i + 1}</p>
                    <h3 className="mt-1.5 font-display text-xl font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full bg-zinc-800/80 px-2.5 py-1 text-[11px] text-zinc-300">{t}</span>
                      ))}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.16}>
              <a href="https://github.com/vips725" target="_blank" rel="noreferrer"
                className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 rounded-[1.8rem] border border-dashed border-zinc-700 p-8 text-center transition hover:border-violet-400/60">
                <Github size={34} className="text-violet-300" />
                <p className="font-display text-xl font-bold">More on GitHub</p>
                <p className="text-sm text-zinc-400">github.com/vips725</p>
              </a>
            </Reveal>
          </div>
        </section>

        {/* Tech stack spheres */}
        <section className="overflow-hidden px-5 py-24 sm:px-8 sm:py-32" aria-label="Tech stack">
          <div className="mx-auto max-w-7xl">
            <SectionTitle>My <span className="text-violet-400">Techstack</span></SectionTitle>
          </div>
          <div className="mx-auto mt-16 flex max-w-5xl flex-wrap items-center justify-center gap-5 sm:gap-7">
            {STACK.map((s, i) => {
              const size = [118, 92, 104, 84, 96, 88][i % 6]
              return (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 8) * 0.06, type: "spring", stiffness: 160, damping: 15 }}
                  className="sphere floaty flex items-center justify-center text-center"
                  style={{ width: size, height: size, animationDelay: `${(i % 7) * 0.45}s` }}
                >
                  <span className="px-2 text-[12px] font-bold leading-tight text-white drop-shadow sm:text-[13px]">{s}</span>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
          <SectionTitle>Contact</SectionTitle>
          <Reveal className="mt-10">
            <p className="max-w-2xl text-lg leading-relaxed text-zinc-400">
              Have a remote internship, freelance project, or just want to talk Solana,
              microservices or AI agents? My inbox is open.
            </p>
            <a href="mailto:vipsviper2@gmail.com"
              className="mt-8 inline-block break-all font-display text-2xl font-extrabold text-violet-300 underline decoration-violet-500/40 underline-offset-8 transition hover:text-violet-200 sm:text-4xl">
              vipsviper2@gmail.com
            </a>
            <div className="mt-12 flex flex-wrap gap-3">
              {[
                ["GitHub", "https://github.com/vips725"],
                ["LinkedIn", "https://www.linkedin.com/in/vipul-raj-shah-72617b388"],
                ["Fiverr", "https://www.fiverr.com/vipul_shah77"],
                ["Contra", "https://contra.com/vipulrajshah"],
                ["Freelancer", "https://www.freelancer.com/u/vipulrajshah"],
              ].map(([l, h]) => (
                <a key={l} href={h} target="_blank" rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-full border border-zinc-700 px-5 py-2.5 text-sm font-medium transition hover:border-violet-400 hover:text-violet-300">
                  {l} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-white/5 px-5 py-8 text-center text-sm text-zinc-500">
        © 2026 Vipul Raj Shah · Chennai, India · Remote worldwide · Ship. Learn. Repeat.
      </footer>

      <ChatBot />
    </div>
  )
}
