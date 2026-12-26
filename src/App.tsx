import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  ArrowDown,
  ArrowUpRight,
  Blocks,
  BrainCircuit,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react"
import ChatBot from "./components/ChatBot"

gsap.registerPlugin(ScrollTrigger)

const EMAIL = "vipsviper2@gmail.com"
const GITHUB = "https://github.com/vips725"
const LINKEDIN = "https://www.linkedin.com/in/vipul-raj-shah-72617b388"

const PROJECTS = [
  {
    n: "01",
    title: "Multi-Agent AI Platform",
    desc: "Six specialist AI agents — chat, coding, PDF/RAG, slides, vision and search — behind one message box. LangGraph orchestration, streaming replies, Google auth.",
    img: "/projects/multi-agent.png",
    live: "https://multi-agent-base-7m8i.vercel.app",
    repo: "https://github.com/vips725/Multi-Agent-Base",
    tags: ["LangGraph", "RAG", "Node.js", "React"],
    status: "Live",
  },
  {
    n: "02",
    title: "Money Manager",
    desc: "Personal finance tracker with budgets, categories and analytics dashboards. Spring Boot REST API, JWT auth, PostgreSQL.",
    img: "/projects/money-manager.png",
    live: "https://frontend-three-navy-63.vercel.app/",
    repo: "https://github.com/vips725/wallet-app",
    tags: ["Spring Boot", "React", "PostgreSQL", "JWT"],
    status: "Live",
  },
  {
    n: "03",
    title: "Uber Maps — Ride Hailing",
    desc: "Three Spring Boot microservices — location (Redis GEO), ride, matching (Kafka) — with a live map frontend, driver simulation, routes and fares.",
    img: "/projects/uber-maps.png",
    live: "https://uber-maps-frontend.vercel.app",
    repo: "https://github.com/vips725/Uber_maps_Backend",
    tags: ["Microservices", "Kafka", "Redis", "Docker"],
    status: "Live",
  },
  {
    n: "04",
    title: "AI SaaS Application",
    desc: "Next.js SaaS with AI generation tools, subscriptions-ready architecture and a polished product UI.",
    img: "/projects/ai-saas.png",
    live: "https://ai-saas-app-eta-amber.vercel.app/",
    repo: "https://github.com/vips725/ai-saas-app",
    tags: ["Next.js", "TypeScript", "AI APIs"],
    status: "Live",
  },
  {
    n: "05",
    title: "CIN Checker",
    desc: "Paste CINs and LLPINs, get instant validation with exact errors — listed/unlisted, state, incorporation year, company type, colour-coded segment breakdown and CSV export. Built for CAs, lawyers and business owners.",
    img: "/projects/cin-checker.svg",
    live: "https://cin-checker-eight.vercel.app",
    repo: "https://github.com/vips725/cin-checker",
    tags: ["React", "Tailwind", "shadcn/ui", "Validation"],
    status: "Live",
  },
  {
    n: "06",
    title: "Solana Validator Intelligence",
    desc: "Rust engine watching Solana validators over gRPC and RPC — reliability scoring, TimescaleDB storage, alerting. In active development.",
    img: "/projects/solana-validator.png",
    live: "https://github.com/vips725/Solana_Nodes",
    repo: "https://github.com/vips725/Solana_Nodes",
    tags: ["Rust", "Solana", "gRPC", "TimescaleDB"],
    status: "Building",
  },
]

const TECH = [
  "React", "Next.js", "TypeScript", "Spring Boot", "Node.js", "Rust",
  "Solana", "PostgreSQL", "Redis", "Kafka", "Docker", "LangGraph",
  "Tailwind", "MongoDB", "AWS", "Git",
]

