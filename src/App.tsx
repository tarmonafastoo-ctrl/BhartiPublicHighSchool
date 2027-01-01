import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

const icons = {
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  book: 'M12 6v15m0-15C9 4 6 4 2 5v14c4-1 7-1 10 2 3-3 6-3 10-2V5c-4-1-7-1-10 1Z',
  calendar: 'M3 6h18v15H3zM7 3v6m10-6v6M3 11h18m-13 5h2m4 0h2',
  cap: 'm2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M19 5 5 19',
  shirt: 'm8 4-5 3 2 5 3-1v9h8v-9l3 1 2-5-5-3a4 4 0 0 1-8 0Z',
  list: 'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h4',
  award: 'M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm-4 11-2 7 6-3 6 3-2-7',
  chevron: 'm6 9 6 6 6-6',
  image: 'M3 4h18v16H3zM3 17l5-5 4 4 3-3 6 6M16 8h.01',
}

type IconName = keyof typeof icons

function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>
}

function Crest() {
  return <svg className="h-12 w-11 shrink-0" viewBox="0 0 46 52" fill="none" aria-hidden="true">
    <path d="M23 2C16 6 9 7 3 7v17c0 12 8 19 20 25 12-6 20-13 20-25V7c-6 0-13-1-20-5Z" fill="#102641" stroke="#cca459" strokeWidth="1.8" />
    <path d="M23 6c-6 3-11 4-16 5v13c0 9 6 16 16 21 10-5 16-12 16-21V11c-5-1-10-2-16-5Z" stroke="#cca459" strokeWidth=".6" />
    <path d="M23 19c-4-3-7-3-12-2v13c5-1 8-1 12 2 4-3 7-3 12-2V17c-5-1-8-1-12 2Zm0 0v13m-7-10c2 0 3 0 4 1m6 0c1-1 3-1 4-1m-10 14h6m-3-26v5m-2-2.5h4" stroke="#edca82" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

const navigation = [
  ['home', 'Home'], ['about', 'About Us'], ['academics', 'Academics'], ['syllabus', 'Syllabus'],
  ['notifications', 'Notifications'], ['date-sheet', 'Date Sheet'], ['uniform', 'Uniform'], ['guidelines', 'Guidelines'],
  ['achievements', 'Achievements'], ['gallery', 'Gallery'], ['admission', 'Admission'], ['contact', 'Contact Us'],
]

const shortcuts: { id: string; icon: IconName; title: string; description: string }[] = [
  { id: 'notifications', icon: 'bell', title: 'Latest Notifications', description: 'School notices and important updates' },
  { id: 'syllabus', icon: 'book', title: 'Class-wise Syllabus', description: 'Find learning resources for your class' },
  { id: 'date-sheet', icon: 'calendar', title: 'Examination Date Sheet', description: 'Check for upcoming exam schedules' },
  { id: 'admission', icon: 'cap', title: 'Admission Enquiry', description: 'Plan the next step for your child' },
]

const policies: { id: string; icon: IconName; title: string; description: string }[] = [
  { id: 'uniform', icon: 'shirt', title: 'School Uniform', description: 'The official uniform list is not available online yet. Confirm daily, sports and seasonal requirements with the school before buying a uniform.' },
  { id: 'guidelines', icon: 'list', title: 'School Guidelines', description: 'Ask the school office for the current handbook, including attendance, arrival and dismissal procedures, and classroom expectations.' },
  { id: 'achievements', icon: 'award', title: 'Achievements', description: 'Verified student awards, competition results and school milestones have not been published here yet.' },
]

const gallery = [
  { file: 'campus', title: 'Campus Life', alt: 'Illustration of students walking beside a sandstone school building' },
  { file: 'library', title: 'Learning Together', alt: 'Illustration of students reading together in a school library' },
]

const wrap = 'mx-auto w-full max-w-[1360px] px-5 sm:px-9 lg:px-14'
const card = 'rounded-2xl border border-[#e5e4dd] bg-white p-6 shadow-[0_8px_30px_#10264108]'
const solid = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-night transition-colors hover:bg-[#f4d695]'
const outline = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-white/55 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20'
const field = 'min-h-12 w-full rounded-md border border-[#adb7c3] bg-white px-3 py-2 text-sm text-ink'

function Image({ file, alt, className, eager = false }: { file: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`${className} grid place-content-center gap-2 bg-[#263d56] p-6 text-center text-sm text-white`} role={alt ? 'img' : undefined} aria-label={alt || undefined}><Icon name="image" className="mx-auto size-7" /><span>Image unavailable</span></div>
  return <img src={`${import.meta.env.BASE_URL}images/${file}.png`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} className={className} />
}

function SectionTitle({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="mx-auto mb-8 max-w-2xl text-center">
    <div className="mb-2 flex items-center justify-center gap-3 text-sm font-bold tracking-[.17em] text-bronze uppercase"><span className="h-px w-6 bg-[#b68c46]" />{label}<span className="h-px w-6 bg-[#b68c46]" /></div>
    <h2 className="font-display text-4xl leading-tight font-semibold text-ink sm:text-[44px]">{title}</h2>
    {description && <p className="mt-3 text-base leading-relaxed text-[#47566a]">{description}</p>}
  </div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(() => window.location.hash.slice(1) || 'home')
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sync = () => setActive(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  return <header className="sticky top-0 z-40 shadow-[0_3px_16px_#0b1d3414]" onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() } }}>
    <div className="bg-night text-white">
      <div className="mx-auto flex min-h-9 max-w-[1536px] flex-wrap items-center justify-between gap-x-4 px-5 py-1 text-sm sm:px-9 lg:px-10">
        <span className="flex items-center gap-2"><Icon name="pin" className="size-3.5 text-gold" /> Jammu, Jammu &amp; Kashmir, India</span>
        <span className="hidden items-center gap-2 text-[#f2d9a7] sm:flex"><span className="size-1.5 rounded-full bg-gold" /> Learning with Purpose. Leading with Character.</span>
      </div>
    </div>
    <div className="border-b border-white/70 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[78px] max-w-[1536px] items-center justify-between gap-3 px-5 sm:px-6 min-[1400px]:px-10 2xl:gap-5">
        <a href="#home" onClick={() => { setOpen(false); setActive('home') }} className="inline-flex min-h-12 shrink-0 items-center gap-2.5">
          <Crest />
          <span className="font-display text-[17px] leading-[1.12] font-bold tracking-tight">Bharti Public<span className="block">High School</span><span className="mt-1 block font-sans text-xs font-bold tracking-[.18em] text-bronze uppercase">Jammu</span></span>
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-0 min-[1250px]:flex 2xl:gap-1">
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setActive(id)} aria-current={active === id ? 'location' : undefined} className={`relative inline-flex min-h-11 items-center rounded-md px-[5px] text-sm font-semibold whitespace-nowrap transition-colors hover:bg-ink/6 min-[1400px]:px-[7px] 2xl:px-2 ${active === id ? 'text-bronze after:absolute after:inset-x-2 after:bottom-1 after:h-0.5 after:rounded-full after:bg-[#bc914a]' : 'text-ink'}`}>{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#admission" onClick={() => { setOpen(false); setActive('admission') }} className={`${solid} hidden shrink-0 sm:inline-flex`}>Admission Enquiry <Icon name="diagonal" className="size-4" /></a>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-items-center rounded-md border border-ink/20 bg-white/60 min-[1250px]:hidden"><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!open} className="max-h-[calc(100dvh-114px)] overflow-auto border-t border-ink/10 px-5 py-3 min-[1250px]:hidden">
        <div className="grid grid-cols-2 gap-1">
          {navigation.map(([id, label]) => <a href={`#${id}`} key={id} onClick={() => { setOpen(false); setActive(id); requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true })) }} aria-current={active === id ? 'location' : undefined} className="flex min-h-11 items-center rounded-md px-3 text-sm font-semibold hover:bg-ink/6 aria-[current=location]:bg-ink/8">{label}</a>)}
        </div>
        <a href="#admission" onClick={() => { setOpen(false); setActive('admission'); requestAnimationFrame(() => document.getElementById('admission')?.focus({ preventScroll: true })) }} className={`${solid} mt-3 w-full sm:hidden`}>Admission Enquiry <Icon name="diagonal" className="size-4" /></a>
      </nav>
    </div>
  </header>
}

