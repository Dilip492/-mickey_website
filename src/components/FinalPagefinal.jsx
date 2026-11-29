import React, { useEffect, useRef } from 'react'
import {
    ArrowRight, ArrowUpRight, Star, CalendarDays, Sparkles, Heart, Quote,
    Gift, MoveRight, MapPin, Clock3, Phone, Coffee,
} from 'lucide-react'

// import hero from '../assets/images/hero.jpg'
// import coffee from '../assets/images/coffee.jpg'
// import brunch from '../assets/images/brunch.jpg'
// import dessert from '../assets/images/dessert.jpg'
// import evening from '../assets/images/evening.jpg'
// import interior from '../assets/images/interior.jpg'
// import catering from '../assets/images/catering.jpg'
// import events from '../assets/images/events.jpg'
// import community from '../assets/images/community.jpg'

import photo from "../assets/img16.jpg"
import photo2 from "../assets/img15.jpg"
import photo3 from "../assets/img4.jpg"
import photo4 from "../assets/img8.jpg"
import photo5 from "../assets/img2.jpg"
import photo6 from "../assets/img20.jpg"
import photo7 from "../assets/img27.jpg"
import photo8 from "../assets/img22.jpg"


// ============================================================
// IMAGES  (unchanged)
// ============================================================
const photos = {
    coffee: photo,
    brunch: photo2,
    dessert: photo3,
    evening: photo4,
    interior: photo5,
    catering: photo6,
    events: photo7,
    community: photo8,
}
// const photos = {
//     hero: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
//     coffee: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85',
//     brunch: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85',
//     dessert: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85',
//     evening: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85',
//     interior: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
//     catering: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
//     events: 'https://images.unsplash.com/photo-1517456793572-1d8efd6dc135?auto=format&fit=crop&w=1200&q=85',
//     community: 'https://images.unsplash.com/photo-1484494789010-20fc1a011197?auto=format&fit=crop&w=1200&q=85'
// }

const menuCards = [
    { no: '01', title: 'A slower kind of morning', type: 'Breakfast & brunch', image: photos.brunch, description: 'A little comfort, something fresh, and a reason to stay awhile.' },
    { no: '02', title: 'Something sweet', type: 'Bakery & desserts', image: photos.dessert, description: 'A treat for the table, the afternoon, or just because.' },
    { no: '03', title: 'Stay for one more', type: 'Drinks & evenings', image: photos.evening, description: 'Cocktails, conversation, and the easy feeling of being here.' },
]

