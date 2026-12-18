
import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Bot, Check, Clock, Code2, Compass, Instagram, Layers, Mail, Menu, MessageCircle, MonitorSmartphone, Palette, PenTool, Plus, RefreshCw, Rocket, Search, ShieldCheck, Sparkles, Users, Workflow, X, Zap } from 'lucide-react'

/* Instagram: @levsdigital. Add the business email here when ready. */
const CONTACT = {
  whatsapp: '2347025397659',
  phone1: '0702 539 7659',
  phone2: '0904 014 2586',
  email: '',
  instagram: 'https://www.instagram.com/levsdigital/'
}

const HERO_IMAGES = [
  { src: '/images/website-design.png', label: 'Website Design' },
  { src: '/images/html-css.png', label: 'HTML & CSS' },
  { src: '/images/logo-design.png', label: 'Logo Design' },
  { src: '/images/branding.png', label: 'Branding & Visual Identity' }
]

const SERVICES = [
  { id:'website', num:'01', icon:Code2, title:'Website Development & Management', tagline:'Your website. Your growth.',
    desc:'Modern, responsive, professional websites that help businesses establish, improve and maintain a strong online presence.',
    items:['Business websites','Landing pages','Website redesigns','Updates & improvements','Management & maintenance'], image:'/images/website-design.png' },
  { id:'graphic', num:'02', icon:Palette, title:'Graphic Design', tagline:'Strong brands stand out.',
    desc:'Creative visual solutions that help brands communicate professionally, look consistent and get noticed.',
    items:['Promotional graphics','Social media designs','Business flyers','Digital marketing creatives','Logo & brand visuals'], image:'/images/logo-design.png' },
  { id:'uiux', num:'03', icon:MonitorSmartphone, title:'UI/UX Design', tagline:'Interfaces people enjoy using.',
    desc:'Intuitive, attractive, user-friendly interfaces designed around how real people actually move through a product.',
    items:['Website interface design','Landing page interfaces','Mobile interface concepts','User experience improvements','Wireframes & visual prototypes'] },
  { id:'ai', num:'04', icon:Bot, title:'AI Business Automations', tagline:'Less repetitive work. More momentum.',
    desc:'Intelligent automation that reduces repetitive tasks and improves workflows, shaped around each client’s business requirements.',
    items:['Business workflow automation','AI customer enquiry workflows','Automated business processes','AI-assisted communication','Productivity workflows & AI tools'] }
]

const PROJECTS = [
  { title:'Website Design Campaign', category:'Graphic Design', cats:['Graphic Design','Website Development'], image:'/images/website-design.png',
    desc:'Service campaign creative presenting modern, fast, responsive website design for businesses.', services:'Graphic Design · Website Development' },
  { title:'Branding & Visual Identity', category:'Graphic Design', cats:['Graphic Design'], image:'/images/branding.png',
    desc:'Brand identity campaign built around logo, colour, typography, stationery and social assets.', services:'Graphic Design · Visual Identity' },
  { title:'Logo Design Showcase', category:'Graphic Design', cats:['Graphic Design'], image:'/images/logo-design.png',
    desc:'Logo concepts presentation showing custom, memorable marks across different industries.', services:'Graphic Design · Logo Design' },
  { title:'HTML & CSS Campaign', category:'Website Development', cats:['Website Development','Graphic Design'], image:'/images/html-css.png',
    desc:'Clean code, modern design. Campaign creative for responsive, fast-loading websites and landing pages.', services:'Website Development · Graphic Design' },
  { title:'Interface Design Concept', category:'UI/UX Design', cats:['UI/UX Design'], kind:'uiux',
    desc:'Capability preview of the interface thinking behind our UI/UX work. Client case studies will be added here.', services:'UI/UX Design · Prototyping' },
  { title:'Automation Workflow Concept', category:'AI Automations', cats:['AI Automations'], kind:'ai',
    desc:'Capability preview of an enquiry-to-follow-up workflow. Real client workflows will be added here.', services:'AI Automations · Workflow Design' }
]

const FILTERS = ['All','Website Development','Graphic Design','UI/UX Design','AI Automations']

