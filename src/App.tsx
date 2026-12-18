import { useState } from 'react'

const navigation = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

const projects = [
  {
    name: 'Form & Field',
    type: 'E-commerce concept',
    mark: 'Form & Field',
    note: 'An online shop concept for thoughtfully made objects, with editorial product stories and a straightforward path from browsing to checkout.',
    palette: 'bg-[#e7c5ac] text-[#4e2d21]',
    artwork: 'rounded-t-full bg-[#f4decf]',
  },
  {
    name: 'Daylight Studio',
    type: 'Editorial website concept',
    mark: 'Daylight',
    note: 'A studio site concept that uses expressive typography and a flexible project grid to give creative work room to breathe.',
    palette: 'bg-[#d9e0cf] text-[#2e3e30]',
    artwork: 'rotate-[-12deg] rounded-[50%] bg-[#edf0e6]',
  },
]

const skillGroups = [
  { title: 'Design', items: ['Figma', 'Prototyping', 'Design systems'] },
  { title: 'Development', items: ['React', 'TypeScript', 'HTML & CSS'] },
  { title: 'The finer details', items: ['Accessibility', 'Web performance', 'Motion'] },
]

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" className={down ? 'rotate-90' : undefined}>
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Knot() {
  return (
    <svg aria-hidden="true" viewBox="0 0 196 205" fill="none" className="pointer-events-none absolute -top-[8%] -right-[5%] z-10 w-[34%]">
      <defs>
        <linearGradient id="copper-back" x1="18" y1="136" x2="151" y2="57" gradientUnits="userSpaceOnUse">
          <stop stopColor="#582413" /><stop offset=".25" stopColor="#aa5835" /><stop offset=".53" stopColor="#813c22" /><stop offset=".82" stopColor="#643019" /><stop offset="1" stopColor="#b66a40" />
        </linearGradient>
        <linearGradient id="copper-loop" x1="31" y1="137" x2="148" y2="167" gradientUnits="userSpaceOnUse">
          <stop stopColor="#73351d" /><stop offset=".33" stopColor="#a75934" /><stop offset=".58" stopColor="#b86b43" /><stop offset=".74" stopColor="#8f4527" /><stop offset="1" stopColor="#68301b" />
        </linearGradient>
        <linearGradient id="copper-front" x1="21" y1="51" x2="103" y2="59" gradientUnits="userSpaceOnUse">
          <stop stopColor="#68311c" /><stop offset=".28" stopColor="#a9522c" /><stop offset=".49" stopColor="#b86b40" /><stop offset=".68" stopColor="#a25531" /><stop offset="1" stopColor="#6b2d18" />
        </linearGradient>
        <linearGradient id="copper-cross" x1="106" y1="41" x2="132" y2="91" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ab5d37" /><stop offset=".38" stopColor="#9f4d28" /><stop offset="1" stopColor="#612916" />
        </linearGradient>
        <filter id="copper-shine"><feGaussianBlur stdDeviation="2.6" /></filter>
      </defs>
      <g strokeWidth="37" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 128C21 95 47 63 65 49c22-16 42-3 58 23 11 17 29 44 27 68" stroke="url(#copper-back)" />
        <path d="M94 76c27-11 66-50 78-29 9 16-14 49-35 62" stroke="url(#copper-cross)" />
        <path d="M43 105c-21 13-24 37-10 59 16 26 56 34 85 17 30-17 41-52 21-74-8-9-17-19-29-22" stroke="url(#copper-loop)" />
        <path d="M71-8C50 10 41 35 43 58c3 32 18 64 40 78" stroke="url(#copper-front)" />
      </g>
      <g stroke="#ffd0a5" strokeWidth="4" strokeLinecap="round" filter="url(#copper-shine)">
        <path d="M45 24c-4 10-5 19-4 30m21 117c12 6 24 7 35 5m53-53c-2-7-6-12-11-17m21-41 5-6" opacity=".82" />
      </g>
    </svg>
  )
}

function Portrait() {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <figure className="relative mx-auto w-[min(70vw,340px)] lg:mr-0 lg:w-[min(29.7vw,590px)]">
      <div className="aspect-[.8] rounded-[59%_41%_56%_44%/51%_57%_43%_49%] bg-[linear-gradient(130deg,#ea9979_8%,#f1b99a_52%,#bdcbb0_96%)] p-[2.5%] shadow-[0_24px_50px_-29px_#b6755b70]">
        <div className="relative h-full overflow-hidden rounded-[inherit] bg-[#49484a]">
          {imageFailed ? (
            <div role="img" aria-label="Portrait unavailable" className="grid h-full place-items-center bg-[radial-gradient(ellipse_at_top,#6a5355,#333238)] font-display text-8xl italic text-[#f6d3bc]">S.</div>
          ) : (
            <img src={`${import.meta.env.BASE_URL}portfolio-portrait.webp`} alt="Illustrative portfolio portrait of a smiling woman in a pink blouse" onError={() => setImageFailed(true)} fetchPriority="high" width="900" height="1200" className="absolute h-full w-full object-cover object-[50%_35%]" />
          )}
        </div>
      </div>
      <Knot />
      <figcaption className="absolute -bottom-[2.6%] -left-[5.5%] rounded-[18px] border border-[#e7ddd4]/70 bg-[#fcf8f2]/85 px-3.5 py-2.5 shadow-[0_8px_26px_-12px_#7254412e] backdrop-blur-md sm:px-[clamp(14px,1.05vw,22px)] sm:py-[clamp(11px,.85vw,18px)]">
        <span className="block font-mono text-xs tracking-wide text-quiet 2xl:text-sm">SHIPPING SINCE</span>
        <span className="block font-display text-[clamp(24px,1.7vw,34px)] leading-[1.15]">2023</span>
      </figcaption>
    </figure>
  )
}

