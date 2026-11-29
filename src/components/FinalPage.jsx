import React, { useEffect, useRef } from 'react'
import {
    ArrowRight, ArrowUpRight, Star, CalendarDays, Sparkles, Heart, Quote,
    Gift, MoveRight, MapPin, Clock3, Phone, Coffee,
} from 'lucide-react'

// ============================================================
// IMAGES
// ============================================================
const photos = {
    hero: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
    coffee: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85',
    brunch: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85',
    dessert: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85',
    evening: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85',
    interior: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
    catering: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
    events: 'https://images.unsplash.com/photo-1517456793572-1d8efd6dc135?auto=format&fit=crop&w=1200&q=85',
    community: 'https://images.unsplash.com/photo-1484494789010-20fc1a011197?auto=format&fit=crop&w=1200&q=85'
}

const menuCards = [
    { no: '01', title: 'A slower kind of morning', type: 'Breakfast & brunch', image: photos.brunch, description: 'A little comfort, something fresh, and a reason to stay awhile.' },
    { no: '02', title: 'Something sweet', type: 'Bakery & desserts', image: photos.dessert, description: 'A treat for the table, the afternoon, or just because.' },
    { no: '03', title: 'Stay for one more', type: 'Drinks & evenings', image: photos.evening, description: 'Cocktails, conversation, and the easy feeling of being here.' },
]

// ============================================================
// REVEAL — IntersectionObserver scroll animation
// ============================================================