const CAREER = [
  {
    when: "NOW",
    role: "Full-Stack · Solana · AI Engineer",
    org: "Remote, worldwide",
    desc: "Open to remote internships and freelance — building products, shipping weekly, available to start anytime.",
  },
  {
    when: "2026",
    role: "Full-Stack Developer Intern",
    org: "Skylent Global · 3 months · May–Aug 2026",
    desc: "Built LMS features — admin/student auth, course creation, lesson-progress tracking, assignment grading, analytics dashboards — on a Docker / Redis / Nginx stack.",
  },
  {
    when: "2029",
    role: "B.E. Computer Science Engineering",
    org: "Chennai Institute of Technology",
    desc: "Second-year CSE student in Chennai, India — learning in public through shipped projects and hackathons.",
  },
]

/* ---------------- Loader ---------------- */
function Loader({ done }: { done: () => void }) {
  const [pct, setPct] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let p = 0
    const id = setInterval(() => {
      p += Math.floor(Math.random() * 9) + 3
      if (p >= 100) {
        p = 100
        clearInterval(id)
        setTimeout(() => {
          gsap.to(ref.current, {
            yPercent: -100,
            duration: 0.9,
            ease: "power4.inOut",
            onComplete: done,
          })
        }, 350)
      }
      setPct(p)
    }, 70)
    return () => clearInterval(id)
  }, [done])
  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060608]"
      aria-hidden
    >
      <p className="font-mono text-xs tracking-[0.5em] text-violet-300/70">LOADING PORTFOLIO</p>
      <p className="font-display text-[16.5vw] sm:text-[19vw] leading-none font-extrabold text-white sm:text-[10rem]">
        {pct}
        <span className="text-violet-500">%</span>
      </p>
      <div className="mt-4 h-px w-56 bg-white/10">
        <div className="h-full bg-violet-500 transition-all duration-150" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

/* ---------------- Physics techstack ---------------- */
type Ball = { x: number; y: number; vx: number; vy: number; r: number; label: string }
function PhysicsTech() {
  const [scale, setScale] = useState(1)
  const boxRef = useRef<HTMLDivElement>(null)
  const ballRefs = useRef<(HTMLDivElement | null)[]>([])
  const reduce = useReducedMotion()

  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    let W = box.clientWidth
    let H = box.clientHeight
    const balls: Ball[] = TECH.map((label, i) => {
      const r = Math.max(38, Math.min(64, 26 + label.length * 4.2)) * scale
      return {
        label,
        r,
        x: r + ((i * 137) % Math.max(1, W - r * 2)),
        y: r + ((i * 89) % Math.max(1, H / 2)),
        vx: (i % 2 ? 1 : -1) * (0.4 + (i % 5) * 0.15),
        vy: 0,
      }
    })
    const mouse = { x: -9999, y: -9999 }
    const onMove = (e: PointerEvent) => {
      const rect = box.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }
    const onResize = () => {
      W = box.clientWidth; H = box.clientHeight
      setScale(W < 480 ? 0.68 : W < 768 ? 0.85 : 1)
    }
    onResize()
    box.addEventListener("pointermove", onMove)
    box.addEventListener("pointerleave", onLeave)
    window.addEventListener("resize", onResize)

    let raf = 0
    let running = true
    const io = new IntersectionObserver(
      ([e]) => { running = e.isIntersecting },
      { threshold: 0.05 },
    )
    io.observe(box)

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!running) return
      for (const b of balls) {
        if (!reduce) b.vy += 0.16
        // cursor pushes spheres away — playful physics feel
        const dx = b.x - mouse.x
        const dy = b.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < (b.r + 70) ** 2 && d2 > 1) {
          const d = Math.sqrt(d2)
          const f = ((b.r + 70 - d) / (b.r + 70)) * 1.4
          b.vx += (dx / d) * f
          b.vy += (dy / d) * f
        }
        b.vx *= 0.995
        b.vy *= 0.995
        b.x += b.vx
        b.y += b.vy
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.82 }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.82 }
        if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.82 }
        if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * 0.78; b.vx *= 0.98 }
      }
      // simple ball-ball collision
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i], c = balls[j]
          const dx = c.x - a.x, dy = c.y - a.y
          const dist = Math.hypot(dx, dy)
          const min = a.r + c.r
          if (dist > 0 && dist < min) {
            const push = ((min - dist) / dist) * 0.5
            a.x -= dx * push; a.y -= dy * push
            c.x += dx * push; c.y += dy * push
            const tvx = a.vx, tvy = a.vy
            a.vx = c.vx * 0.9; a.vy = c.vy * 0.9
            c.vx = tvx * 0.9; c.vy = tvy * 0.9
          }
        }
      }
      balls.forEach((b, i) => {
        const el = ballRefs.current[i]
        if (el) el.style.transform = `translate(${b.x - b.r}px, ${b.y - b.r}px)`
      })
    }
    tick()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      box.removeEventListener("pointermove", onMove)
      box.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("resize", onResize)
    }
  }, [reduce, scale])

  return (
    <div
      ref={boxRef}
      className="relative h-[430px] overflow-hidden rounded-[2rem] border border-violet-300/15 bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,58,237,0.22),transparent_60%)] sm:h-[540px]"
      aria-label="Tech stack — move your cursor to push the spheres"
    >
      {TECH.map((label, i) => {
        const size = Math.max(76, Math.min(128, 52 + label.length * 8.4)) * scale
        return (
          <div
            key={label}
            ref={(el) => { ballRefs.current[i] = el }}
            className="sphere absolute top-0 left-0 flex items-center justify-center text-center will-change-transform"
            style={{ width: size, height: size }}
          >
            <span className="px-2 font-display text-[11px] font-bold tracking-wide text-white drop-shadow sm:text-xs">
              {label}
            </span>
          </div>
        )
      })}
      <p className="absolute right-5 bottom-4 font-mono text-[10px] tracking-[0.3em] text-violet-300/50">
        MOVE CURSOR · PHYSICS ON
      </p>
    </div>
  )
}