const PROCESS = [
  { num:'01', icon:Search, title:'Discover', desc:'Understand the client’s goals and requirements.' },
  { num:'02', icon:Compass, title:'Strategise', desc:'Determine the best approach and direction.' },
  { num:'03', icon:PenTool, title:'Create', desc:'Develop the website, design, interface or automation.' },
  { num:'04', icon:RefreshCw, title:'Refine', desc:'Review, test and improve the solution.' },
  { num:'05', icon:Rocket, title:'Deliver', desc:'Present the completed project and agreed deliverables.' }
]

const WHY = [
  ['Technology + creativity','Modern tools, directed by design thinking, not templates.'],
  ['Practical solutions','Built around the problem your business actually has.'],
  ['Attention to detail','Typography, spacing, speed and finish all matter.'],
  ['Responsive by default','Designed mobile-first for phones, tablets and desktop.'],
  ['Thoughtful design','Every screen has a reason for looking the way it does.'],
  ['Clear communication','You always know what is happening and what comes next.']
]

const FAQS = [
  ['What services does Lev’s Digital offer?','Four core services: Website Development & Management, Graphic Design, UI/UX Design, and AI Business Automations.'],
  ['How can I start a project?','Send a WhatsApp message or complete the enquiry form below with what you are building. We will discuss your goals and the right approach.'],
  ['Do you build websites for small businesses?','Yes. Business websites and landing pages for small and growing businesses are a core part of what we do.'],
  ['Can you redesign an existing website?','Yes. We can redesign, update and improve an existing website so it looks modern and works better for your customers.'],
  ['Do you offer website management?','Yes. Ongoing updates, improvements and maintenance are available so your website stays current.'],
  ['What types of graphic designs do you create?','Promotional graphics, social media designs, business flyers, digital marketing creatives, logos and brand visuals.'],
  ['What is UI/UX design?','UI is how an interface looks; UX is how it feels to use. Together they make websites and apps clear, attractive and easy to navigate.'],
  ['How can AI automation help my business?','It can reduce repetitive tasks such as handling common enquiries and follow-ups. The right setup depends on your business requirements, so we scope it with you first.'],
  ['How do I request a quote?','Message us on WhatsApp with your project details, or use the form below. The more you share about your goals, the more accurate the quote.']
]