// ============================================================
// REVEAL — unchanged
// ============================================================
function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
    const ref = useRef(null);
    const [visible, setVisible] = React.useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        if (!('IntersectionObserver' in window)) { setVisible(true); return; }

        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
            { threshold: 0, rootMargin: '0px 0px 0px 0px' }
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            className={`${className} transition-all duration-700 ease-out ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </Tag>
    );
}

// ============================================================
// BUTTON LINK — pill (unchanged)
// ============================================================
function ButtonLink({ href = '#menu', children, light = false, arrow = true, className = '' }) {
    return (
        <a
            href={href}
            className={`group/btn inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-6 text-[11px] font-bold uppercase tracking-[.14em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-mellow-yellow)] focus-visible:ring-offset-2 ${light
                ? 'bg-[var(--color-theme-cream)] text-[var(--color-dusty-plumb)] hover:bg-white hover:shadow-lg'
                : 'bg-[var(--color-dusty-plumb)] text-[var(--color-theme-cream)] hover:bg-[var(--color-copper-cup)] hover:shadow-lg'
                } ${className}`}
        >
            {children}
            {arrow && (
                <ArrowUpRight
                    size={14}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
            )}
        </a>
    )
}

// ============================================================
// DOT TEXTURE — unchanged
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
// SECTION EYEBROW — unchanged
// ============================================================
function Eyebrow({ children, light = false, centered = false }) {
    return (
        <p className={`flex items-center gap-3 font-montserrat text-[10px] font-semibold uppercase tracking-[0.28em] ${centered ? 'justify-center' : ''} ${light ? 'text-[var(--color-mellow-yellow)]' : 'text-[var(--color-copper-cup)]'}`}>
            {!centered && <span className={`h-px w-8 ${light ? 'bg-[var(--color-mellow-yellow)]' : 'bg-[var(--color-copper-cup)]'}`} />}
            {children}
            {centered && <span className={`h-px w-8 ${light ? 'bg-[var(--color-mellow-yellow)]' : 'bg-[var(--color-copper-cup)]'}`} />}
        </p>
    )
}

// ============================================================
// PAGE
// ============================================================
const FinalPagefinal = () => {
    const marqueeWords = ['Coffee', 'Bakery', 'Cocktails', 'Good company', 'Brunch', 'Desserts', 'Long evenings', 'Kitchener']
    const items = [...marqueeWords, ...marqueeWords]

    return (
        <div className="overflow-x-hidden bg-theme-cream">

            {/* ===== HERO ===== */}
            {/* <section className="relative min-h-[92vh] overflow-hidden bg-[var(--color-theme-cream)] pt-16 sm:pt-20">
                <DotTexture />

                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <div className="grid items-center gap-10 md:grid-cols-[1.15fr_.85fr] md:gap-14">

                        <div className="pt-6 md:pt-10">
                            <Reveal>
                                <Eyebrow>Kitchener · Café &amp; Lounge</Eyebrow>
                            </Reveal>

                            <Reveal delay={100}>
                                <h1 className="mt-5 font-heading text-[15vw] leading-[0.86] tracking-[-0.04em] text-[var(--color-dusty-plumb)] sm:text-[10vw] md:text-[8.5vw] lg:text-[9rem]">
                                    A Better
                                    <br />
                                    <span className="text-[var(--color-copper-cup)]">Place for</span>
                                    <br />
                                    Coffee.
                                </h1>
                            </Reveal>

                            <Reveal delay={200}>
                                <p className="mt-7 max-w-md font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/80 sm:text-base">
                                    A calm, beautiful coffee lounge for good coffee, clear thinking,
                                    and time well spent.
                                </p>
                            </Reveal>

                            <Reveal delay={300}>
                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    <ButtonLink href="#visit">Reserve a table</ButtonLink>
                                    <a
                                        href="#menu"
                                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-dusty-plumb)]/30 px-5 font-montserrat text-[11px] font-bold uppercase tracking-[.14em] text-[var(--color-dusty-plumb)] transition-colors hover:border-[var(--color-dusty-plumb)] hover:bg-[var(--color-dusty-plumb)] hover:text-[var(--color-theme-cream)]"
                                    >
                                        Shop coffee beans
                                        <ArrowRight size={13} />
                                    </a>
                                </div>
                            </Reveal>
                        </div>

                        <div className="relative pb-10 md:pb-0">
                            <Reveal delay={150} className="relative">
                                <div className="relative overflow-hidden">
                                    <img
                                        src={photos.hero}
                                        alt="Mickey's café interior"
                                        className="h-[380px] w-full object-cover shadow-2xl sm:h-[460px] md:h-[560px]"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-dusty-plumb)]/40 to-transparent" />
                                </div>

                                <div className="absolute -bottom-8 -left-6 hidden w-[55%] overflow-hidden border-8 border-[var(--color-theme-cream)] shadow-xl sm:block">
                                    <img
                                        src={photos.coffee}
                                        alt="Coffee being poured"
                                        className="h-[160px] w-full object-cover md:h-[190px]"
                                    />
                                </div>

                                <div className="absolute -right-3 -top-3 flex h-28 w-28 animate-[float_6s_ease-in-out_infinite] flex-col items-center justify-center rounded-full border-2 border-[var(--color-dusty-plumb)] bg-[var(--color-mellow-yellow)] text-center font-montserrat text-[10px] uppercase leading-tight tracking-widest text-[var(--color-dusty-plumb)] shadow-xl sm:-right-5 sm:-top-5 sm:h-32 sm:w-32">
                                    <Sparkles size={16} className="mb-1.5" />
                                    Handcrafted
                                    <br />
                                    daily
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>

                <div className="relative mt-16 border-y border-[var(--color-dusty-plumb)]/15 bg-[var(--color-theme-cream)]/60 py-3">
                    <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 font-montserrat text-[10px] uppercase tracking-[0.25em] text-[var(--color-dusty-plumb)]/60 sm:px-8 lg:px-14 xl:px-20">
                        <span>01 — Why Mickey's</span>
                        <span className="hidden sm:inline">Scroll to explore</span>
                        <span>Est. Kitchener</span>
                    </div>
                </div>
            </section> */}

            {/* ===== MARQUEE ===== */}
            {/* <section aria-hidden="true" className="overflow-hidden bg-[var(--color-dusty-plumb)] py-4 text-[var(--color-theme-cream)]">
                <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
                    {items.map((word, i) => (
                        <span key={i} className="flex items-center gap-10 font-montserrat text-xs uppercase tracking-[.28em] text-[var(--color-theme-cream)]/70">
                            {word}
                            <span className="text-[var(--color-mellow-yellow)]">✳</span>
                        </span>
                    ))}
                </div>
            </section> */}

            {/* ===== INTRODUCTION ===== */}
            <section className="relative overflow-hidden bg-[var(--color-theme-cream)] py-20 text-[var(--color-dusty-plumb)] md:py-28">
                <DotTexture />
                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">

                    <Reveal className="max-w-3xl">
                        <Eyebrow>Introduction</Eyebrow>
                        <h2 className="mt-6 font-heading text-4xl leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                            A Place for Every
                            <br />
                            <span className="text-[var(--color-copper-cup)]">Part of Your Day.</span>
                        </h2>
                    </Reveal>

                    <div className="mt-12 grid gap-6 md:grid-cols-12 md:gap-8 lg:mt-16">
                        <Reveal className="overflow-hidden md:col-span-4">
                            <img
                                src={photos.coffee}
                                alt="Coffee being prepared"
                                loading="lazy"
                                className="h-[280px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[380px] md:h-[500px]"
                            />
                        </Reveal>

                        <div className="flex flex-col justify-between gap-6 md:col-span-4">
                            <Reveal delay={80}>
                                <p className="font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base">
                                    Mickey's is made for more than one occasion. Meet a friend over
                                    coffee, take a break with something delicious, catch up with
                                    colleagues or make plans for the evening. Thoughtfully designed
                                    and welcoming, it's a place that moves with you.
                                </p>
                            </Reveal>

                            <Reveal delay={160}>
                                <a
                                    href="#visit"
                                    className="group/link inline-flex items-center gap-3 border-b border-[var(--color-copper-cup)]/60 pb-2 font-montserrat text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-copper-cup)] transition-all hover:gap-5 hover:border-[var(--color-dusty-plumb)] hover:text-[var(--color-dusty-plumb)]"
                                >
                                    Discover Mickey's
                                    <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                                </a>
                            </Reveal>
                        </div>

                        <div className="grid gap-6 md:col-span-4">
                            <Reveal delay={100} className="overflow-hidden">
                                <img
                                    src={photos.interior}
                                    alt="Café seating area"
                                    loading="lazy"
                                    className="h-[200px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[240px]"
                                />
                            </Reveal>
                            <Reveal delay={180} className="overflow-hidden">
                                <img
                                    src={photos.brunch}
                                    alt="Brunch plate"
                                    loading="lazy"
                                    className="h-[200px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[240px]"
                                />
                            </Reveal>
                        </div>
                    </div>

                    <Reveal delay={150} className="mt-12 grid gap-4 border-t border-[var(--color-dusty-plumb)]/15 pt-8 sm:grid-cols-3">
                        {[
                            { icon: Coffee, label: 'Specialty Coffee', body: 'Small-batch, dialled-in, and poured with care.' },
                            { icon: Sparkles, label: 'Creative Environment', body: 'A space that works as hard as you do.' },
                            { icon: Heart, label: 'Craftsmanship', body: 'Every detail chosen for a reason.' },
                        ].map(({ icon: Icon, label, body }) => (
                            <div key={label} className="flex gap-4">
                                <Icon size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-[var(--color-copper-cup)]" />
                                <div>
                                    <p className="font-montserrat text-xs font-bold uppercase tracking-[0.18em]">{label}</p>
                                    <p className="mt-1 font-montserrat text-xs leading-6 text-[var(--color-dusty-plumb)]/70">{body}</p>
                                </div>
                            </div>
                        ))}
                    </Reveal>
                </div>
            </section>

            {/* ===== FOOD & BEVERAGE — mobile slider, sm+ grid ===== */}
            <section id="menu" className="relative overflow-hidden bg-[var(--color-dusty-plumb)] py-20 text-[var(--color-theme-cream)] sm:py-24 lg:py-32">
                <div className="mx-auto max-w-[1440px] sm:px-8 lg:px-14 xl:px-20">
                    <Reveal className="mx-auto max-w-3xl px-5 text-center sm:px-0">
                        <Eyebrow light centered>Food &amp; Beverage</Eyebrow>
                        <h2 className="mt-6 font-heading text-4xl font-medium leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                            Come for the Coffee.
                            <br />
                            <span className="text-[var(--color-mellow-yellow)]">Stay for Everything Else.</span>
                        </h2>
                        <p className="mx-auto mt-6 max-w-xl font-montserrat text-sm leading-7 text-[var(--color-theme-cream)]/80 sm:text-base">
                            Great coffee is just the beginning. Explore fresh pastries, satisfying lunches, indulgent desserts and an inviting selection of wines and cocktails. Whatever you're in the mood for, there's something worth discovering.
                        </p>
                    </Reveal>

                    <div className="mt-12 sm:hidden">
                        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2">
                            {menuCards.map((item, index) => (
                                <div key={item.no} className="w-[80vw] shrink-0 snap-center">
                                    <MenuCard item={item} index={index} />
                                </div>
                            ))}
                            <div className="w-5 shrink-0" aria-hidden="true" />
                        </div>
                        <div className="mt-5 flex items-center justify-center gap-2 font-montserrat text-[10px] uppercase tracking-[0.22em] text-[var(--color-theme-cream)]/50">
                            <span>Swipe</span>
                            <ArrowRight size={12} />
                        </div>
                    </div>

                    <div className="mt-14 hidden gap-4 sm:grid sm:grid-cols-3 lg:mt-20">
                        {menuCards.map((item, index) => (
                            <Reveal key={item.no} delay={index * 100}>
                                <MenuCard item={item} index={index} />
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={200} className="mx-5 mt-14 flex flex-col items-center gap-4 border-t border-[var(--color-theme-cream)]/15 pt-8 text-center sm:mx-0 sm:flex-row sm:justify-between sm:text-left">
                        <p className="font-montserrat text-xs leading-6 text-[var(--color-theme-cream)]/65">
                            Menu items and availability may vary. Check our current menu for the latest selection.
                        </p>
                        <ButtonLink href="/menu" light>Explore Our Menu</ButtonLink>
                    </Reveal>
                </div>
            </section>


            {/* ===== EVENING EXPERIENCE ===== */}

            <section
                id="evening"
                className="relative overflow-hidden bg-[var(--color-theme-cream)]"
            >
                {/* <DotTexture /> */}

                <div className="mx-auto">
                    <div className="grid grid-cols-1 items-stretch md:grid-cols-2">

                        {/* RIGHT: Image - first on mobile */}
                        <Reveal
                            delay={120}
                            className="relative order-1 h-[300px] w-full overflow-hidden sm:h-[400px] md:order-2 md:h-full md:min-h-[600px]"
                        >
                            <img
                                src={photos.evening}
                                alt="Warmly lit lounge"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                            />

                            {/* Image overlay */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-dusty-plumb)]/40 via-transparent to-transparent" />

                            {/* Floating accent badge */}
                            <div className="absolute bottom-5 left-5 hidden max-w-[200px] bg-[var(--color-mellow-yellow)] p-4 shadow-lg sm:block">
                                <p className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[var(--color-dusty-plumb)]/70">
                                    As the day winds down
                                </p>

                                <p className="mt-2 font-montserrat text-lg leading-tight text-[var(--color-dusty-plumb)]">
                                    A different
                                    <br />
                                    energy.
                                </p>
                            </div>
                        </Reveal>

                        {/* LEFT: Copy */}
                        <Reveal
                            className="relative order-2 flex flex-col justify-center px-5 py-16 text-[var(--color-dusty-plumb)] sm:px-8 sm:py-20 md:order-1 md:px-10 md:py-24 lg:px-14 xl:px-20"
                        >
                            <Eyebrow>Evening Experience</Eyebrow>

                            <h2 className="mt-5 font-heading text-4xl leading-[0.95] tracking-tight sm:text-5xl md:text-5xl lg:text-6xl">
                                From First Coffee
                                <br />
                                <span className="text-[var(--color-copper-cup)]">
                                    to Last Call.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-md font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base">
                                As the evening unfolds, Mickey's takes on a different
                                energy. Discover handcrafted cocktails, a favourite glass
                                of wine and delicious bites worth sharing. Whether it's an
                                after-work drink, a date night or a spontaneous get-together,
                                there's always a reason to meet at Mickey's.
                            </p>

                            <div className="mt-8">
                                <ButtonLink href="/menu#drinks">
                                    Explore Drinks
                                </ButtonLink>
                            </div>
                        </Reveal>

                    </div>
                </div>
            </section>


            {/* ===== EVENTS & COMMUNITY ===== */}
            <section id="events" className="relative overflow-hidden bg-cream-50 py-20 text-[var(--color-dusty-plumb)] sm:py-24 lg:py-28">
                <DotTexture />
                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <Reveal className="mx-auto max-w-3xl text-center">
                        <Eyebrow centered>Events &amp; Community</Eyebrow>
                        <h2 className="mt-6 font-heading text-4xl font-medium leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                            Good Times Are Better
                            <br />
                            <span className="text-[var(--color-copper-cup)]">Together at Mickey's.</span>
                        </h2>
                        <p className="mx-auto mt-6 max-w-xl font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base">
                            The best plans bring people together. Discover upcoming events, special evenings and more reasons to meet at Mickey's.
                        </p>
                    </Reveal>

                    <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
                        <Reveal className="overflow-hidden sm:col-span-2 lg:col-span-2 lg:row-span-2">
                            <div className="relative h-[320px] w-full sm:h-[420px] lg:h-full lg:min-h-[460px]">
                                <img
                                    src={photos.events}
                                    alt="Friends at Mickey's"
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                                />
                            </div>
                        </Reveal>
                        <Reveal delay={100} className="overflow-hidden">
                            <img src={photos.community} alt="Community moment" loading="lazy" className="h-[220px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
                        </Reveal>
                        <Reveal delay={180}>
                            <div className="grid h-full gap-3">
                                {[
                                    { label: 'Special evenings', icon: Sparkles },
                                    { label: 'Seasonal features', icon: CalendarDays },
                                    { label: 'Community moments', icon: Heart },
                                ].map(({ label, icon: Icon }) => (
                                    <div key={label} className="group flex items-center gap-3 border border-[var(--color-copper-cup)]/20 bg-[var(--color-theme-cream)] px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-[var(--color-copper-cup)]/50 hover:shadow-sm">
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-mellow-yellow)]/25 text-[var(--color-copper-cup)]">
                                            <Icon size={14} strokeWidth={1.7} />
                                        </span>
                                        <div>
                                            <p className="font-montserrat text-[9px] uppercase tracking-[0.16em] text-[var(--color-copper-cup)]/80">Coming soon</p>
                                            <p className="font-montserrat text-sm font-medium leading-snug">{label}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={120} className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                        <ButtonLink href="/events">See Upcoming Events</ButtonLink>
                        <a href="/catering" className="group/link inline-flex items-center gap-2 font-montserrat text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-copper-cup)] transition-colors hover:text-[var(--color-dusty-plumb)]">
                            Ask about hosting
                            <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                        </a>
                    </Reveal>
                </div>
            </section>

            {/* ===== PRIVATE EVENTS & CATERING ===== */}
            <section id="catering" className="relative overflow-hidden bg-[var(--color-theme-cream)] py-20 text-[var(--color-dusty-plumb)] md:py-28">
                <DotTexture />
                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <Reveal className="mx-auto max-w-3xl text-center">
                        <Eyebrow centered>Private Events &amp; Catering</Eyebrow>
                        <h2 className="mt-6 font-heading text-4xl font-medium leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                            Make It a
                            <br />
                            <span className="text-[var(--color-copper-cup)]">Mickey's Occasion.</span>
                        </h2>
                        <p className="mx-auto mt-6 max-w-xl font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/85 sm:text-base">
                            Planning a corporate gathering, wedding or celebration? Explore custom off-site catering, from desserts and bakery favourites to tailored buffets prepared in collaboration with Drayton Chop House.
                        </p>
                    </Reveal>

                    <div className="mt-16 space-y-16 lg:mt-20 lg:space-y-24">
                        {[
                            { no: '01', title: 'Corporate gatherings', body: 'Team events, off-sites, and client meetings — made comfortable and well-fed.', image: photos.catering },
                            { no: '02', title: 'Weddings & milestones', body: 'Celebrations large and small, styled around the moments you want to remember.', image: photos.events },
                            { no: '03', title: 'Desserts & custom buffets', body: 'Bakery favourites and tailored menus, prepared in collaboration with Drayton Chop House.', image: photos.dessert },
                        ].map((step, i) => (
                            <Reveal key={step.no} delay={i * 100}>
                                <div className={`grid items-center gap-8 md:grid-cols-3 md:gap-12 ${i % 2 === 1 ? 'md:[&>*:first-child]:order-3' : ''}`}>
                                    <div className={`overflow-hidden ${i % 2 === 1 ? 'md:order-3' : ''}`}>
                                        <img src={step.image} alt={step.title} loading="lazy" className="h-[280px] w-full object-cover transition-transform duration-700 hover:scale-[1.03] sm:h-[320px]" />
                                    </div>
                                    <div className={`flex flex-col items-start gap-4 md:col-span-2 ${i % 2 === 1 ? 'md:order-1 md:items-end md:text-right' : ''}`}>
                                        <span className="font-heading text-6xl text-[var(--color-copper-cup)]/40 sm:text-7xl">{step.no}</span>
                                        <h3 className="font-heading text-3xl leading-tight tracking-tight sm:text-4xl">{step.title}</h3>
                                        <p className="max-w-md font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/75">{step.body}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={200} className="mt-16 flex flex-col items-center gap-4 text-center">
                        <ButtonLink href="mailto:REPLACE_WITH_APPROVED_CATERING_EMAIL">Explore Catering</ButtonLink>
                        <p className="max-w-md font-montserrat text-[10px] leading-5 text-[var(--color-dusty-plumb)]/55">
                            Catering availability, service area and menu options to be confirmed with the team.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* ===== LOYALTY ===== */}
            <section className="relative overflow-hidden bg-[var(--color-mellow-yellow)] py-16 text-[var(--color-dusty-plumb)] sm:py-20">
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[var(--color-dusty-plumb)]/15" />
                <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full border border-[var(--color-dusty-plumb)]/10" />
                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <Reveal className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
                        <div className="flex items-start gap-5 sm:gap-7">
                            <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--color-dusty-plumb)]/35 sm:flex">
                                <Gift size={27} strokeWidth={1.3} />
                            </div>
                            <div>
                                <p className="font-montserrat text-[10px] uppercase tracking-[0.22em] text-[var(--color-dusty-plumb)]/70">Loyalty</p>
                                <h2 className="mt-3 font-heading text-4xl font-medium leading-none tracking-tight sm:text-5xl md:text-6xl">
                                    A Little More Mickey's
                                </h2>
                                <p className="mt-4 max-w-xl font-montserrat text-sm leading-6 text-[var(--color-dusty-plumb)]/80">
                                    There's more to love when you're part of My Mickey's. Stay connected, discover what's happening and enjoy a more personalized Mickey's experience.
                                </p>
                            </div>
                        </div>
                        <a href="#my-mickeys" className="group inline-flex min-h-12 items-center gap-3 self-center rounded-full border border-[var(--color-dusty-plumb)] px-6 text-[10px] font-bold uppercase tracking-[.14em] text-[var(--color-dusty-plumb)] transition-all duration-300 hover:gap-4 hover:bg-[var(--color-dusty-plumb)] hover:text-[var(--color-theme-cream)]">
                            Explore My Mickey's
                            <MoveRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                    </Reveal>
                </div>
            </section>

            {/* ===== CORPORATE USE ===== */}
            <section className="relative overflow-hidden bg-[var(--color-dusty-plumb)] py-14 text-[var(--color-theme-cream)] sm:py-16">
                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <Reveal className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-4">
                            <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-mellow-yellow)]/20 text-[var(--color-mellow-yellow)]">
                                <Coffee size={18} strokeWidth={1.7} />
                            </span>
                            <div>
                                <h2 className="font-heading text-xl font-medium leading-tight sm:text-2xl md:text-3xl">
                                    Good Ideas Start with Great Coffee
                                </h2>
                                <p className="mt-2 max-w-xl font-montserrat text-sm leading-6 text-[var(--color-theme-cream)]/75">
                                    Meet a colleague, catch up with a client or find a fresh perspective away from your desk. Mickey's brings together a comfortable atmosphere, great food and drinks for the moments in between meetings.
                                </p>
                            </div>
                        </div>
                        <a href="/menu" className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-[var(--color-mellow-yellow)]/70 px-6 py-3 font-montserrat text-[10px] font-bold uppercase tracking-[.14em] text-[var(--color-mellow-yellow)] transition-all duration-300 hover:gap-4 hover:bg-[var(--color-mellow-yellow)] hover:text-[var(--color-dusty-plumb)]">
                            View the Menu
                            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                    </Reveal>
                </div>
            </section>

            {/* ===== VISIT ===== */}
            <section id="visit" className="relative overflow-hidden bg-[var(--color-theme-cream)] py-20 text-[var(--color-dusty-plumb)] md:py-24">
                <DotTexture />
                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <Reveal className="mx-auto max-w-3xl text-center">
                        <Eyebrow centered>We'll save you a seat</Eyebrow>
                        <h2 className="mt-6 font-heading text-5xl font-medium leading-[0.9] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                            Come as you are.
                            <br />
                            <span className="text-[var(--color-copper-cup)]">Stay awhile.</span>
                        </h2>
                        <p className="mx-auto mt-6 max-w-md font-montserrat text-sm leading-7 text-[var(--color-dusty-plumb)]/80 sm:text-base">
                            Whether it's your first visit or your usual spot, we look forward to welcoming you.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            <ButtonLink href="https://maps.google.com/?q=Mickey%27s+Cafe+%26+Lounge+Kitchener+Ontario">Get directions</ButtonLink>
                            {/* <a href="#visit" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-dusty-plumb)]/30 px-5 font-montserrat text-[11px] font-bold uppercase tracking-[.14em] transition-colors hover:border-[var(--color-dusty-plumb)]">
                                Reserve a table
                            </a> */}
                        </div>
                    </Reveal>


                    <div className="mt-14 grid gap-6 sm:grid-cols-3">

                        {[
                            {
                                icon: MapPin,
                                title: 'Find us',
                                type: 'map',
                            },
                            {
                                icon: Clock3,
                                title: 'Opening hours',
                                body: (
                                    <>
                                        Monday–Thursday: 8:00 AM–9:00 PM
                                        <br />
                                        Friday–Saturday: 8:00 AM–10:00 PM
                                        <br />
                                        Sunday: 8:00 AM–8:00 PM
                                    </>
                                ),
                            },
                            {
                                icon: Phone,
                                title: 'Get in touch',
                                body: (
                                    <>
                                        Questions, celebrations or catering enquiries.
                                        <br />
                                        <a
                                            href="tel:+1226336-4488"
                                            className="mt-2 inline-block text-[var(--color-dusty-plumb)] hover:text-[var(--color-copper-cup)] transition-colors"
                                        >
                                            +1 226 336-4488
                                        </a>
                                    </>
                                ),
                                link: {
                                    href: 'mailto:info@themickeyscafe.ca',
                                    label: 'Email the team',
                                },
                            },
                        ].map((card, i) => {
                            const Icon = card.icon;

                            return (
                                <Reveal key={card.title} delay={i * 90}>
                                    <div className="group h-full border-t-2 border-[var(--color-copper-cup)]/30 bg-transparent pt-5 transition-all hover:border-[var(--color-copper-cup)]">

                                        <Icon
                                            className="text-[var(--color-copper-cup)]"
                                            size={21}
                                            strokeWidth={1.5}
                                        />

                                        <h3 className="mt-4 font-montserrat text-xl font-medium sm:text-2xl">
                                            {card.title}
                                        </h3>

                                        {card.type === 'map' ? (
                                            <>
                                                <p className="mt-2 font-montserrat text-sm leading-6 text-[var(--color-dusty-plumb)]/75">
                                                    495 King St. E, Unit 30
                                                    <br />
                                                    Kitchener, Ontario N2G 0E6
                                                    <br />
                                                    Canada
                                                </p>

                                                <div className="mt-5 overflow-hidden border border-[var(--color-dusty-plumb)]/10">
                                                    <iframe
                                                        title="Mickey's Cafe and Lounge Location"
                                                        src="https://maps.google.com/maps?q=495%20King%20St.%20E%2C%20Unit%2030%2C%20Kitchener%2C%20Ontario%20N2G%200E6%2C%20Canada&output=embed"
                                                        width="100%"
                                                        height="200"
                                                        style={{ border: 0 }}
                                                        loading="lazy"
                                                        referrerPolicy="no-referrer-when-downgrade"
                                                        allowFullScreen
                                                    />
                                                </div>

                                                <a
                                                    href="https://www.google.com/maps/search/?api=1&query=495+King+St+E+Unit+30+Kitchener+Ontario+N2G+0E6+Canada"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="mt-3 inline-flex items-center gap-2 font-montserrat text-[10px] font-bold uppercase tracking-wider text-[var(--color-copper-cup)] transition-colors hover:text-[var(--color-dusty-plumb)]"
                                                >
                                                    Get directions
                                                    <ArrowRight size={14} />
                                                </a>
                                            </>
                                        ) : (
                                            <>
                                                <p className="mt-2 font-montserrat text-sm leading-6 text-[var(--color-dusty-plumb)]/75">
                                                    {card.body}
                                                </p>

                                                {card.link && (
                                                    <a
                                                        href={card.link.href}
                                                        className="mt-3 inline-flex items-center gap-2 font-montserrat text-[10px] font-bold uppercase tracking-wider text-[var(--color-copper-cup)] transition-colors hover:text-[var(--color-dusty-plumb)]"
                                                    >
                                                        {card.link.label}
                                                        <ArrowRight size={14} />
                                                    </a>
                                                )}
                                            </>
                                        )}

                                    </div>
                                </Reveal>
                            );
                        })}

                    </div>


                    {/* <Reveal delay={270} className="mt-10">
                        <div className="relative flex flex-col items-start justify-between gap-4 overflow-hidden bg-[var(--color-dusty-plumb)] px-6 py-8 text-[var(--color-theme-cream)] sm:flex-row sm:items-center sm:px-10">
                            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[var(--color-mellow-yellow)]/25" />
                            <div className="relative">
                                <h3 className="font-montserrat text-2xl font-medium">Stay in the loop.</h3>
                                <p className="mt-1 font-montserrat text-sm text-[var(--color-theme-cream)]/70">Follow along for little moments from Mickey's.</p>
                            </div>
                            <a href="#visit" className="group relative inline-flex items-center gap-2 font-montserrat text-[10px] font-bold uppercase tracking-wider text-[var(--color-mellow-yellow)] transition-colors hover:text-[var(--color-theme-cream)]">
                                Instagram link to be added
                                <ArrowUpRight size={14} />
                            </a>
                        </div>
                    </Reveal> */}
                </div>
            </section>

            {/* ===== FOOTER ===== */}
            {/* <section className="relative overflow-hidden bg-[var(--color-dusty-plumb)] pb-0 pt-16 text-[var(--color-theme-cream)]">
                <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
                    <div className="grid gap-8 border-b border-[var(--color-theme-cream)]/15 pb-12 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <p className="font-montserrat text-[10px] uppercase tracking-[0.22em] text-[var(--color-mellow-yellow)]">Menu</p>
                            <ul className="mt-3 space-y-2 font-montserrat text-sm text-[var(--color-theme-cream)]/70">
                                <li><a href="/menu" className="hover:text-[var(--color-theme-cream)]">Coffee</a></li>
                                <li><a href="/menu" className="hover:text-[var(--color-theme-cream)]">Bakery</a></li>
                                <li><a href="/menu" className="hover:text-[var(--color-theme-cream)]">Drinks</a></li>
                                <li><a href="/events" className="hover:text-[var(--color-theme-cream)]">Events</a></li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-montserrat text-[10px] uppercase tracking-[0.22em] text-[var(--color-mellow-yellow)]">Visit</p>
                            <ul className="mt-3 space-y-2 font-montserrat text-sm text-[var(--color-theme-cream)]/70">
                                <li><a href="#visit" className="hover:text-[var(--color-theme-cream)]">Location</a></li>
                                <li><a href="#visit" className="hover:text-[var(--color-theme-cream)]">Hours</a></li>
                                <li><a href="/catering" className="hover:text-[var(--color-theme-cream)]">Catering</a></li>
                                <li><a href="#my-mickeys" className="hover:text-[var(--color-theme-cream)]">My Mickey's</a></li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-montserrat text-[10px] uppercase tracking-[0.22em] text-[var(--color-mellow-yellow)]">Stay in Loop</p>
                            <div className="mt-3 flex items-center gap-2 border-b border-[var(--color-theme-cream)]/25 pb-2">
                                <input type="email" placeholder="Your email address" className="w-full bg-transparent font-montserrat text-sm text-[var(--color-theme-cream)] placeholder:text-[var(--color-theme-cream)]/40 focus:outline-none" />
                                <button className="rounded-full border border-[var(--color-mellow-yellow)] px-3 py-1 font-montserrat text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--color-mellow-yellow)] hover:bg-[var(--color-mellow-yellow)] hover:text-[var(--color-dusty-plumb)]">Subscribe</button>
                            </div>
                        </div>
                        <div>
                            <p className="font-montserrat text-[10px] uppercase tracking-[0.22em] text-[var(--color-mellow-yellow)]">Get in Touch</p>
                            <ul className="mt-3 space-y-2 font-montserrat text-sm text-[var(--color-theme-cream)]/70">
                                <li>Kitchener, Ontario</li>
                                <li>REPLACE_WITH_APPROVED_EMAIL</li>
                                <li>Hours to be confirmed</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="relative select-none overflow-hidden">
                    <p className="translate-y-[12%] whitespace-nowrap text-center font-heading text-[26vw] leading-none tracking-[-0.04em] text-[var(--color-theme-cream)]/10">
                        MICKEY'S
                    </p>
                </div>
            </section> */}

        </div>
    )
}

// ============================================================
// MENU CARD — unchanged
// ============================================================
function MenuCard({ item, index }) {
    return (
        <a
            href="#menu-details"
            className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-mellow-yellow)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-dusty-plumb)]"
        >
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-copper-cup)]/20">
                <img
                    src={item.image}
                    alt={item.type}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-dusty-plumb)]/80 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 font-montserrat text-xs tracking-[0.2em] text-[var(--color-theme-cream)]/80">
                    {item.no} / 03
                </span>
                <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-mellow-yellow)] text-[var(--color-dusty-plumb)] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={16} strokeWidth={1.7} />
                </span>
            </div>
            <div className="mt-4 border-t border-[var(--color-theme-cream)]/15 pt-4">
                <p className="font-montserrat text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-mellow-yellow)]">
                    {item.type}
                </p>
                <h3 className="mt-1.5 font-montserrat text-xl font-medium leading-tight tracking-tight sm:text-2xl">
                    {item.title}
                </h3>
                <p className="mt-2 font-montserrat text-xs leading-6 text-[var(--color-theme-cream)]/70">
                    {item.description}
                </p>
            </div>
        </a>
    )
}

export default FinalPagefinal;