function SectionLabel({ children }: { children: string }) {
  return <p className="mb-4 font-mono text-sm tracking-[.13em] text-quiet uppercase">{children}</p>
}

const sectionClass = 'mx-auto w-[89%] max-w-[1440px] scroll-mt-8 py-18 sm:py-25'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-30 focus:rounded-full focus:bg-paper focus:px-5 focus:py-3">Skip to content</a>
      <div id="top" className="relative isolate bg-[radial-gradient(ellipse_60%_110%_at_-3%_-18%,#f1cdbb_0%,#f2e4d4_44%,transparent_83%),radial-gradient(ellipse_48%_62%_at_103%_63%,#f2d7ce_0%,transparent_83%)] bg-size-[100%_940px] bg-no-repeat lg:bg-size-[100%_max(100svh,64vw)]">
        <header className="mx-auto grid w-[91%] max-w-[1820px] grid-cols-[1fr_auto] items-center gap-x-3 pt-3 pb-1 md:grid-cols-[1fr_auto_1fr] md:py-[clamp(8px,1vw,20px)]">
          <a href="#top" aria-label="Shreya, home" className="inline-flex min-h-11 w-fit items-center gap-2.5 rounded-full">
            <span className="grid size-[clamp(31px,2.15vw,42px)] place-items-center rounded-full bg-[linear-gradient(135deg,#e69a77,#f0bb9d_48%,#c3c6a5)] font-display text-lg font-semibold text-[#3d2b25]">S</span>
            <span className="font-display text-[clamp(23px,1.45vw,29px)] font-semibold italic tracking-tight">Shreya.</span>
          </a>
          <nav aria-label="Main navigation" className="col-span-2 row-start-2 mt-1 flex justify-center gap-2 sm:gap-5 md:col-span-1 md:col-start-2 md:row-start-1 md:mt-0 md:gap-[clamp(12px,1.5vw,34px)]">
            {navigation.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-full px-2 text-[clamp(14px,.95vw,18px)] text-quiet transition-colors hover:text-ink hover:underline hover:underline-offset-5">{label}</a>)}
          </nav>
          <a href="#contact" className="col-start-2 row-start-1 inline-flex min-h-11 items-center gap-2.5 justify-self-end rounded-full bg-ink px-4 text-[clamp(14px,.95vw,18px)] font-medium text-white transition-colors hover:bg-[#383445] md:col-start-3 lg:px-5">
            Let&apos;s talk <span aria-hidden="true" className="size-1.5 rounded-full bg-[#e5ae86]" />
          </a>
        </header>

        <main id="main" tabIndex={-1}>
          <section aria-labelledby="hero-heading" className="relative mx-auto grid w-[89%] max-w-[1800px] items-center gap-15 pt-9 pb-24 sm:pt-12 lg:min-h-[calc(100svh-clamp(60px,4.75vw,92px))] lg:grid-cols-[1fr_auto] lg:gap-8 lg:pt-[clamp(30px,3vw,64px)] lg:pr-[2.15vw] lg:pb-[clamp(78px,6.35vw,127px)]">
            <div>
              <div className="mb-[clamp(22px,2.1vw,42px)] inline-flex w-fit max-w-full items-center gap-2 rounded-full bg-[#fffaf4]/70 px-3.5 py-2 font-mono text-xs leading-tight tracking-[.08em] text-quiet 2xl:text-sm">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4 shrink-0 text-[#a85132]"><path d="M10 3.5 11.8 9l5.6 1.8-5.6 1.9-1.8 5.6-1.9-5.6-5.6-1.9L8.1 9 10 3.5Zm8 10 .9 2.6 2.6.9-2.6.9L18 20.5l-.9-2.6-2.6-.9 2.6-.9.9-2.6ZM19 3v5m-2.5-2.5h5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" /></svg>
                AVAILABLE FOR NEW PROJECTS
              </div>
              <h1 id="hero-heading" className="font-display text-[clamp(40px,9.4vw,76px)] leading-[1.04] font-medium tracking-[-.071em] lg:text-[clamp(68px,6.35vw,126px)]">
                <span className="block">I design &amp; build</span>
                <em className="block w-fit bg-[linear-gradient(105deg,#a84b29_4%,#a45a2f_47%,#566b47_96%)] bg-clip-text pb-[.08em] pr-[.13em] font-medium text-transparent">delightful</em>
                <span className="block">web experiences.</span>
              </h1>
              <p className="mt-[clamp(22px,2.25vw,46px)] max-w-[32em] text-[clamp(16px,1.24vw,24px)] leading-[1.62] text-quiet">
                I&apos;m <strong className="font-semibold text-ink">Shreya</strong> — a full-stack developer crafting fast, accessible, and beautifully animated websites for ambitious teams worldwide.
              </p>
              <div className="mt-[clamp(24px,2.65vw,56px)] flex flex-wrap items-center gap-x-[clamp(14px,1.1vw,23px)] gap-y-2">
                <a href="#work" className="group inline-flex min-h-12 items-center gap-[clamp(10px,.8vw,17px)] rounded-full bg-ink px-[clamp(17px,1.55vw,31px)] py-[clamp(10px,.9vw,18px)] text-[clamp(15px,1.08vw,21px)] font-medium text-white transition-colors hover:bg-[#383445]">
                  View my work <span className="grid size-[clamp(27px,1.86vw,37px)] place-items-center rounded-full bg-white/12 transition-transform group-hover:translate-x-0.5"><Arrow /></span>
                </a>
                <a href="#contact" className="inline-flex min-h-11 items-center rounded-full pr-2 text-[clamp(14px,.96vw,18px)] hover:underline hover:underline-offset-5">Get in touch</a>
              </div>
            </div>
            <Portrait />
            <a href="#work" className="group absolute bottom-4 left-1/2 flex min-h-11 -translate-x-1/2 flex-col items-center justify-center gap-1 rounded-full px-4 font-mono text-xs tracking-[.14em] text-quiet hover:text-ink 2xl:text-sm">
              SCROLL <span className="transition-transform group-hover:translate-y-0.5"><Arrow down /></span>
            </a>
          </section>

          <div className="border-t border-line bg-paper">
            <section id="work" aria-labelledby="work-heading" className={sectionClass}>
              <SectionLabel>01 / Selected work</SectionLabel>
              <h2 id="work-heading" className="mb-9 font-display text-5xl tracking-[-.055em] sm:text-7xl">A few things I&apos;ve made.</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {projects.map((project, i) => (
                  <details key={project.name} className="group overflow-hidden rounded-[26px] border border-line bg-[#fffcf7]">
                    <summary className="cursor-pointer list-none focus-visible:-outline-offset-4 [&::-webkit-details-marker]:hidden">
                      <div aria-hidden="true" className={`relative isolate grid aspect-[1.85] place-items-center overflow-hidden ${project.palette}`}>
                        <span className={`absolute -z-10 h-[92%] w-[47%] ${project.artwork}`} />
                        <span className="font-display text-[clamp(35px,5vw,76px)] italic tracking-[-.07em]">{project.mark}</span>
                        <span className="absolute right-4 bottom-4 font-mono text-xs">0{i + 1}</span>
                      </div>
                      <div className="flex min-h-20 items-center justify-between gap-3 px-5 py-4">
                        <div><span className="block font-display text-3xl tracking-tight">{project.name}</span><span className="block text-sm text-quiet">{project.type}</span></div>
                        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-quiet transition-transform group-open:rotate-90"><Arrow /></span>
                      </div>
                    </summary>
                    <p className="max-w-[55ch] px-5 pb-6 text-base leading-relaxed text-quiet">{project.note}</p>
                  </details>
                ))}
              </div>
            </section>
            <section id="about" aria-labelledby="about-heading" className={`${sectionClass} grid gap-6 border-t border-line md:grid-cols-2 md:items-end`}>
              <div><SectionLabel>02 / About</SectionLabel><h2 id="about-heading" className="font-display text-5xl tracking-[-.055em] sm:text-7xl">Hi, I&apos;m Shreya.</h2></div>
              <p className="max-w-[49ch] text-lg leading-relaxed text-quiet">I enjoy the space between design and development. I care about how a site feels, but also how quickly it loads, how easily you can find your way around, and how well it works without a mouse.</p>
            </section>
          </div>
          <div className="border-y border-line bg-[#f1eee5]">
            <section id="skills" aria-labelledby="skills-heading" className={sectionClass}>
              <SectionLabel>03 / Skills</SectionLabel>
              <h2 id="skills-heading" className="mb-9 font-display text-5xl tracking-[-.055em] sm:text-7xl">My toolkit.</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {skillGroups.map((group) => (
                  <div key={group.title} className="rounded-3xl border border-line bg-paper p-5 sm:p-7">
                    <h3 className="mb-4 font-display text-[clamp(24px,2.7vw,34px)] tracking-tight">{group.title}</h3>
                    <ul className="space-y-2 text-base text-quiet">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div className="bg-[radial-gradient(ellipse_at_bottom_right,#f2d5c8,transparent_68%)]">
            <section id="contact" aria-labelledby="contact-heading" className={sectionClass}>
              <SectionLabel>04 / Contact</SectionLabel>
              <h2 id="contact-heading" className="font-display text-5xl tracking-[-.055em] sm:text-7xl">Let&apos;s work together.</h2>
              <p className="mt-5 max-w-[45ch] text-lg leading-relaxed text-quiet">Have a project in mind? I&apos;d love to hear what you&apos;re working on.</p>
              <a href="mailto:hello@example.com" className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-5 text-base font-medium text-white hover:bg-[#383445]">Say hello <Arrow /></a>
              <p className="mt-3 text-sm text-quiet">Demo email: hello@example.com</p>
            </section>
          </div>
        </main>
      </div>
      <footer className="border-t border-line bg-paper">
        <div className="mx-auto flex w-[89%] max-w-[1440px] flex-wrap items-center justify-between gap-x-6 py-4 text-sm text-quiet">
          <p>© {new Date().getFullYear()} Shreya.</p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 rounded-full hover:underline hover:underline-offset-4">Back to top <span className="-rotate-90"><Arrow /></span></a>
        </div>
      </footer>
    </>
  )
}