function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
    const ref = useRef(null);
    const [visible, setVisible] = React.useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        // Avoid hiding content if IntersectionObserver is unavailable
        if (!('IntersectionObserver' in window)) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0,
                rootMargin: '0px 0px 0px 0px',
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            className={`${className} transition-all duration-700 ease-out ${visible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-0'
                }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </Tag>
    );
}


// ============================================================
// BUTTON LINK
// ============================================================
function ButtonLink({ href = '#menu', children, light = false, arrow = true, className = '' }) {
    return (
        <a
            href={href}
            className={`group/btn inline-flex min-h-12 items-center justify-center gap-3 px-6 text-[11px] font-bold uppercase tracking-[.14em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-mellow-yellow)] focus-visible:ring-offset-2 ${light
                ? 'bg-[var(--color-theme-cream)] text-[var(--color-dusty-plumb)] hover:bg-white hover:shadow-lg'
                : 'bg-[var(--color-dusty-plumb)] text-[var(--color-theme-cream)] hover:bg-[var(--color-copper-cup)] hover:shadow-lg'
                } ${className}`}
        >
            {children}
            {arrow && (
                <ArrowUpRight
                    size={15}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
            )}
        </a>
    )
}

// ============================================================
// DOT TEXTURE — shared decorative background
// ============================================================
function DotTexture() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
                backgroundImage: 'radial-gradient(var(--color-dusty-plumb) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
            }}
        />
    )
}

// ============================================================
// PAGE
// ============================================================
const FinalPage = () => {
    const marqueeWords = ['Coffee', 'Bakery', 'Cocktails', 'Good company', 'Brunch', 'Desserts', 'Long evenings', 'Kitchener']
    const items = [...marqueeWords, ...marqueeWords]

    return (
        <div className="overflow-x-hidden">

            {/* ===== HERO ===== */}


            {/* ===== MARQUEE ===== */}
            <section aria-hidden="true">
                <div className="overflow-hidden border-y border-[var(--color-dusty-plumb)]/15 bg-[var(--color-theme-cream)] py-4">
                    <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
                        {items.map((word, i) => (
                            <span key={i} className="flex items-center gap-10 text-xs uppercase tracking-[.22em] text-[var(--color-dusty-plumb)]/60">
                                {word}
                                <span className="text-[var(--color-copper-cup)]">✳</span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== STORY ===== */}
            <section className="relative overflow-hidden bg-theme-cream py-20 text-[var(--color-dusty-plumb)] md:py-28">
                <DotTexture />
                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <div className="grid items-center gap-14 md:grid-cols-2 md:gap-16 lg:gap-24">

                        {/* LEFT: Layered images */}
                        <Reveal className="relative order-2 md:order-1">
                            <div className="relative overflow-hidden">
                                <img
                                    src={photos.coffee}
                                    alt="Freshly prepared coffee"
                                    loading="lazy"
                                    className="h-[340px] w-full object-cover transition-transform duration-700 ease-out hover:scale-105 sm:h-[420px] lg:h-[520px]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dusty-plumb)]/30 to-transparent" />
                            </div>

                            <div className="absolute -bottom-10 right-0 hidden w-[45%] overflow-hidden border-8 border-[var(--color-theme-cream)] shadow-2xl sm:block">
                                <img
                                    src={photos.interior}
                                    alt="Café seating area"
                                    loading="lazy"
                                    className="h-[200px] w-full object-cover lg:h-[240px]"
                                />
                            </div>

                            <div className="absolute -left-4 -top-4 flex h-24 w-24 animate-[float_6s_ease-in-out_infinite] items-center justify-center rounded-full border-2 border-[var(--color-copper-cup)] bg-[var(--color-mellow-yellow)] text-center font-montserrat text-xs  leading-tight text-[var(--color-dusty-plumb)] shadow-lg sm:-left-6 sm:-top-6 sm:h-28 sm:w-28 sm:text-sm">
                                Made for
                                <br />
                                moments
                            </div>

                            <div className="absolute bottom-6 left-6 hidden bg-[var(--color-theme-cream)]/95 px-4 py-2 backdrop-blur-sm sm:block">
                                <p className="font-montserrat text-[10px] uppercase tracking-[0.18em] text-[var(--color-copper-cup)]">
                                    A little everyday escape
                                </p>
                            </div>
                        </Reveal>

                        {/* RIGHT: Story */}
                        <Reveal delay={120} className="order-1 md:order-2 md:pl-4 lg:pl-8">
                            <p className="flex items-center gap-3 font-montserrat text-xs uppercase tracking-[0.2em] text-[var(--color-copper-cup)] sm:text-sm">
                                <span className="h-px w-8 bg-[var(--color-copper-cup)]" />
                                More than a café
                            </p>

                            <h2 className="mt-5 font-heading text-4xl leading-[1.02] tracking-tight sm:text-5xl md:text-6xl lg:text-[4rem]">
                                A Place for Every
                                <br />
                                <p className=" text-[var(--color-copper-cup)]">
                                    Part of Your Day
                                </p>
                            </h2>

                            <div className="mt-7 h-px w-16 bg-[var(--color-mellow-yellow)]" />

                            <p className="mt-6 max-w-lg font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base sm:leading-8">
                                Mickey's is made for more than one occasion. Meet a friend over
                                coffee, take a break with something delicious, catch up with
                                colleagues or make plans for the evening.
                            </p>

                            <p className="mt-4 max-w-lg font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base sm:leading-8">
                                Thoughtfully designed and welcoming, it's a place that moves with
                                you.
                            </p>

                            <a
                                href="#visit"
                                className="group/link mt-8 inline-flex items-center gap-3 border-b border-[var(--color-copper-cup)]/60 pb-3 font-montserrat text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-copper-cup)] transition-all duration-300 hover:gap-5 hover:border-[var(--color-dusty-plumb)] hover:text-[var(--color-dusty-plumb)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-mellow-yellow)] focus-visible:ring-offset-4 sm:text-sm"
                            >
                                Discover Mickey's
                                <ArrowRight
                                    size={15}
                                    strokeWidth={1.7}
                                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                                />
                            </a>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ===== MENU / FOOD & BEVERAGE ===== */}
            <section id="menu" className="relative overflow-hidden bg-[var(--color-dusty-plumb)] py-20 text-[var(--color-theme-cream)] sm:py-24 lg:py-32">
                <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <Reveal className="mb-14 max-w-4xl md:mb-20">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-[var(--color-mellow-yellow)]" />
                            <p className="font-montserrat text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-mellow-yellow)] sm:text-sm">
                                Food &amp; Beverage
                            </p>
                        </div>

                        <h2 className="mt-5 font-heading text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                            Come for the Coffee.
                            <span className="text-[var(--color-mellow-yellow)]"> Stay for Everything Else.</span>
                        </h2>

                        <p className="mt-6 max-w-xl font-montserrat text-base leading-7 text-[var(--color-theme-cream)]/80 sm:text-lg sm:leading-8">
                            Great coffee is just the beginning. Explore fresh pastries, satisfying
                            lunches, indulgent desserts and an inviting selection of wines and
                            cocktails. Whatever you're in the mood for, there's something worth
                            discovering.
                        </p>
                    </Reveal>

                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {menuCards.map((item, index) => (
                            <Reveal key={item.no} delay={index * 100}>
                                <div className={`group min-w-0 h-full ${index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                                    <a
                                        href="#menu-details"
                                        className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-mellow-yellow)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-dusty-plumb)]"
                                    >
                                        <div className="relative overflow-hidden bg-[var(--color-copper-cup)]/20">
                                            <img
                                                src={item.image}
                                                alt={item.type}
                                                loading="lazy"
                                                className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${index === 0 ? 'h-[280px] sm:h-[360px] lg:h-[360px]' : 'h-[280px] sm:h-[320px] lg:h-[360px]'
                                                    }`}
                                            />

                                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-dusty-plumb)]/75 via-[var(--color-dusty-plumb)]/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                                            <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center border border-[var(--color-theme-cream)]/50 bg-[var(--color-theme-cream)]/95 font-montserrat text-sm text-[var(--color-dusty-plumb)] shadow-sm">
                                                {item.no}
                                            </span>

                                            <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-mellow-yellow)] text-[var(--color-dusty-plumb)] shadow-md transition-all duration-300 group-hover:rotate-45 group-hover:scale-110">
                                                <ArrowUpRight size={19} strokeWidth={1.6} />
                                            </span>

                                            <div className="absolute bottom-5 left-5 right-16 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                                                <p className="font-montserrat text-xs uppercase tracking-[0.18em] text-[var(--color-theme-cream)]">
                                                    Explore the menu
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex min-h-[155px] flex-col border-b border-[var(--color-theme-cream)]/20 py-5 transition-colors duration-300 group-hover:border-[var(--color-mellow-yellow)] sm:min-h-[170px]">
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <p className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-mellow-yellow)] sm:text-xs">
                                                        {item.type}
                                                    </p>
                                                    <h3 className="mt-2 font-montserrat text-2xl font-medium leading-tight tracking-tight text-[var(--color-theme-cream)] sm:text-3xl">
                                                        {item.title}
                                                    </h3>
                                                </div>
                                                <span className="mt-1 shrink-0 font-montserrat text-sm text-[var(--color-mellow-yellow)]/70">
                                                    0{index + 1}
                                                </span>
                                            </div>

                                            <p className="mt-3 max-w-sm font-montserrat text-sm leading-7 text-[var(--color-theme-cream)]/80">
                                                {item.description}
                                            </p>
                                        </div>
                                    </a>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={200} className="mt-12 flex flex-col gap-6 pt-8 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex max-w-xl items-start gap-3">
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--color-mellow-yellow)]" />
                            <p className="font-montserrat text-sm leading-7 text-[var(--color-theme-cream)]/75">
                                Menu items and availability may vary. Check our current menu for
                                the latest selection.
                            </p>
                        </div>

                        <div className="shrink-0">
                            <ButtonLink href="/menu" light>Explore Our Menu</ButtonLink>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ===== EVENING EXPERIENCE ===== */}
            <section id="evening" className="relative overflow-hidden bg-[var(--color-theme-cream)] py-20 text-[var(--color-dusty-plumb)] md:py-28">
                <DotTexture />
                <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 md:grid-cols-[.9fr_1fr] md:gap-16 lg:gap-20 lg:px-14 xl:px-20">

                    <Reveal className="relative order-2 md:order-1">
                        <div className="relative overflow-hidden">
                            <img
                                src={photos.evening}
                                alt="Warmly lit lounge ready for an evening gathering"
                                loading="lazy"
                                className="h-[340px] w-full object-cover shadow-xl transition-transform duration-700 ease-out hover:scale-[1.03] sm:h-[470px]"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-dusty-plumb)]/40 to-transparent" />
                        </div>

                        <div className="absolute -bottom-5 -left-5 hidden max-w-[235px] bg-[var(--color-mellow-yellow)] p-5 shadow-lg sm:block">
                            <p className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[var(--color-dusty-plumb)]/70">
                                As the day winds down
                            </p>
                            <p className="mt-2 font-montserrat text-xl leading-tight text-[var(--color-dusty-plumb)] sm:text-2xl">
                                A different
                                <br />
                                energy.
                            </p>
                        </div>
                    </Reveal>

                    <Reveal delay={120} className="order-1 md:order-2">
                        <p className="flex items-center gap-3 font-montserrat text-xs uppercase tracking-[0.2em] text-[var(--color-copper-cup)] sm:text-sm">
                            <span className="h-px w-8 bg-[var(--color-copper-cup)]" />
                            Evening Experience
                        </p>

                        <h2 className="mt-5 font-heading text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl md:text-6xl lg:text-[4rem]">
                            From First Coffee
                            <br />
                            to <p className="text-[var(--color-copper-cup)]">Last Call</p>
                        </h2>

                        <div className="mt-6 h-px w-16 bg-[var(--color-mellow-yellow)]" />

                        <p className="mt-6 max-w-lg font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base sm:leading-8">
                            As the evening unfolds, Mickey's takes on a different energy. Discover
                            handcrafted cocktails, a favourite glass of wine and delicious bites
                            worth sharing.
                        </p>

                        <p className="mt-4 max-w-lg font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base sm:leading-8">
                            Whether it's an after-work drink, a date night or a spontaneous
                            get-together, there's always a reason to meet at Mickey's.
                        </p>

                        <ButtonLink href="/menu#drinks" className="mt-8">
                            Explore Drinks
                        </ButtonLink>
                    </Reveal>
                </div>
            </section>

            {/* ===== EVENTS & COMMUNITY ===== */}
            {/* ===== EVENTS & COMMUNITY ===== */}
            <section
                id="events"
                className="relative overflow-hidden bg-cream-50 py-20 text-[var(--color-dusty-plumb)] sm:py-24 lg:py-28"
            >
                <DotTexture />

                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <div className="grid items-center gap-14 md:grid-cols-2 md:gap-16 lg:gap-24">

                        {/* LEFT: Image collage */}
                        <Reveal className="relative order-2 md:order-1">
                            {/* Main image */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={photos.events}
                                    alt="Friends gathered around a table at Mickey's"
                                    loading="lazy"
                                    className="h-[320px] w-full object-cover shadow-xl transition-transform duration-700 ease-out hover:scale-[1.03] sm:h-[420px] lg:h-[500px]"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-dusty-plumb)]/45 via-transparent to-transparent" />

                                {/* Floating label on main image */}
                                <div className="absolute bottom-5 left-5 border-l-2 border-[var(--color-mellow-yellow)] pl-3 sm:bottom-6 sm:left-6">
                                    <p className="font-montserrat text-[10px] uppercase tracking-[0.22em] text-[var(--color-mellow-yellow)] sm:text-xs">
                                        Gather here
                                    </p>
                                    <p className="mt-1 font-montserrat text-xl leading-tight text-[var(--color-theme-cream)] sm:text-2xl">
                                        Good company,
                                        <br />
                                        good times.
                                    </p>
                                </div>
                            </div>

                            {/* Overlapping secondary image */}
                            <div className="absolute -bottom-10 right-0 hidden w-[45%] overflow-hidden border-8 border-cream-50 shadow-2xl sm:block">
                                <img
                                    src={photos.community}
                                    alt="A shared moment at a Mickey's gathering"
                                    loading="lazy"
                                    className="h-[180px] w-full object-cover lg:h-[220px]"
                                />
                            </div>

                            {/* Rotating badge (reuses the Story section motif) */}
                            <div className="absolute -left-4 -top-4 flex h-24 w-24 animate-[float_6s_ease-in-out_infinite] items-center justify-center rounded-full border-2 border-[var(--color-copper-cup)] bg-[var(--color-mellow-yellow)] text-center font-montserrat text-[11px]  leading-tight text-[var(--color-dusty-plumb)] shadow-lg sm:-left-6 sm:-top-6 sm:h-28 sm:w-28 sm:text-sm">
                                Better
                                <br />
                                together
                            </div>

                            {/* Corner accent */}
                            <div className="pointer-events-none absolute -right-4 -top-4 hidden h-20 w-20 border-r border-t border-[var(--color-copper-cup)]/40 sm:block" />
                        </Reveal>

                        {/* RIGHT: Headline, copy, placeholder cards, CTAs */}
                        <Reveal delay={120} className="order-1 md:order-2">
                            <p className="mb-5 flex items-center gap-3 font-montserrat text-xs uppercase tracking-[0.2em] text-[var(--color-copper-cup)] sm:text-sm">
                                <CalendarDays size={14} strokeWidth={1.7} />
                                Events &amp; Community
                            </p>

                            <h2 className="font-heading text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                                Good Times Are Better
                                <br />
                                <p className="text-[var(--color-copper-cup)]">
                                    Together at Mickey's
                                </p>
                            </h2>

                            <div className="mt-6 h-px w-16 bg-[var(--color-mellow-yellow)]" />

                            <p className="mt-6 max-w-xl font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base sm:leading-8">
                                The best plans bring people together. Discover upcoming events, special
                                evenings and more reasons to meet at Mickey's.
                            </p>

                            {/* Placeholder event cards — swap in real data when live */}
                            <div className="mt-8 grid gap-3 sm:grid-cols-3">
                                {[
                                    { label: 'Special evenings', icon: Sparkles },
                                    { label: 'Seasonal features', icon: CalendarDays },
                                    { label: 'Community moments', icon: Heart },
                                ].map(({ label, icon: Icon }) => (
                                    <div
                                        key={label}
                                        className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[var(--color-copper-cup)]/20 bg-[var(--color-theme-cream)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-copper-cup)]/40 hover:shadow-md"
                                    >
                                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-mellow-yellow)]/25 text-[var(--color-copper-cup)]">
                                            <Icon size={14} strokeWidth={1.7} />
                                        </span>
                                        <div className="mt-6">
                                            <p className="font-montserrat text-[10px] uppercase tracking-[0.16em] text-[var(--color-copper-cup)]/80">
                                                Coming soon
                                            </p>
                                            <p className="mt-1 font-montserrat text-sm font-medium leading-snug text-[var(--color-dusty-plumb)]">
                                                {label}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <p className="mt-3 font-montserrat text-xs leading-5 text-[var(--color-dusty-plumb)]/55">
                                Dates and details will be shared here once confirmed.
                            </p>

                            {/* CTAs */}
                            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                                <ButtonLink href="/events">See Upcoming Events</ButtonLink>

                                <a
                                    href="/catering"
                                    className="group/link inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-copper-cup)] transition-colors hover:text-[var(--color-dusty-plumb)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-mellow-yellow)] focus-visible:ring-offset-4"
                                >
                                    Ask about hosting
                                    <ArrowRight
                                        size={14}
                                        className="transition-transform duration-300 group-hover/link:translate-x-1"
                                    />
                                </a>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ===== CATERING / PRIVATE EVENTS ===== */}
            <section id="catering" className="relative overflow-hidden bg-[var(--color-theme-cream)] py-20 text-[var(--color-dusty-plumb)] md:py-28">
                <DotTexture />
                <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 md:grid-cols-[1fr_.9fr] md:gap-16 lg:gap-20 lg:px-14 xl:px-20">

                    <Reveal>
                        <p className="flex items-center gap-3 font-montserrat text-xs uppercase tracking-[0.2em] text-[var(--color-copper-cup)] sm:text-sm">
                            <span className="h-px w-8 bg-[var(--color-copper-cup)]" />
                            Private Events &amp; Catering
                        </p>

                        <h2 className="mt-5 font-heading text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.5rem]">
                            Make It a
                            <br />
                            <p className="text-[var(--color-copper-cup)]">Mickey's Occasion</p>
                        </h2>

                        <div className="mt-6 h-px w-16 bg-[var(--color-mellow-yellow)]" />

                        <p className="mt-6 max-w-lg font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base sm:leading-8">
                            Planning a corporate gathering, wedding or celebration? Explore custom
                            off-site catering, from desserts and bakery favourites to tailored
                            buffets prepared in collaboration with Drayton Chop House.
                        </p>

                        <ul className="mt-7 space-y-3.5 border-t border-[var(--color-copper-cup)]/20 pt-6">
                            {[
                                'Corporate gatherings & team events',
                                'Weddings and milestone celebrations',
                                'Desserts, bakery favourites & custom buffets',
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <span className="mt-1 shrink-0 text-[var(--color-copper-cup)]">✳</span>
                                    <span className="font-montserrat text-sm leading-6 text-[var(--color-dusty-plumb)]/85 sm:text-base">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8">
                            <ButtonLink href="mailto:REPLACE_WITH_APPROVED_CATERING_EMAIL">
                                Explore Catering
                            </ButtonLink>
                        </div>

                        <p className="mt-3 max-w-md font-montserrat text-xs leading-5 text-[var(--color-dusty-plumb)]/60">
                            Catering availability, service area and menu options to be confirmed
                            with the team.
                        </p>
                    </Reveal>

                    <Reveal delay={150} className="relative">
                        <div className="relative overflow-hidden">
                            <img
                                src={photos.catering}
                                alt="A table prepared for a shared meal and catered gathering"
                                loading="lazy"
                                className="h-[340px] w-full object-cover shadow-xl transition-transform duration-700 ease-out hover:scale-[1.03] sm:h-[470px]"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-dusty-plumb)]/30 to-transparent" />
                        </div>

                        <div className="absolute -bottom-5 -left-5 hidden max-w-[235px] bg-[var(--color-mellow-yellow)] p-5 shadow-lg sm:block">
                            <p className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[var(--color-dusty-plumb)]/70">
                                Make it memorable
                            </p>
                            <p className="mt-2 font-montserrat text-xl leading-tight text-[var(--color-dusty-plumb)] sm:text-2xl">
                                Thoughtful food.
                                <br />
                                Time well spent.
                            </p>
                        </div>

                        <div className="pointer-events-none absolute -right-4 -top-4 hidden h-20 w-20 border-r border-t border-[var(--color-copper-cup)]/40 sm:block" />

                        <div className="absolute bottom-5 right-5 hidden bg-[var(--color-theme-cream)]/95 px-3 py-2 backdrop-blur-sm sm:block">
                            <p className="font-montserrat text-[10px] uppercase tracking-[0.18em] text-[var(--color-copper-cup)]">
                                Catering &amp; events
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ===== LOYALTY / MY MICKEY'S ===== */}
            <section className="relative overflow-hidden bg-[var(--color-mellow-yellow)] py-14 text-[var(--color-dusty-plumb)] sm:py-16">
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[var(--color-dusty-plumb)]/15" />
                <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full border border-[var(--color-dusty-plumb)]/10" />

                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <Reveal className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
                        <div className="flex items-start gap-5 sm:gap-7">
                            <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--color-dusty-plumb)]/35 sm:flex">
                                <Gift size={27} strokeWidth={1.3} />
                            </div>
                            <div>
                                <p className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[var(--color-dusty-plumb)]/70">
                                    Loyalty
                                </p>
                                <h2 className="mt-3 font-heading text-4xl font-medium leading-none tracking-tight sm:text-5xl">
                                    A Little More Mickey's
                                </h2>
                                <p className="mt-4 max-w-xl font-montserrat text-sm leading-6 text-[var(--color-dusty-plumb)]/80">
                                    There's more to love when you're part of My Mickey's. Stay
                                    connected, discover what's happening and enjoy a more personalized
                                    Mickey's experience.
                                </p>
                            </div>
                        </div>
                        {/* Implementation note: link must resolve to the live My Mickey's page. */}
                        <a
                            href="#my-mickeys"
                            className="group inline-flex min-h-12 items-center gap-3 self-center border border-[var(--color-dusty-plumb)] px-5 text-[10px] font-bold uppercase tracking-[.14em] text-[var(--color-dusty-plumb)] transition-all duration-300 hover:gap-4 hover:bg-[var(--color-dusty-plumb)] hover:text-[var(--color-theme-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-dusty-plumb)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-mellow-yellow)]"
                        >
                            Explore My Mickey's
                            <MoveRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                    </Reveal>
                </div>
            </section>

            {/* ===== OPTIONAL CORPORATE CALLOUT ===== */}
            <section className="relative overflow-hidden bg-[var(--color-dusty-plumb)] py-12 text-[var(--color-theme-cream)] sm:py-14">
                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <Reveal className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-4">
                            <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-mellow-yellow)]/20 text-[var(--color-mellow-yellow)]">
                                <Coffee size={16} strokeWidth={1.7} />
                            </span>
                            <div>
                                <h2 className="font-heading text-xl font-medium leading-tight sm:text-2xl">
                                    Good Ideas Start with Great Coffee
                                </h2>
                                <p className="mt-2 max-w-xl font-montserrat text-sm leading-6 text-[var(--color-theme-cream)]/75">
                                    Meet a colleague, catch up with a client or find a fresh
                                    perspective away from your desk. Mickey's brings together a
                                    comfortable atmosphere, great food and drinks for the moments in
                                    between meetings.
                                </p>
                            </div>
                        </div>
                        <a
                            href="/menu"
                            className="group inline-flex shrink-0 items-center gap-3 border-b border-[var(--color-mellow-yellow)]/70 pb-2 font-montserrat text-[10px] font-bold uppercase tracking-[.14em] text-[var(--color-mellow-yellow)] transition-all duration-300 hover:gap-4 hover:border-[var(--color-theme-cream)] hover:text-[var(--color-theme-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-mellow-yellow)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-dusty-plumb)]"
                        >
                            View the Menu
                            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                    </Reveal>
                </div>
            </section>

            {/* ===== VISIT (kept functional; placeholders flagged) ===== */}
            <section id="visit" className="relative overflow-hidden bg-[var(--color-theme-cream)] py-20 text-[var(--color-dusty-plumb)] md:py-24">
                <DotTexture />
                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-20">
                        <Reveal>
                            <p className="flex items-center gap-3 font-montserrat text-xs uppercase tracking-[0.2em] text-[var(--color-copper-cup)] sm:text-sm">
                                <span className="h-px w-8 bg-[var(--color-copper-cup)]" />
                                We'll save you a seat
                            </p>
                            <h2 className="mt-5 font-heading text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
                                Come as you are.
                                <br />
                                <p className=" text-[var(--color-copper-cup)]">Stay awhile.</p>
                            </h2>
                            <p className="mt-6 max-w-sm font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/80 sm:text-base sm:leading-8">
                                Whether it's your first visit or your usual spot, we look forward
                                to welcoming you.
                            </p>
                            <ButtonLink
                                href="https://maps.google.com/?q=Mickey%27s+Cafe+%26+Lounge+Kitchener+Ontario"
                                className="mt-7"
                            >
                                Get directions
                            </ButtonLink>
                            <p className="mt-3 text-[10px] leading-5 text-[var(--color-dusty-plumb)]/55">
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
                                        <div className="group h-full bg-[var(--color-theme-cream)] p-6 shadow-sm ring-1 ring-[var(--color-copper-cup)]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-[var(--color-copper-cup)]/25 sm:p-8">
                                            <Icon className="text-[var(--color-copper-cup)]" size={21} strokeWidth={1.5} />
                                            <h3 className="mt-5 font-montserrat text-2xl font-medium">{card.title}</h3>
                                            <p className="mt-3 font-montserrat text-sm leading-6 text-[var(--color-dusty-plumb)]/75">{card.body}</p>
                                            {card.link && (
                                                <a
                                                    href={card.link.href}
                                                    className="mt-4 inline-flex items-center gap-2 font-montserrat text-[10px] font-bold uppercase tracking-wider text-[var(--color-copper-cup)] transition-colors hover:text-[var(--color-dusty-plumb)]"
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
                                <div className="relative flex h-full min-h-[210px] flex-col justify-between overflow-hidden bg-[var(--color-dusty-plumb)] p-6 text-[var(--color-theme-cream)] sm:p-8">
                                    <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[var(--color-mellow-yellow)]/25" />
                                    <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full border border-[var(--color-mellow-yellow)]/15" />
                                    <div className="relative">
                                        <h3 className="font-montserrat text-2xl font-medium">Stay in the loop.</h3>
                                        <p className="mt-2 font-montserrat text-sm text-[var(--color-theme-cream)]/70">
                                            Follow along for little moments from Mickey's.
                                        </p>
                                        <a
                                            href="#visit"
                                            className="mt-4 inline-flex items-center gap-2 font-montserrat text-[10px] font-bold uppercase tracking-wider text-[var(--color-mellow-yellow)] transition-colors hover:text-[var(--color-theme-cream)]"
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

        </div>
    )
}

export default FinalPage