function Hero() {
  return <section id="home" tabIndex={-1} className="relative isolate flex min-h-[530px] items-center overflow-hidden bg-night text-white lg:min-h-[536px]">
    <Image eager file="campus" alt="" className="absolute inset-0 -z-30 size-full object-cover object-[61%_54%] lg:object-[center_54%]" />
    <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,#091b32f5_0%,#0a1c32e8_23%,#0a1c32a9_49%,#0a1c321f_82%),linear-gradient(0deg,#081a31aa,transparent_43%)] max-sm:bg-[#091b32c9]" />
    <div className={`${wrap} animate-arrive py-11`}>
      <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-night/55 px-3.5 py-1.5 text-sm font-bold tracking-[.11em] text-[#f2d49a] uppercase"><span className="h-px w-4 bg-gold" /> Rooted in Jammu, J&amp;K</p>
      <h1 className="max-w-3xl font-display text-[clamp(3rem,6.1vw,4.85rem)] leading-[1.02] font-semibold tracking-[-.04em]">Bharti Public<br />High School<span className="text-gold">.</span></h1>
      <p className="mt-5 font-display text-[clamp(1.2rem,2.2vw,1.8rem)] leading-snug font-medium text-[#f4d490]">Nurturing minds. Shaping futures.</p>
      <p className="mt-3 max-w-[470px] text-base leading-relaxed text-[#f2f3f7]">A school community in Jammu where curiosity, character and confidence grow together.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href="#about" className={solid}>Explore Our School <Icon name="arrow" className="size-4" /></a>
        <a href="#admission" className={outline}>Admission Enquiry <Icon name="diagonal" className="size-4" /></a>
      </div>
    </div>
    <div className="absolute right-10 bottom-6 hidden items-center gap-2 rounded-full border border-white/40 bg-night/75 px-3 py-1.5 text-sm text-white backdrop-blur-sm sm:flex"><Icon name="image" className="size-4 text-gold" /> Illustrative campus image</div>
  </section>
}

function Resources() {
  const [grade, setGrade] = useState('')
  return <section aria-labelledby="resources-title" className="bg-paper py-16 sm:py-20">
    <div className={wrap}>
      <div id="resources-title"><SectionTitle label="Student & parent resources" title="School information" description="Find notices, academic resources and everyday guidance in one place." /></div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <article id="notifications" tabIndex={-1} className={card}>
          <Icon name="bell" className="mb-4 size-6 text-bronze" />
          <h3 className="mb-2 font-display text-2xl font-semibold">Notifications</h3>
          <p className="text-sm leading-relaxed text-[#47566a]">No official notices have been published here yet. For urgent updates, check the school’s usual communication channels.</p>
        </article>
        <article id="syllabus" tabIndex={-1} className={card}>
          <Icon name="book" className="mb-4 size-6 text-bronze" />
          <h3 className="mb-2 font-display text-2xl font-semibold">Class-wise Syllabus</h3>
          <label htmlFor="syllabus-class" className="mb-1 block text-sm font-semibold">Select a class</label>
          <select id="syllabus-class" className={field} value={grade} onChange={(e) => setGrade(e.target.value)}>
            <option value="">Choose a class</option>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>Class {n}</option>)}
          </select>
          <p role="status" className="mt-3 text-sm leading-relaxed text-[#47566a]">{grade ? `No verified syllabus is available online for Class ${grade} yet.` : 'Choose a class to check syllabus availability.'}</p>
        </article>
        <article id="date-sheet" tabIndex={-1} className={card}>
          <Icon name="calendar" className="mb-4 size-6 text-bronze" />
          <h3 className="mb-2 font-display text-2xl font-semibold">Examination Date Sheet</h3>
          <p className="text-sm leading-relaxed text-[#47566a]">No official examination timetable is available here yet. Confirm dates and reporting times with the school before making plans.</p>
        </article>
        {policies.map(({ id, icon, title, description }) => <article id={id} tabIndex={-1} key={id} className={card}>
          <Icon name={icon} className="mb-4 size-6 text-bronze" /><h3 className="mb-2 font-display text-2xl font-semibold">{title}</h3><p className="text-sm leading-relaxed text-[#47566a]">{description}</p>
        </article>)}
      </div>
    </div>
  </section>
}