function Eyebrow({ children, light }) {
  return <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] ${light ? 'text-electric' : 'text-electric'}`}><span className="h-px w-10 bg-electric" />{children}</p>
}

function UiMock() {
  return (
    <div className="h-full w-full bg-navy p-5">
      <div className="flex h-full flex-col border border-white/15 bg-ink">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-electric" /><span className="h-2.5 w-2.5 rounded-full bg-white/30" /><span className="h-2.5 w-2.5 rounded-full bg-white/30" /><span className="ml-3 h-2 w-28 bg-white/15" /></div>
        <div className="grid flex-1 grid-cols-[64px_1fr]">
          <div className="space-y-3 border-r border-white/10 p-3"><div className="h-8 bg-electric" /><div className="h-2 bg-white/25" /><div className="h-2 bg-white/25" /><div className="h-2 bg-white/25" /></div>
          <div className="p-4">
            <div className="h-4 w-2/3 bg-white" /><div className="mt-2 h-4 w-1/2 bg-electric" /><div className="mt-4 h-2 w-full bg-white/20" /><div className="mt-2 h-2 w-4/5 bg-white/20" />
            <div className="mt-5 grid grid-cols-3 gap-3"><div className="h-16 border border-white/15 bg-white/5" /><div className="h-16 border border-electric/50 bg-electric/10" /><div className="h-16 border border-white/15 bg-white/5" /></div>
            <div className="mt-5 h-9 w-32 bg-electric" />
          </div>
        </div>
      </div>
    </div>
  )
}

function AiMock() {
  const nodes = [['Enquiry comes in','WhatsApp / form'],['AI understands','Intent + details'],['Smart response','Instant, on-brand'],['Follow-up','No lead forgotten']]
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 bg-navy p-6">
      {nodes.map(([t,s],i) => (
        <div key={t} className="flex items-center gap-4">
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center border ${i===1 ? 'border-electric bg-electric text-white' : 'border-white/20 text-electric'}`}>{i===1 ? <Bot size={20}/> : <Workflow size={20}/>}</div>
          <div className="flex-1 border border-white/10 bg-ink px-4 py-3"><p className="font-display text-sm font-bold">{t}</p><p className="text-xs text-white/50">{s}</p></div>
          {i < nodes.length-1 && <span className="hidden text-electric sm:block">↓</span>}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [heroIndex, setHeroIndex] = useState(0)
  const [filter, setFilter] = useState('All')
  const [openFaq, setOpenFaq] = useState(0)
  const [form, setForm] = useState({ name:'', business:'', contact:'', service:'Website Development & Management', message:'' })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    const timer = setInterval(() => setHeroIndex(i => (i + 1) % HERO_IMAGES.length), 4500)
    return () => { window.removeEventListener('scroll', onScroll); clearInterval(timer) }
  }, [])

  const projects = useMemo(() => filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.cats.includes(filter)), [filter])

  const enquire = (serviceTitle) => {
    setForm(f => ({ ...f, service: serviceTitle }))
    document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' })
  }

  const submitForm = (e) => {
    e.preventDefault()
    const lines = [
      "Hello Lev's Digital, I would like to start a project.",
      `Name: ${form.name}`,
      form.business && `Business: ${form.business}`,
      `Contact: ${form.contact}`,
      `Service needed: ${form.service}`,
      `Project details: ${form.message}`
    ].filter(Boolean)
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank')
  }

  const nav = [['Home','#home'],['About','#about'],['Services','#services'],['Projects','#projects'],['Contact','#contact']]

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink font-sans">
      {/* NAV */}
      <header className={`fixed inset-x-3 top-3 z-50 overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl transition-all sm:inset-x-5 ${scrolled ? 'bg-ink/95 backdrop-blur-xl' : 'bg-ink/75 backdrop-blur-xl'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="leading-none" aria-label="Lev's Digital home">
            <span className="font-display text-2xl font-black tracking-tight sm:text-3xl">LV<span className="text-electric">S</span></span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.42em] text-white/80">Digital</span>
          </a>
          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map(([label,href]) => <a key={label} href={href} className="text-sm font-semibold text-white/75 transition hover:text-white">{label}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            {CONTACT.instagram && <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:border-electric hover:text-electric sm:flex"><Instagram size={18}/></a>}
            <a href="#contact" className="clip-corner hidden bg-electric px-5 py-3 font-display text-sm font-bold transition hover:bg-white hover:text-ink sm:block">Let’s Work Together</a>
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 lg:hidden">{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-ink px-4 py-4 lg:hidden">
            {nav.map(([label,href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="mb-2 block rounded-2xl bg-white/5 px-4 py-3.5 font-display text-xl font-bold">{label}</a>)}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-4 block min-h-[52px] rounded-full bg-electric px-5 py-4 text-center font-display font-bold">Let’s Work Together</a>
          </nav>
        )}
      </header>

      {/* HERO - supplied flyers as rotating background */}
      <section id="home" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden rounded-b-[2.5rem]">
        {HERO_IMAGES.map((img,i) => (
          <img key={img.src} src={img.src} alt={`Lev's Digital ${img.label} design`} loading={i===0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover object-[72%_center] transition-opacity duration-1000 ${i===heroIndex ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        <div className="bg-blueprint absolute inset-0 opacity-40" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-8 pt-32 sm:px-6 sm:pb-10 sm:pt-36 lg:px-8">
          <Eyebrow>Web · Design · AI Automation</Eyebrow>
          <h1 className="mt-5 max-w-4xl font-display text-[2.65rem] font-black leading-[0.98] tracking-tight min-[420px]:text-6xl sm:text-7xl lg:text-8xl">
            We Turn Ideas Into <span className="text-electric">Digital Experiences.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            From powerful websites and creative visuals to intuitive interfaces and intelligent business automation, Lev’s Digital helps businesses move forward with technology and creativity.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#projects" className="clip-corner group flex min-h-[56px] items-center justify-center gap-3 bg-electric px-7 py-4 text-center font-display font-bold transition hover:bg-white hover:text-ink">Explore Our Work <ArrowRight className="transition group-hover:translate-x-1" size={19}/></a>
            <a href="#contact" className="flex min-h-[56px] items-center justify-center gap-3 rounded-full border border-white/35 bg-ink/40 px-7 py-4 text-center font-display font-bold backdrop-blur transition hover:border-electric hover:text-electric">Start a Project <ArrowUpRight size={19}/></a>
          </div>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-5 border-t border-white/15 pt-5 sm:mt-14 sm:pt-6">
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-white/75">
              <span className="flex items-center gap-2"><ShieldCheck className="text-electric" size={18}/> Quality Work</span>
              <span className="flex items-center gap-2"><Clock className="text-electric" size={18}/> On-Time Delivery</span>
              <span className="flex items-center gap-2"><Users className="text-electric" size={18}/> Client Satisfaction</span>
              <span className="flex items-center gap-2"><Sparkles className="text-electric" size={18}/> Affordable Rates</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="mr-1 hidden text-xs font-bold uppercase tracking-[0.25em] text-white/60 sm:block">{HERO_IMAGES[heroIndex].label}</span>
              {HERO_IMAGES.map((img,i) => (
                <button key={img.src} onClick={() => setHeroIndex(i)} aria-label={`Show ${img.label}`}
                  className={`h-14 w-11 overflow-hidden rounded-xl border-2 transition ${i===heroIndex ? 'border-electric' : 'border-white/25 opacity-60 hover:opacity-100'}`}>
                  <img src={img.src} alt="" className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="mx-3 my-3 overflow-hidden rounded-full bg-electric py-3 text-ink sm:mx-5">
        <div className="animate-marquee flex w-max whitespace-nowrap font-display text-base font-black sm:text-lg uppercase tracking-wide">
          {[0,1].map(n => <span key={n} className="pr-2">Websites ✦ Graphic Design ✦ UI/UX Design ✦ AI Business Automations ✦ Websites ✦ Graphic Design ✦ UI/UX Design ✦ AI Business Automations ✦&nbsp;</span>)}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="relative overflow-hidden rounded-t-[2.5rem] bg-ice text-ink">
        <span className="text-outline pointer-events-none absolute -right-4 top-6 select-none font-display text-[22vw] font-black leading-none opacity-40 lg:text-[13rem]">LVS</span>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
          <div>
            <Eyebrow>About Lev’s Digital</Eyebrow>
            <h2 className="mt-5 font-display text-[2rem] font-black leading-[1.05] sm:text-6xl">A creative digital studio for businesses that want to <span className="text-electric">look serious online.</span></h2>
            <p className="mt-7 text-lg leading-relaxed text-ink/70">Lev’s Digital combines modern technology, creative design and intelligent automation to help businesses build stronger digital experiences and operate more efficiently.</p>
            <p className="mt-4 leading-relaxed text-ink/65">We start with the business problem, not the template. Then we design and build something useful: a website that earns trust, visuals that get remembered, interfaces that feel effortless, and automations that quietly save hours.</p>
            <div className="mt-9 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
              {['Innovation','Creativity','Reliability','Quality execution'].map(v => (
                <div key={v} className="flex items-center gap-3 rounded-2xl bg-white/80 px-5 py-4 font-display font-bold shadow-sm"><Check className="text-electric" size={19}/>{v}</div>
              ))}
            </div>
          </div>
          <div className="relative mx-auto mb-12 w-full max-w-lg lg:mb-0">
            <img src="/images/branding.png" alt="Lev's Digital branding and visual identity design" loading="lazy" className="w-4/5 rounded-[2rem] border-8 border-white shadow-2xl" />
            <img src="/images/html-css.png" alt="Lev's Digital HTML and CSS website design" loading="lazy" className="absolute -bottom-10 right-0 w-1/2 rounded-[1.75rem] border-8 border-white shadow-2xl" />
            <div className="absolute -left-2 top-8 -rotate-3 rounded-full bg-electric px-4 py-2 sm:-left-3 font-display text-sm font-black text-white shadow-lg">Let’s Build Together →</div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-blueprint overflow-hidden rounded-t-[2.5rem] bg-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><Eyebrow>What We Do</Eyebrow>
              <h2 className="mt-5 max-w-2xl font-display text-[2rem] font-black leading-[1.05] sm:text-6xl">Four capabilities.<br/>One digital team.</h2></div>
            <p className="max-w-sm text-white/60">Everything a growing business needs to show up well online and work smarter behind the scenes.</p>
          </div>

          <div className="mt-16 space-y-6">
            {SERVICES.map((s,i) => { const Icon = s.icon; return (
              <article key={s.id} className="group grid overflow-hidden rounded-[2rem] border border-white/12 bg-navy/70 shadow-2xl lg:grid-cols-12">
                <div className={`relative min-h-56 sm:min-h-64 lg:col-span-5 ${i%2 ? 'lg:order-2' : ''}`}>
                  {s.image ? <img src={s.image} alt={`${s.title} example by Lev's Digital`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                    : s.id === 'uiux' ? <div className="absolute inset-0"><UiMock/></div> : <div className="absolute inset-0"><AiMock/></div>}
                  <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 font-display text-sm font-black text-electric">{s.num}</span>
                </div>
                <div className={`p-5 sm:p-10 lg:col-span-7 ${i%2 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-electric text-white"><Icon size={23}/></span>
                    <p className="font-display font-bold text-electric">{s.tagline}</p></div>
                  <h3 className="mt-5 font-display text-2xl font-black leading-tight sm:text-4xl">{s.title}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-white/65">{s.desc}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.items.map(item => <li key={item} className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/75">{item}</li>)}
                  </ul>
                  <button onClick={() => enquire(s.title)} className="mt-8 flex items-center gap-2 font-display font-bold text-electric transition hover:gap-4">Enquire about this service <ArrowRight size={18}/></button>
                </div>
              </article>
            )})}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="overflow-hidden rounded-t-[2.5rem] bg-[#FFF8F0] text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
          <Eyebrow>Selected Work</Eyebrow>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl font-display text-[2rem] font-black leading-[1.05] sm:text-6xl">Work that makes brands <span className="text-electric">look the part.</span></h2>
            <p className="max-w-sm text-ink/60">Real design work from the studio. New website, UI/UX and automation case studies are added here as they are completed.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map(f => <button key={f} onClick={() => setFilter(f)} className={`min-h-[44px] rounded-full px-4 py-2.5 font-display text-sm font-bold transition ${filter===f ? 'bg-ink text-white' : 'border border-ink/20 hover:border-electric hover:text-electric'}`}>{f}</button>)}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {projects.map((p,i) => (
              <article key={p.title} className={`group overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl ${i%3===1 ? 'lg:translate-y-8' : ''}`}>
                <div className="aspect-[3/4] overflow-hidden bg-navy">
                  {p.image ? <img src={p.image} alt={`${p.title} by Lev's Digital`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                    : p.kind === 'uiux' ? <UiMock/> : <AiMock/>}
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-electric">{p.category}</p>
                  <h3 className="mt-2 font-display text-2xl font-black">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.desc}</p>
                  <p className="mt-4 border-t border-ink/10 pt-4 text-xs font-semibold uppercase tracking-wider text-ink/45">{p.services}</p>
                  {p.image
                    ? <a href={p.image} target="_blank" rel="noreferrer" className="mt-5 flex items-center gap-2 font-display font-bold text-electric">View Design <ArrowUpRight size={18}/></a>
                    : <button onClick={() => enquire(p.category === 'AI Automations' ? 'AI Business Automations' : 'UI/UX Design')} className="mt-5 flex items-center gap-2 font-display font-bold text-electric">Enquire About This <ArrowRight size={18}/></button>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="relative overflow-hidden rounded-t-[2.5rem] bg-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
          <Eyebrow>Why Lev’s Digital</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-[2rem] font-black leading-[1.05] sm:text-6xl">The kind of digital team you want <span className="text-electric">handling your business.</span></h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(([t,d],i) => (
              <div key={t} className="rounded-[1.75rem] border border-white/10 bg-ink/40 p-6 transition hover:bg-ink sm:p-8">
                <p className="font-display text-sm font-black text-electric">0{i+1}</p>
                <h3 className="mt-4 font-display text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="overflow-hidden rounded-t-[2.5rem] bg-ice text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
          <Eyebrow>Our Process</Eyebrow>
          <h2 className="mt-5 font-display text-[2rem] font-black leading-[1.05] sm:text-6xl">From idea to <span className="text-electric">delivered.</span></h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {PROCESS.map((step,i) => { const Icon = step.icon; return (
              <div key={step.num} className="relative overflow-hidden rounded-[1.75rem] bg-white/80 p-6 pt-8 shadow-sm">
                <span className="text-outline absolute right-4 top-3 font-display text-5xl font-black opacity-70">{step.num}</span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-electric text-white"><Icon size={22}/></span>
                <h3 className="mt-5 font-display text-2xl font-black">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{step.desc}</p>
                {i < PROCESS.length-1 && <ArrowRight className="hidden" />}
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* FEEDBACK */}
      <section className="overflow-hidden rounded-t-[2.5rem] bg-ink">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center lg:py-28">
          <p className="font-display text-8xl font-black leading-none text-electric">&ldquo;</p>
          <Eyebrow>Client Feedback</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-black leading-tight sm:text-5xl">Real reviews from real clients will live here.</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60">We would rather show you honest feedback than invented testimonials. As projects are completed, client words will be featured in this space.</p>
          <a href="#contact" className="clip-corner mt-9 inline-flex min-h-[56px] w-full items-center justify-center gap-3 bg-electric px-7 py-4 text-center font-display font-bold sm:w-auto transition hover:bg-white hover:text-ink">Become Our Next Success Story <ArrowRight size={18}/></a>
        </div>
      </section>

      {/* FAQ */}
      <section className="overflow-hidden rounded-t-[2.5rem] bg-[#FFF8F0] text-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 py-24 lg:grid-cols-[1fr_1.6fr] lg:px-8 lg:py-32">
          <div><Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-5 font-display text-[2rem] font-black leading-[1.05] sm:text-5xl">Questions, answered straight.</h2>
            <p className="mt-5 text-ink/60">Anything else on your mind? Message us on WhatsApp and ask directly.</p>
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-3.5 font-display font-bold text-white sm:w-auto transition hover:bg-electric"><MessageCircle size={19}/> Chat on WhatsApp</a>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {FAQS.map(([q,a],i) => (
              <div key={q}>
                <button onClick={() => setOpenFaq(openFaq===i ? -1 : i)} className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-bold sm:gap-6 sm:py-5 sm:text-lg" aria-expanded={openFaq===i}>
                  {q}<span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${openFaq===i ? 'rotate-45 border-electric bg-electric text-white' : 'border-ink/20'}`}><Plus size={18}/></span>
                </button>
                {openFaq===i && <p className="max-w-2xl pb-6 leading-relaxed text-ink/65">{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-blueprint relative overflow-hidden rounded-t-[2.5rem] bg-ink">
        <span className="text-outline pointer-events-none absolute -left-4 bottom-0 select-none font-display text-[20vw] font-black leading-none opacity-30 lg:text-[11rem]">LET’S GO</span>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h2 className="mt-5 font-display text-[2rem] font-black leading-[1.05] sm:text-6xl">Have an Idea? <span className="text-electric">Let’s Make It Happen.</span></h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/65">Tell us what you’re building, what your business needs, or what you’d like to improve. Let’s find the right digital solution.</p>
            <div className="mt-10 space-y-4">
              <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl sm:gap-5 border border-white/15 bg-navy/70 p-4 transition hover:border-electric sm:p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-electric"><MessageCircle/></span>
                <span><span className="block text-xs font-bold uppercase tracking-[0.25em] text-white/50">Call / WhatsApp</span>
                <span className="font-display text-base font-bold leading-snug sm:text-lg"><span className="block min-[480px]:inline">{CONTACT.phone1}</span><span className="hidden min-[480px]:inline"> &nbsp;|&nbsp; </span><span className="block min-[480px]:inline">{CONTACT.phone2}</span></span></span>
                <ArrowUpRight className="ml-auto shrink-0 text-electric"/>
              </a>
              {CONTACT.instagram
                ? <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl sm:gap-5 border border-white/15 bg-navy/70 p-4 transition hover:border-electric sm:p-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 text-electric"><Instagram/></span>
                    <span><span className="block text-xs font-bold uppercase tracking-[0.25em] text-white/50">Instagram</span>
                    <span className="font-display text-base font-bold leading-snug sm:text-lg">Follow our creative journey <span className="text-electric">@levsdigital</span></span></span>
                    <ArrowUpRight className="ml-auto shrink-0 text-electric"/></a>
                : <div className="flex items-center gap-4 rounded-3xl sm:gap-5 border border-dashed border-white/20 bg-navy/40 p-4 sm:p-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 text-electric"><Instagram/></span>
                    <span><span className="block text-xs font-bold uppercase tracking-[0.25em] text-white/50">Instagram</span>
                    <span className="font-display text-base font-bold leading-snug sm:text-lg">Follow our creative journey — handle coming soon</span></span></div>}
              {CONTACT.email && (
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-4 rounded-3xl sm:gap-5 border border-white/15 bg-navy/70 p-4 transition hover:border-electric sm:p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 text-electric"><Mail/></span>
                  <span><span className="block text-xs font-bold uppercase tracking-[0.25em] text-white/50">Email</span>
                  <span className="font-display text-base font-bold leading-snug sm:text-lg">{CONTACT.email}</span></span></a>
              )}
            </div>
            <p className="mt-8 flex items-center gap-3 text-sm text-white/50"><Layers className="text-electric" size={18}/> Websites · Graphic Design · UI/UX · AI Automations</p>
          </div>

          <form onSubmit={submitForm} className="rounded-[2rem] border border-white/12 bg-navy/90 p-5 shadow-2xl backdrop-blur sm:p-8 lg:p-9">
            <h3 className="font-display text-2xl font-black">Start a Project</h3>
            <p className="mt-2 text-sm text-white/55">This form opens WhatsApp with your enquiry ready to send. No account needed.</p>
            <div className="mt-6 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5">
              <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-white/55">Your Name *</span>
                <input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="e.g. Chidi Okafor" className="min-h-[52px] w-full rounded-2xl border border-white/15 bg-ink px-4 py-3.5 text-base placeholder:text-white/30" /></label>
              <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-white/55">Business Name</span>
                <input value={form.business} onChange={e => setForm({...form,business:e.target.value})} placeholder="If applicable" className="min-h-[52px] w-full rounded-2xl border border-white/15 bg-ink px-4 py-3.5 text-base placeholder:text-white/30" /></label>
              <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-white/55">Email or Phone *</span>
                <input required value={form.contact} onChange={e => setForm({...form,contact:e.target.value})} placeholder="How we reach you" className="min-h-[52px] w-full rounded-2xl border border-white/15 bg-ink px-4 py-3.5 text-base placeholder:text-white/30" /></label>
              <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-white/55">Service Required *</span>
                <select value={form.service} onChange={e => setForm({...form,service:e.target.value})} className="min-h-[52px] w-full rounded-2xl border border-white/15 bg-ink px-4 py-3.5 text-base">
                  {SERVICES.map(s => <option key={s.id}>{s.title}</option>)}
                  <option>Not sure yet</option>
                </select></label>
              <label className="block sm:col-span-2"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-white/55">Project Description *</span>
                <textarea required rows="5" value={form.message} onChange={e => setForm({...form,message:e.target.value})} placeholder="Tell us what you're building, what your business needs, or what you'd like to improve..." className="w-full resize-none rounded-2xl border border-white/15 bg-ink px-4 py-3.5 text-base placeholder:text-white/30" /></label>
            </div>
            <button type="submit" className="clip-corner mt-6 flex min-h-[56px] w-full items-center justify-center gap-3 bg-electric px-6 py-4 text-center font-display text-base font-bold sm:mt-7 sm:px-7 transition hover:bg-white hover:text-ink">
              Send Enquiry on WhatsApp <MessageCircle size={19}/>
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-white/45"><Zap size={14} className="text-electric"/> Simple code. Big results.</p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="overflow-hidden rounded-t-[2.5rem] border-t border-white/10 bg-black">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 pb-28 pt-10 text-center sm:flex-row sm:px-6 sm:pb-10 sm:pr-24 sm:text-left lg:px-8 lg:pr-28">
          <div className="leading-none"><span className="font-display text-2xl font-black sm:text-3xl">LV<span className="text-electric">S</span></span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.42em] text-white/70">Digital</span></div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-white/65 sm:justify-start">
            {nav.map(([label,href]) => <a key={label} href={href} className="hover:text-electric">{label}</a>)}
          </nav>
          {CONTACT.instagram && <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-display text-sm font-bold text-white/80 transition hover:text-electric"><Instagram size={18}/> @levsdigital</a>}
          <p className="text-sm text-white/45">© {new Date().getFullYear()} Lev’s Digital. Let’s Build Together.</p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Lev's Digital, I would like to start a project.")}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex h-14 w-14 ring-4 ring-white/20 sm:bottom-5 sm:right-5 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-110">
        <MessageCircle size={27}/>
      </a>
    </div>
  )
}