/* ---------------- Section heading ---------------- */
function Heading({ children, id }: { children: string; id?: string }) {
  return (
    <h2
      id={id}
      className="reveal font-display text-4xl leading-[1.05] font-extrabold tracking-tight break-words text-white uppercase sm:text-7xl"
    >
      {children}
      <span className="text-violet-500">.</span>
    </h2>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const avatarRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  /* Cursor-tracking character: head/tilt follows the mouse like the reference */
  useEffect(() => {
    if (!loaded || reduce) return
    const hero = heroRef.current
    if (!hero) return
    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height - 0.5
      gsap.to(avatarRef.current, {
        rotateY: nx * 22,
        rotateX: -ny * 14,
        x: nx * 34,
        y: ny * 18,
        duration: 0.7,
        ease: "power3.out",
        transformPerspective: 900,
      })
      gsap.to(glowRef.current, {
        x: nx * 120,
        y: ny * 80,
        duration: 1.1,
        ease: "power3.out",
      })
      gsap.to(".hero-side-l", { x: nx * -18, duration: 0.9, ease: "power3.out" })
      gsap.to(".hero-side-r", { x: nx * 18, duration: 0.9, ease: "power3.out" })
      gsap.to(".hero-backdrop", { x: nx * -40, duration: 1.2, ease: "power3.out" })
    }
    hero.addEventListener("pointermove", onMove)
    return () => hero.removeEventListener("pointermove", onMove)
  }, [loaded, reduce])

  /* GSAP scroll reveals + hero entrance */
  useEffect(() => {
    if (!loaded) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-in",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.1 },
      )
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 56, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%" },
          },
        )
      })
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: { trigger: "#career", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        },
      )
      gsap.to(".hero-avatar-wrap", {
        yPercent: 14,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: true },
      })
    })
    return () => ctx.revert()
  }, [loaded])

  return (
    <div className="min-h-dvh overflow-x-clip bg-[#060608] text-zinc-100 antialiased">
      {!loaded && <Loader done={() => setLoaded(true)} />}

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-4 mix-blend-difference sm:px-10 sm:py-5">
        <a href="#top" className="flex min-h-11 items-center font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
          VIPUL<span className="text-violet-400">©</span>
        </a>
        <nav className="flex gap-5 font-mono text-[10px] tracking-[0.22em] text-white sm:gap-10 sm:text-xs sm:tracking-[0.3em]">
          <a className="flex min-h-11 items-center hover:text-violet-300" href="#about">ABOUT</a>
          <a className="flex min-h-11 items-center hover:text-violet-300" href="#work">WORK</a>
          <a className="flex min-h-11 items-center hover:text-violet-300" href="#contact">CONTACT</a>
        </nav>
        <a href={`mailto:${EMAIL}`} className="hidden font-mono text-xs text-white/80 hover:text-violet-300 md:block">
          {EMAIL}
        </a>
      </header>

      {/* Social rail */}
      <div className="fixed bottom-0 left-5 z-50 hidden flex-col items-center gap-5 sm:left-8 md:flex">
        <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-zinc-400 transition hover:-translate-y-1 hover:text-violet-300">
          <Github size={19} />
        </a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-zinc-400 transition hover:-translate-y-1 hover:text-violet-300">
          <Linkedin size={19} />
        </a>
        <a href={`mailto:${EMAIL}`} aria-label="Email" className="text-zinc-400 transition hover:-translate-y-1 hover:text-violet-300">
          <Mail size={19} />
        </a>
        <div className="h-24 w-px bg-gradient-to-b from-violet-500/70 to-transparent" />
      </div>

      {/* ---------- LANDING ---------- */}
      <section
        id="top"
        ref={heroRef}
        className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-20 sm:pt-24 sm:pb-16"
      >
        <div
          ref={glowRef}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.42),rgba(76,29,149,0.16)_45%,transparent_68%)] blur-2xl"
        />
        <p
          aria-hidden
          className="hero-backdrop outline-text pointer-events-none absolute top-[13%] sm:top-[16%] left-1/2 -translate-x-1/2 font-display text-[19vw] font-extrabold whitespace-nowrap uppercase select-none"
        >
          Developer
        </p>

        <div className="relative z-10 grid w-full max-w-7xl items-center gap-4 sm:gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <div className="hero-side-l hero-in order-2 text-center opacity-0 lg:order-1 lg:text-left">
            <p className="font-mono text-sm tracking-[0.35em] text-violet-300">HELLO! I'M</p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] min-[390px]:text-6xl font-extrabold tracking-tight text-white sm:text-7xl xl:text-8xl">
              VIPUL
              <br />
              RAJ SHAH
            </h1>
            <p className="mt-5 flex items-center justify-center gap-2 text-sm text-zinc-400 lg:justify-start">
              <MapPin size={15} className="text-violet-400" /> Chennai, India · Remote only, worldwide
            </p>
          </div>

          <div className="hero-avatar-wrap hero-in order-1 mx-auto opacity-0 lg:order-2">
            <div ref={avatarRef} className="will-change-transform">
              <motion.img
                src="/avatar.png"
                alt="Vipul Raj Shah — stylized avatar"
                className="hero-avatar floaty w-[min(60vw,280px)] sm:w-[min(72vw,380px)] lg:w-[420px]"
                initial={{ scale: 0.92 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                draggable={false}
              />
            </div>
          </div>

          <div className="hero-side-r hero-in order-3 text-center opacity-0 lg:text-right">
            <p className="font-mono text-sm tracking-[0.35em] text-violet-300">A</p>
            <p className="mt-3 font-display text-3xl leading-tight font-bold text-white min-[390px]:text-4xl sm:text-5xl xl:text-6xl">
              Full-Stack
              <br />
              Developer
              <br />
              <span className="text-violet-400">&amp; AI Engineer</span>
            </p>
            <p className="mt-5 text-sm text-zinc-400">
              Spring Boot · Node · React · Solana/Rust · LangGraph
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/10 px-4 py-2 font-mono text-xs tracking-widest text-violet-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              OPEN TO REMOTE WORK
            </span>
          </div>
        </div>

        <a
          href="#about"
          className="hero-in absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] hidden sm:flex left-1/2 z-10 -translate-x-1/2 flex-col items-center gap-2 opacity-0"
          aria-label="Scroll down"
        >
          <span className="flex h-10 w-6 justify-center rounded-full border border-white/30 pt-2">
            <span className="scroll-dot h-2 w-1 rounded-full bg-violet-300" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.4em] text-zinc-500">SCROLL</span>
        </a>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-white/8 py-4" aria-hidden>
        <div className="marquee-track flex w-max gap-10 font-display text-base font-bold sm:text-xl whitespace-nowrap text-zinc-600 uppercase">
          {[0, 1].map((k) => (
            <span key={k} className="flex gap-10">
              {["Full-Stack", "Solana / Rust", "AI Agents", "Microservices", "DevOps", "RAG", "Spring Boot", "Next.js"].map((s) => (
                <span key={s} className="flex items-center gap-10">
                  {s} <span className="text-violet-500">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* ---------- ABOUT ---------- */}
        <section id="about" className="scroll-mt-28 py-20 sm:py-36">
          <Heading>About Me</Heading>
          <p className="reveal mt-8 max-w-4xl text-xl sm:mt-10 sm:text-2xl leading-relaxed font-light text-zinc-300 sm:text-[2rem] sm:leading-[1.5]">
            I'm a developer who <span className="font-semibold text-white">ships</span> — full-stack
            products with <span className="text-violet-300">Spring Boot, Node and React</span>,
            blockchain infrastructure in <span className="text-violet-300">Rust on Solana</span>, and
            AI systems with <span className="text-violet-300">LangGraph and RAG</span>. Every project
            below is live, deployed and clickable — not a screenshot.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-4">
            {[
              ["6", "Projects shipped & live"],
              ["3 mo", "Internship @ Skylent Global"],
              ["6", "AI agents in one platform"],
              ["100%", "Remote · worldwide"],
            ].map(([v, l]) => (
              <div key={l} className="reveal rounded-3xl border border-white/8 bg-white/[0.03] p-5 sm:p-6">
                <p className="font-display text-3xl font-extrabold text-white sm:text-5xl">{v}</p>
                <p className="mt-2 text-sm text-zinc-500">{l}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- WHAT I DO ---------- */}
        <section className="py-10 sm:py-16">
          <Heading>What I Do</Heading>
          <div className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-2">
            {[
              {
                icon: <Code2 size={30} />,
                title: "Development",
                desc: "End-to-end web products — APIs, auth, databases, realtime features and polished frontends that perform on mobile.",
                tags: ["Spring Boot", "Node.js", "React", "Next.js", "PostgreSQL", "Redis", "Kafka", "Docker"],
              },
              {
                icon: <Blocks size={30} />,
                title: "Blockchain & AI",
                desc: "Solana validator intelligence in Rust, plus multi-agent AI platforms — RAG pipelines, tool-using agents, streaming chat.",
                tags: ["Rust", "Solana", "gRPC", "LangGraph", "LangChain", "RAG", "LLM APIs"],
              },
            ].map((c) => (
              <article
                key={c.title}
                className="reveal group rounded-[2rem] border border-white/8 bg-white/[0.03] p-6 transition duration-500 hover:border-violet-400/40 hover:bg-violet-500/[0.06] sm:p-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300 transition group-hover:scale-110">
                  {c.icon}
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-4xl">{c.title}</h3>
                <p className="mt-4 leading-relaxed text-zinc-400">{c.desc}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-xs text-zinc-300">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- CAREER ---------- */}
        <section id="career" className="scroll-mt-28 py-20 sm:py-36">
          <Heading>Career &amp; Experience</Heading>
          <div className="relative mt-12 ml-1 sm:mt-16 sm:ml-6">
            <div className="absolute top-0 bottom-0 left-0 w-px bg-white/10" />
            <div className="timeline-line absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-violet-400 to-violet-700" />
            <div className="space-y-12 sm:space-y-16">
              {CAREER.map((c) => (
                <article key={c.role} className="reveal relative pl-8 sm:pl-16">
                  <span className="absolute top-2 -left-[7px] h-3.5 w-3.5 rounded-full bg-violet-500 shadow-[0_0_18px_rgba(139,92,246,0.9)]" />
                  <p className="font-mono text-sm tracking-[0.35em] text-violet-300">{c.when}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">{c.role}</h3>
                  <p className="mt-1 font-medium text-zinc-400">{c.org}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-zinc-500">{c.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- WORK ---------- */}
        <section id="work" className="scroll-mt-28 py-10 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading>My Work</Heading>
            <p className="reveal font-mono text-xs tracking-[0.3em] text-zinc-500">CLICK A PROJECT → LIVE SITE</p>
          </div>
          <div className="mt-10 space-y-6 sm:mt-14 sm:space-y-8">
            {PROJECTS.map((p, i) => (
              <article
                key={p.title}
                className="reveal group relative grid overflow-hidden rounded-[2rem] border border-white/8 bg-white/[0.03] transition duration-500 hover:border-violet-400/40 lg:grid-cols-2"
              >
                <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} — live site`} className="absolute inset-0 z-[1]" />
                <div className={`relative overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-52 w-full object-cover min-[390px]:h-64 transition duration-700 group-hover:scale-[1.05] sm:h-80 lg:h-full"
                  />
                  <span className="absolute top-5 left-5 rounded-full bg-black/70 px-3.5 py-1.5 font-mono text-xs text-violet-200 backdrop-blur">
                    {p.status}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-12">
                  <p className="font-display text-lg font-bold text-violet-400">{p.n}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white transition group-hover:text-violet-200 sm:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-zinc-400">{p.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1">
                    <span className="inline-flex min-h-11 items-center gap-2 font-display font-bold text-white">
                      View live project
                      <ArrowUpRight size={19} className="text-violet-400 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-[2] inline-flex min-h-11 items-center gap-2 font-mono text-xs tracking-widest text-zinc-400 transition hover:text-violet-300"
                    >
                      <Github size={15} /> SOURCE
                    </a>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- TECHSTACK ---------- */}
        <section className="py-20 sm:py-36">
          <Heading>My Techstack</Heading>
          <p className="reveal mt-6 flex items-center gap-2 text-zinc-500">
            <BrainCircuit size={17} className="text-violet-400" />
            Floating spheres with real physics — push them with your cursor.
          </p>
          <div className="reveal mt-10">
            <PhysicsTech />
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section id="contact" className="scroll-mt-28 pb-[max(7rem,env(safe-area-inset-bottom))] text-center sm:pb-32">
          <p className="reveal font-mono text-xs tracking-[0.45em] text-violet-300">GOT A PROJECT OR INTERNSHIP?</p>
          <h2 className="reveal mt-6 font-display text-[13vw] leading-[0.95] font-extrabold tracking-tight text-white uppercase sm:text-8xl">
            Let's work
            <br />
            <span className="outline-text">together</span>
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="reveal mt-10 inline-block font-display text-lg font-bold break-all text-violet-300 underline decoration-violet-500/40 underline-offset-8 transition hover:text-violet-200 sm:text-3xl"
          >
            {EMAIL}
          </a>
          <div className="reveal mt-12 flex flex-wrap justify-center gap-3">
            {[
              ["GitHub", GITHUB],
              ["LinkedIn", LINKEDIN],
              ["Fiverr", "https://www.fiverr.com/vipul_shah77"],
              ["Contra", "https://contra.com/vipulrajshah"],
              ["Freelancer", "https://www.freelancer.com/u/vipulrajshah"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-white/12 px-6 py-3 font-display font-bold text-white transition hover:border-violet-400 hover:bg-violet-500/15"
              >
                {label}
              </a>
            ))}
          </div>
          <p className="mt-20 flex items-center justify-center gap-2 font-mono text-xs text-zinc-600">
            © 2026 Vipul Raj Shah · Chennai, India · Remote worldwide
            <ArrowDown size={13} className="rotate-180" />
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.35em] text-zinc-700">SHIP. LEARN. REPEAT.</p>
        </section>
      </main>

      <ChatBot />
    </div>
  )
}