function Gallery() {
  const [selected, setSelected] = useState(gallery[0])
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  return <section id="gallery" tabIndex={-1} className="bg-white py-16 sm:py-20">
    <div className={wrap}>
      <SectionTitle label="Gallery" title="A glimpse of school life" description="Illustrative photography. Official school photos have not been published here yet." />
      <div className="grid gap-5 sm:grid-cols-2">
        {gallery.map((item) => <button key={item.file} type="button" className="group relative isolate flex aspect-[16/10] cursor-pointer items-end justify-between gap-3 overflow-hidden rounded-2xl bg-night p-5 text-left text-white sm:p-7" onClick={(e) => { trigger.current = e.currentTarget; setSelected(item); dialog.current?.showModal() }}>
          <Image {...item} alt="" className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/25 to-transparent" />
          <span className="font-display text-2xl font-semibold">{item.title}</span><span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/60 bg-night/50"><Icon name="diagonal" /></span>
        </button>)}
      </div>
    </div>
    <dialog ref={dialog} aria-labelledby="gallery-caption" onClose={() => trigger.current?.focus()} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,850px)] overflow-auto rounded-2xl bg-night p-4 text-white backdrop:bg-night/80">
      <div className="mb-3 flex items-center justify-between gap-3"><h3 id="gallery-caption" className="font-display text-2xl">{selected.title}</h3><button type="button" autoFocus aria-label="Close image" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/50 hover:bg-white/10"><Icon name="close" /></button></div>
      <Image key={selected.file} {...selected} className="max-h-[68dvh] w-full rounded-lg object-contain" />
      <p className="mt-3 text-sm">Illustrative photography</p>
    </dialog>
  </section>
}

