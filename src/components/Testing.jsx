import { useState, useEffect, useRef } from 'react'
  import {
    ArrowDownRight, ArrowRight, ArrowUpRight, Menu as MenuIcon, X,
    Instagram, MapPin, Clock3, Phone, Sparkles, Heart, UtensilsCrossed,
    CalendarDays, Gift, ChevronRight, Coffee, Star, Quote, MoveRight
  } from 'lucide-react'

const photos = {
  hero: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
  coffee: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85',
  brunch: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85',
  dessert: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85',
  evening: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85',
  catering: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
  interior: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
  barista: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=85',
  pastry: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85',
}

  const menuCards = [
    { no: '01', title: 'A slower kind of morning', type: 'Breakfast & brunch', image: photos.brunch, description: 'A little comfort, something fresh, and a reason to stay awhile.' },
    { no: '02', title: 'Something sweet', type: 'Bakery & desserts', image: photos.dessert, description: 'A treat for the table, the afternoon, or just because.' },
    { no: '03', title: 'Stay for one more', type: 'Drinks & evenings', image: photos.evening, description: 'Cocktails, conversation, and the easy feeling of being here.' },
  ]

const marqueeWords = ['Coffee', 'Bakery', 'Cocktails', 'Good company', 'Brunch', 'Desserts', 'Long evenings', 'Kitchener']

/* ------------------------------------------------------------------ */
/* Reusable pieces                                                     */
/* ------------------------------------------------------------------ */

function ButtonLink({ href = '#menu', children, light = false, arrow = true, className = '' }) {
  return (
    <a
      href={href}
      className={`group/btn inline-flex min-h-12 items-center justify-center gap-3 px-5 text-[11px] font-bold uppercase tracking-[.12em] transition duration-200 ${
        light
          ? 'bg-cream text-plum hover:bg-white'
          : 'bg-plum text-cream hover:bg-copper'
      } ${className}`}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          size={15}
          strokeWidth={1.7}
          className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      )}
    </a>
  )
}

function SectionEyebrow({ children, tone = 'copper', light = false }) {
  const color = light ? 'text-mellow' : tone === 'mellow' ? 'text-mellow' : 'text-copper'
  const line = light ? 'bg-mellow' : tone === 'mellow' ? 'bg-mellow' : 'bg-copper'
  return (
    <p className={`eyebrow flex items-center gap-3 ${color}`}>
      <span className={`h-px w-8 ${line}`} />
      {children}
    </p>
  )
}

/* Reveal-on-scroll wrapper */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const links = [
    ['Our Story', '#story'], ['Menu', '#menu'], ['Events', '#events'],
    ['Catering', '#catering'], ['Visit Us', '#visit'],
  ]
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-white/10 bg-plum/95 backdrop-blur-md'
          : 'border-transparent bg-plum'
      } text-cream`}
    >
      <div className="container-wide flex h-[76px] items-center justify-between">
        <a href="#top" aria-label="Mickey’s Café & Lounge home" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-mellow/70 font-display text-xl text-mellow transition-colors group-hover:bg-mellow group-hover:text-plum">
            M
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[17px] tracking-[-.03em]">MICKEY’S</span>
            <span className="mt-1 block text-[8px] uppercase tracking-[.22em] text-cream/75">Café & Lounge</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="nav-link text-[10px] font-semibold uppercase tracking-[.14em] text-cream/85 hover:text-mellow"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="#menu" light className="min-h-10 px-4">Explore the menu</ButtonLink>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-plum transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-6 pb-6 pt-2" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a
              onClick={() => setOpen(false)}
              className="block border-b border-white/10 py-4 text-xs uppercase tracking-[.15em]"
              key={label}
              href={href}
            >
              {label}
            </a>
          ))}
          <a
            onClick={() => setOpen(false)}
            href="#menu"
            className="mt-5 inline-flex items-center gap-2 bg-cream px-4 py-3 text-xs font-bold uppercase tracking-widest text-plum"
          >
            Explore the menu <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-plum text-cream">
      {/* Soft ambient glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-mellow/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-[-140px] h-[380px] w-[380px] rounded-full bg-copper/20 blur-3xl" />

      <div className="container-wide relative grid min-h-[610px] items-center gap-10 py-14 md:grid-cols-[.92fr_1.08fr] md:py-16 lg:min-h-[680px]">
        <div className="relative z-10 pb-4 pt-2">
          <SectionEyebrow tone="mellow">Your neighbourhood gathering place</SectionEyebrow>

          <h1 className="display-heading mt-6 max-w-[600px] text-[clamp(3.7rem,7vw,6.6rem)] leading-[.91]">
            Good mornings.<br />
            <em className="text-mellow">Great evenings.</em>
          </h1>

          <p className="mt-7 max-w-[400px] text-sm leading-7 text-cream/75 md:text-[15px]">
            Coffee, food, cocktails and good company. Come as you are, find your favourite corner, and stay awhile.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#menu" light>Explore our menu</ButtonLink>
            <ButtonLink href="#visit" arrow={false} className="border border-cream/35 bg-transparent text-cream hover:border-mellow hover:text-mellow">
              Plan your visit
            </ButtonLink>
          </div>

          <div className="mt-12 flex items-center gap-3 text-[10px] uppercase tracking-[.15em] text-cream/60">
            <span className="flex h-8 w-8 animate-bounce items-center justify-center rounded-full border border-cream/30 [animation-duration:2.4s]">
              <ArrowDownRight size={15} />
            </span>
            A place for every part of your day
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="absolute -right-4 -top-5 z-10 hidden h-28 w-28 items-center justify-center rounded-full bg-mellow text-center text-[9px] font-bold uppercase leading-4 tracking-[.14em] text-plum sm:flex">
            <span>
              Come as you are<br />
              <span className="text-base">✳</span><br />
              Stay awhile
            </span>
          </div>

          <div className="relative h-[390px] overflow-hidden sm:h-[480px] md:h-[490px]">
            <img
              src={photos.hero}
              alt="Warm, welcoming café interior with tables ready for guests"
              className="hero-photo image-hover h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/55 via-plum/5 to-plum/10" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-cream">
              <div>
                <p className="eyebrow text-mellow">From first sip to last call</p>
                <p className="mt-2 font-display text-2xl sm:text-3xl">Your table is waiting.</p>
              </div>
              <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/50 sm:flex">
                <ArrowUpRight size={19} />
              </span>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 h-20 w-24 border-b border-l border-mellow/70 sm:-left-5 sm:h-28 sm:w-32" />
        </div>
      </div>

      {/* Feature strip */}
      <div className="border-t border-white/10">
        <div className="container-wide grid grid-cols-2 divide-x divide-white/10 py-4 sm:grid-cols-4">
          {[
            [Coffee, 'Morning coffee'], [UtensilsCrossed, 'Comforting food'],
            [Sparkles, 'Sweet moments'], [Heart, 'Good company'],
          ].map(([Icon, label]) => (
            <div key={label} className="flex items-center justify-center gap-2 py-3 text-[9px] uppercase tracking-[.13em] text-cream/75 sm:text-[10px]">
              <Icon size={15} className="text-mellow" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */

function Marquee() {
  const items = [...marqueeWords, ...marqueeWords]
  return (
    <div className="overflow-hidden border-y border-plum/15 bg-paper py-4">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {items.map((word, i) => (
          <span key={i} className="flex items-center gap-10 text-[11px] uppercase tracking-[.28em] text-plum/55">
            {word}
            <span className="text-copper">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Intro                                                               */
/* ------------------------------------------------------------------ */

function Intro() {
  return (
    <section id="story" className="paper-grain bg-paper py-20 md:py-28">
      <div className="container-wide grid items-center gap-12 md:grid-cols-[.92fr_1.08fr] md:gap-20">
        <Reveal className="relative order-2 md:order-1">
          <div className="grid grid-cols-[1fr_.72fr] items-end gap-4">
            <img src={photos.coffee} alt="Freshly prepared coffee on a café table" className="h-[300px] w-full object-cover sm:h-[390px]" />
            <div className="pb-10">
              <img src={photos.interior} alt="A welcoming café seating area" className="h-[190px] w-full object-cover sm:h-[240px]" />
              <p className="mt-3 text-[9px] uppercase tracking-[.15em] text-copper">A little everyday escape</p>
            </div>
          </div>
          <div className="absolute -bottom-4 left-4 flex h-20 w-20 items-center justify-center rounded-full bg-mellow text-center font-display text-sm leading-tight text-plum sm:left-8 sm:h-24 sm:w-24">
            Made for<br />moments
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 md:order-2">
          <SectionEyebrow>More than a café</SectionEyebrow>
          <h2 className="display-heading mt-5 text-5xl leading-[.98] sm:text-6xl lg:text-[4.5rem]">
            A familiar place<br />to <em>come back to.</em>
          </h2>
          <p className="mt-7 max-w-lg text-sm leading-7 text-plum/75">
            Mickey’s began with a simple idea: a neighbourhood gathering place that feels just as welcoming for your morning coffee as it does for your evening plans.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-7 text-plum/75">
            The best places become part of your routine — familiar faces, conversations that happen naturally, and always a reason to stay a little longer.
          </p>
          <a href="#visit" className="group/link mt-7 inline-flex items-center gap-3 border-b border-copper pb-2 text-[10px] font-bold uppercase tracking-[.15em] text-copper transition-all hover:gap-5">
            Get to know Mickey’s
            <ArrowRight size={15} className="transition-transform group-hover/link:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Menu                                                                */
/* ------------------------------------------------------------------ */

function MenuSection() {
  return (
    <section id="menu" className="bg-cream py-20 md:py-28">
      <div className="container-wide">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionEyebrow>Something for every mood</SectionEyebrow>
            <h2 className="display-heading mt-4 text-5xl leading-none sm:text-6xl">Pull up a chair.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-plum/70">
            From easy mornings to long evenings, there’s always something good to gather around.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {menuCards.map((item, i) => (
            <Reveal key={item.no} delay={i * 100}>
              <a href="#menu-details" className="group block">
                <div className="relative overflow-hidden bg-white">
                  <img
                    src={item.image}
                    alt={item.type}
                    className="image-hover h-[260px] w-full object-cover sm:h-[300px]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-paper text-[10px] text-plum shadow-sm">
                    {item.no}
                  </span>
                  <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-mellow text-plum transition duration-300 group-hover:rotate-45 group-hover:scale-110">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <p className="eyebrow mt-5 text-copper">{item.type}</p>
                <h3 className="display-heading mt-2 text-3xl transition-colors group-hover:text-copper">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-plum/70">{item.description}</p>
              </a>
            </Reveal>
          ))}
        </div>

        <div id="menu-details" className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-plum/20 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs leading-5 text-plum/65">
            Menu items and availability may vary. Check the current menu for the latest selection.
          </p>
          <ButtonLink href="#visit">View the menu</ButtonLink>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Evening                                                             */
/* ------------------------------------------------------------------ */

function EveningSection() {
  return (
    <section id="events" className="bg-plum text-cream">
      <div className="grid md:grid-cols-2">
        <div className="relative min-h-[340px] overflow-hidden md:min-h-[560px]">
          <img
            src={photos.evening}
            alt="Warmly lit lounge ready for an evening gathering"
            className="image-hover absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/20 to-transparent" />
          <div className="absolute bottom-6 left-6 border-l border-mellow pl-4 sm:bottom-10 sm:left-10">
            <p className="eyebrow text-mellow">As the day winds down</p>
            <p className="mt-2 font-display text-3xl sm:text-4xl">Make an evening of it.</p>
          </div>
        </div>

        <div className="flex items-center px-6 py-14 sm:px-12 md:px-14 lg:px-20">
          <Reveal className="max-w-lg">
            <p className="eyebrow mb-5 flex items-center gap-3 text-mellow">
              <CalendarDays size={14} /> Gather here
            </p>
            <h2 className="display-heading text-5xl leading-[.98] sm:text-6xl">
              Good people.<br /><em>Good plans.</em>
            </h2>
            <p className="mt-6 text-sm leading-7 text-cream/75">
              A casual catch-up, a special occasion, or an evening that turns into a story. Mickey’s is made for bringing people together.
            </p>

            <div className="mt-8 space-y-4 border-y border-cream/15 py-5">
              <div className="flex gap-4">
                <span className="mt-1 text-mellow"><Sparkles size={17} /></span>
                <div>
                  <h3 className="text-sm font-semibold">Events & special moments</h3>
                  <p className="mt-1 text-xs leading-5 text-cream/60">Check back for upcoming happenings and seasonal features.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="mt-1 text-mellow"><Heart size={17} /></span>
                <div>
                  <h3 className="text-sm font-semibold">Your people, your occasion</h3>
                  <p className="mt-1 text-xs leading-5 text-cream/60">Ask our team about gathering at Mickey’s.</p>
                </div>
              </div>
            </div>

            <ButtonLink href="#catering" light className="mt-8">Plan a gathering</ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Testimonial band                                                    */
/* ------------------------------------------------------------------ */

function Testimonial() {
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="container-wide">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Quote size={28} className="mx-auto text-copper" strokeWidth={1.4} />
          <p className="display-heading mt-6 text-2xl leading-snug text-plum sm:text-3xl md:text-4xl">
            “The kind of place that turns a quick coffee into a two-hour catch-up — and you don’t mind one bit.”
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[.18em] text-plum/55">
            <span className="h-px w-8 bg-plum/25" />
            A regular from the neighbourhood
            <span className="h-px w-8 bg-plum/25" />
          </div>
          <div className="mt-4 flex items-center justify-center gap-1 text-mellow">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Catering                                                            */
/* ------------------------------------------------------------------ */

function CateringSection() {
  return (
    <section id="catering" className="bg-paper py-20 md:py-28">
      <div className="container-wide grid items-center gap-12 md:grid-cols-[1fr_.9fr] md:gap-20">
        <Reveal>
          <SectionEyebrow>Bring everyone to the table</SectionEyebrow>
          <h2 className="display-heading mt-5 text-5xl leading-[.98] sm:text-6xl lg:text-[4.5rem]">
            A good gathering<br />starts with <em>good food.</em>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-plum/75">
            From office get-togethers to celebrations with family and friends, tell us a little about your occasion and we’ll help you explore catering options.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-plum/80">
            {['Corporate gatherings & team events', 'Weddings and milestone celebrations', 'Desserts, bakery favourites & custom menus'].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 text-copper">✳</span>
                {item}
              </li>
            ))}
          </ul>
          <ButtonLink href="mailto:REPLACE_WITH_APPROVED_CATERING_EMAIL" className="mt-8">
            Ask about catering
          </ButtonLink>
          <p className="mt-3 text-[10px] leading-5 text-plum/50">
            Catering availability, service area and menu options to be confirmed with the team.
          </p>
        </Reveal>

        <Reveal delay={120} className="relative">
          <img
            src={photos.catering}
            alt="A table prepared for a shared meal and catered gathering"
            className="h-[340px] w-full object-cover shadow-xl sm:h-[470px]"
          />
          <div className="absolute -bottom-5 -left-5 hidden max-w-[235px] bg-mellow p-5 shadow-lg sm:block">
            <p className="eyebrow text-plum/70">Make it memorable</p>
            <p className="mt-2 font-display text-2xl leading-tight text-plum">
              Thoughtful food.<br />Time well spent.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Loyalty                                                             */
/* ------------------------------------------------------------------ */

function LoyaltySection() {
  return (
    <section className="relative overflow-hidden bg-mellow py-14 sm:py-16">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-plum/15" />
      <div className="container-wide relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div className="flex items-start gap-5 sm:gap-7">
          <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border border-plum/35 sm:flex">
            <Gift size={27} strokeWidth={1.3} />
          </div>
          <div>
            <p className="eyebrow text-plum/70">A little something for coming back</p>
            <h2 className="display-heading mt-3 text-4xl leading-none sm:text-5xl">Meet My Mickey’s.</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-plum/75">
              Keep your favourites close and discover the rewards, gift cards and ways to enjoy more of Mickey’s. Member features will be available through the supported ordering and loyalty experience.
            </p>
          </div>
        </div>
        <a
          href="#visit"
          className="group inline-flex min-h-12 items-center gap-3 self-center border border-plum px-5 text-[10px] font-bold uppercase tracking-[.14em] text-plum transition hover:bg-plum hover:text-cream"
        >
          Explore member perks
          <MoveRight size={15} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Visit                                                               */
/* ------------------------------------------------------------------ */

function VisitSection() {
  return (
    <section id="visit" className="bg-cream py-20 md:py-24">
      <div className="container-wide">
        <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-20">
          <Reveal>
            <SectionEyebrow>We’ll save you a seat</SectionEyebrow>
            <h2 className="display-heading mt-5 text-5xl leading-[.98] sm:text-6xl">
              Come as you are.<br /><em>Stay awhile.</em>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-plum/70">
              Whether it’s your first visit or your usual spot, we look forward to welcoming you.
            </p>
            <ButtonLink
              href="https://maps.google.com/?q=Mickey%27s+Cafe+%26+Lounge+Kitchener+Ontario"
              className="mt-7"
            >
              Get directions
            </ButtonLink>
            <p className="mt-3 text-[10px] leading-5 text-plum/50">
              Confirm the official address before publishing this map link.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: MapPin,
                title: 'Find us',
                body: (
                  <>
                    Kitchener, Ontario<br />
                    Add approved street address here.
                  </>
                ),
              },
              {
                icon: Clock3,
                title: 'Opening hours',
                body: (
                  <>
                    Planning your visit?<br />
                    Current hours to be confirmed.
                  </>
                ),
              },
              {
                icon: Phone,
                title: 'Get in touch',
                body: <>Questions, celebrations or catering enquiries.</>,
                link: { href: 'mailto:REPLACE_WITH_APPROVED_EMAIL', label: 'Email the team' },
              },
            ].map((card, i) => {
              const Icon = card.icon
              return (
                <Reveal key={card.title} delay={i * 90}>
                  <div className="group h-full bg-paper p-6 transition-shadow duration-300 hover:shadow-lg sm:p-8">
                    <Icon className="text-copper" size={21} strokeWidth={1.5} />
                    <h3 className="display-heading mt-5 text-2xl">{card.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-plum/70">{card.body}</p>
                    {card.link && (
                      <a
                        href={card.link.href}
                        className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-copper transition-colors hover:text-plum"
                      >
                        {card.link.label}
                        <ArrowRight size={14} />
                      </a>
                    )}
                  </div>
                </Reveal>
              )
            })}

            <Reveal delay={270}>
              <div className="relative flex h-full min-h-[210px] flex-col justify-between overflow-hidden bg-plum p-6 text-cream sm:p-8">
                <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-mellow/25" />
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full border border-mellow/15" />
                <Instagram className="relative text-mellow" size={21} strokeWidth={1.5} />
                <div className="relative">
                  <h3 className="display-heading text-2xl">Stay in the loop.</h3>
                  <p className="mt-2 text-sm text-cream/70">Follow along for little moments from Mickey’s.</p>
                  <a
                    href="#visit"
                    className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-mellow transition-colors hover:text-cream"
                  >
                    Instagram link to be added
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="bg-plum text-cream">
      <div className="container-wide grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <a href="#top" className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-mellow/70 font-display text-xl text-mellow">
              M
            </span>
            <span>
              <span className="block font-display text-lg">MICKEY’S</span>
              <span className="mt-1 block text-[8px] uppercase tracking-[.22em] text-cream/70">Café & Lounge</span>
            </span>
          </a>
          <p className="mt-5 max-w-md text-sm leading-6 text-cream/65">
            Good mornings. Great evenings. A neighbourhood gathering place for coffee, food, cocktails and good company.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] uppercase tracking-[.14em] text-cream/75">
          <a href="#story" className="transition-colors hover:text-mellow">Our Story</a>
          <a href="#menu" className="transition-colors hover:text-mellow">Menu</a>
          <a href="#events" className="transition-colors hover:text-mellow">Events</a>
          <a href="#catering" className="transition-colors hover:text-mellow">Catering</a>
          <a href="#visit" className="transition-colors hover:text-mellow">Contact</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col gap-2 py-4 text-[10px] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Mickey’s Café & Lounge. All rights reserved.</span>
          <span>Privacy policy · Accessibility</span>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

export default function Testing() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        <MenuSection />
        <EveningSection />
        <Testimonial />
        <CateringSection />
        <LoyaltySection />
        <VisitSection />
      </main>
      <Footer />
    </>
  )
}