function Admissions() {
  const [downloaded, setDownloaded] = useState(false)
  function download(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const draft = `Admission enquiry draft — Bharti Public High School, Jammu\n\nParent or guardian: ${data.get('guardian')}\nClass of interest: ${data.get('class')}\nQuestions: ${data.get('message') || 'None entered.'}\n\nThis draft has not been sent to the school.`
    const url = URL.createObjectURL(new Blob([draft], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'bharti-admission-enquiry.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setDownloaded(true)
  }
  return <section id="admission" tabIndex={-1} className="bg-night py-16 text-white sm:py-20">
    <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
      <div>
        <p className="mb-3 text-sm font-bold tracking-[.17em] text-gold uppercase">Admissions</p>
        <h2 className="font-display text-4xl leading-tight font-semibold sm:text-5xl">Plan your admission enquiry</h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-[#e0e7f0]">Prepare questions about class availability, eligibility, documents and admission dates before speaking with the school office.</p>
        <a href="#contact" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-gold hover:underline">School contact information <Icon name="arrow" className="size-4" /></a>
      </div>
      <form onSubmit={download} onChange={() => setDownloaded(false)} className={`${card} grid gap-4 text-ink`} aria-describedby="draft-note">
        <h3 className="font-display text-2xl font-semibold">Prepare a draft</h3>
        <p id="draft-note" className="text-sm leading-relaxed text-[#47566a]">Download a copy for your records. Nothing is submitted to the school or saved by this site.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-semibold">Parent or guardian name<input name="guardian" autoComplete="name" required maxLength={100} className={field} /></label>
          <label className="grid gap-1.5 text-sm font-semibold">Class of interest<input name="class" required maxLength={40} className={field} /></label>
        </div>
        <label className="grid gap-1.5 text-sm font-semibold">Questions (optional)<textarea name="message" rows={3} maxLength={1200} className={field} /></label>
        <button type="submit" className={`${solid} cursor-pointer sm:justify-self-start`}>Download enquiry draft <Icon name="arrow" className="size-4" /></button>
        {downloaded && <p role="status" className="text-sm font-semibold text-[#315b43]">Your draft is ready to download. It has not been sent.</p>}
      </form>
    </div>
  </section>
}

export default function App() {
  return <>
    <a href="#main" className="sr-only z-50 rounded-md bg-white px-4 py-3 text-sm font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
    <Header />
    <main id="main">
      <Hero />
      <div className="border-y border-[#e8dec8] bg-[#f5ecdb]">
        <div className={`${wrap} flex min-h-[58px] flex-wrap items-center gap-x-4 gap-y-0 py-1`}>
          <span className="inline-flex items-center gap-2 text-sm font-bold text-bronze"><Icon name="bell" className="size-4" /> School Noticeboard</span>
          <span aria-hidden="true" className="hidden h-4 w-px bg-[#cbbb9d] sm:block" />
          <p className="mr-auto py-1 text-sm text-ink">Find school announcements and examination updates.</p>
          <a href="#notifications" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-bronze hover:underline">View notifications <Icon name="arrow" className="size-4" /></a>
        </div>
      </div>
      <section aria-label="Quick access" className="bg-paper py-12 sm:py-13">
        <div className={wrap}>
          <SectionTitle label="School at your fingertips" title="Quick Access" description="Your most-used school resources, all in one place." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {shortcuts.map(({ id, icon, title, description }) => <a href={`#${id}`} key={id} className={`${card} group relative flex min-h-[158px] flex-col items-start bg-white/80 transition-[translate,box-shadow,border-color] hover:-translate-y-1 hover:border-[#c2a166] hover:shadow-[0_10px_25px_#10264117]`}>
              <span className="mb-3 grid size-11 place-items-center rounded-xl border border-[#eadabe] bg-[#f6eddb] text-bronze"><Icon name={icon} className="size-[21px]" /></span>
              <Icon name="diagonal" className="absolute top-6 right-5 size-4 text-bronze transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <h3 className="text-base font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-[#47566a]">{description}</p>
            </a>)}
          </div>
        </div>
      </section>
      <section id="about" tabIndex={-1} className="bg-white py-16 sm:py-20">
        <div className={`${wrap} grid items-center gap-8 lg:grid-cols-2 lg:gap-16`}>
          <figure className="scroll-reveal overflow-hidden rounded-2xl border border-ink/10 bg-paper">
            <Image {...gallery[1]} className="aspect-[16/10] w-full object-cover" />
            <figcaption className="px-4 py-2 text-sm text-[#47566a]">Illustrative school-life image</figcaption>
          </figure>
          <div>
            <p className="mb-3 text-sm font-bold tracking-[.17em] text-bronze uppercase">About our school</p>
            <h2 className="font-display text-4xl leading-tight font-semibold sm:text-5xl">A place to learn and grow</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#47566a]">Bharti Public High School is based in Jammu, Jammu &amp; Kashmir. Our educational aim is to help students build strong academic foundations while developing the confidence and character to take their next steps.</p>
            <a href="#academics" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-bronze hover:underline">Explore academics <Icon name="arrow" className="size-4" /></a>
          </div>
        </div>
      </section>
      <section id="academics" tabIndex={-1} className="border-y border-[#e8dec8] bg-[#f5ecdb] py-14">
        <div className={wrap}>
          <SectionTitle label="Academics" title="Learning with purpose" description="Explore the academic resources available for students and families, from class syllabuses to examination timetables." />
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#syllabus" className={solid}>Check syllabus availability <Icon name="arrow" className="size-4" /></a>
            <a href="#date-sheet" className="inline-flex min-h-12 items-center gap-2.5 rounded-md border border-[#9b7840] px-5 py-2.5 text-sm font-bold text-ink hover:bg-white/60">View date sheet <Icon name="calendar" className="size-4" /></a>
          </div>
        </div>
      </section>
      <Resources />
      <Gallery />
      <Admissions />
      <section id="contact" tabIndex={-1} className="bg-paper py-14">
        <div className={wrap}>
          <SectionTitle label="Contact us" title="Find us in Jammu" />
          <div className={`${card} mx-auto max-w-xl text-center`}>
            <Icon name="pin" className="mx-auto mb-2 size-6 text-bronze" />
            <p className="font-bold">Bharti Public High School</p>
            <p className="mt-1 text-sm text-[#47566a]">Jammu, Jammu &amp; Kashmir, India</p>
            <p className="mt-3 text-sm text-[#47566a]">Verified street address, phone number and email are not yet listed on this site.</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Jammu%2C+Jammu+and+Kashmir%2C+India" target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-bronze hover:underline">View Jammu on Google Maps <Icon name="diagonal" className="size-4" /></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="bg-night text-white">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-7`}>
        <a href="#home" className="inline-flex min-h-12 items-center gap-2.5"><Crest /><span className="font-display text-lg font-semibold">Bharti Public High School</span></a>
        <p className="text-sm text-[#e0e7f0]">© {new Date().getFullYear()} Bharti Public High School</p>
        <a href="#home" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold hover:underline">Back to top <Icon name="diagonal" className="size-4" /></a>
      </div>
    </footer>
  </>
}
