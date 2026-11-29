import { motion } from "framer-motion";
import {
    ArrowRight,
    Coffee,
    Heart,
    Users,
    Sparkles,
    MapPin,
    Quote,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/footer";
import { useGallery } from "../hooks/useWebsite";
import ourstoryImg from "../assets/img6.jpg"
import ourstoryImg1 from "../assets/img25.jpg"

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

/* ─────────────────────────────────────────────
   DATA — aligned with approved brand copy
───────────────────────────────────────────── */
const pillars = [
    {
        icon: Coffee,
        title: "Coffee & Café Dining",
        desc: "A beautifully made coffee, a relaxed lunch, or a dessert worth lingering over — all under one roof.",
    },
    {
        icon: Sparkles,
        title: "Cocktail-Hour Hospitality",
        desc: "As the day winds down, Mickey's takes on a different energy — with drinks, bites and good company.",
    },
    {
        icon: Users,
        title: "Designed for Gathering",
        desc: "Thoughtfully designed and welcoming, with room for quick catch-ups and celebrations alike.",
    },
    {
        icon: Heart,
        title: "Made for Kitchener",
        desc: "A social destination created for this city — with space for different people and different occasions.",
    },
];

/* ─────────────────────────────────────────────
   MAIN
───────────────────────────────────────────── */
export default function OurStory() {

    const { data } = useGallery();

    const galleryItems = Array.isArray(data?.data)
        ? data.data.slice(0, 4)
        : [];
    console.log("dalfsdl", galleryItems);

    return (
        <>
            <Header />

            <main className="bg-theme-cream text-roast">
                {/* ═══════════════════════════════════════
                    HERO
                ═══════════════════════════════════════ */}
                <section className="relative overflow-hidden bg-dusty-plumb px-6 pt-24 pb-28 md:px-12 md:pt-32 md:pb-36">
                    {/* Curved SVG motif */}
                    <svg
                        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.10]"
                        viewBox="0 0 1440 600"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M-40 180 C220 180 340 380 430 450 C520 530 680 560 880 490 C1060 420 1200 480 1460 380"
                            fill="none"
                            stroke="#c8562d"
                            strokeWidth="3"
                        />
                        <path
                            d="M-20 240 C240 240 370 470 470 550 C560 620 740 650 920 520 C1100 430 1250 490 1480 400"
                            fill="none"
                            stroke="#b34722"
                            strokeWidth="2"
                        />
                    </svg>

                    {/* Dotted texture */}
                    <div
                        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.15]"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle, #F8F1E9 1px, transparent 1px)",
                            backgroundSize: "22px 22px",
                        }}
                    />

                    <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
                        {/* Left: headline */}
                        <div className="lg:col-span-7">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-10 bg-mellow-yellow" />
                                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-mellow-yellow">
                                        Our Story
                                    </p>
                                </div>

                                <h1 className="font-serif text-4xl leading-[1.02] text-cream-50 sm:text-5xl md:text-6xl lg:text-7xl">
                                    More Than a Café.
                                    <br />
                                    <span className=" text-mellow-yellow">
                                        More Than a Lounge.
                                    </span>
                                </h1>

                                <p className="mt-8 max-w-xl font-sans text-base leading-7 text-cream-200/80 md:text-lg">
                                    Mickey's began with a simple idea: people deserve more
                                    from the places where they spend time together.
                                </p>

                                <div className="mt-10 flex flex-wrap items-center gap-4">
                                    <a
                                        href="#story"
                                        className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 font-sans text-sm font-semibold text-white transition hover:bg-terracotta-light"
                                    >
                                        Read Our Story
                                        <ArrowRight
                                            size={16}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </a>
                                    <Link
                                        to="/menu"
                                        className="inline-flex items-center gap-2 rounded-full border border-cream-200/30 px-7 py-3.5 font-sans text-sm font-semibold text-cream-50 transition hover:bg-cream-50 hover:text-roast"
                                    >
                                        Discover the Menu
                                    </Link>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right: image collage */}
                        <div className="lg:col-span-5">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.15,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="relative"
                            >
                                <div className="relative overflow-hidden rounded-[2rem] border border-cream-200/10 shadow-2xl">
                                    <img
                                        src={ourstoryImg}
                                        alt="Mickey's Café & Lounge interior"
                                        loading="eager"
                                        className="h-[420px] w-full object-cover md:h-[520px]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-roast/60 via-transparent to-transparent" />
                                </div>

                                {/* Floating badge */}
                                <div className="absolute -bottom-5 -left-5 hidden rotate-[-6deg] rounded-2xl bg-terracotta px-5 py-3 shadow-xl md:block">
                                    <span className="font-curved text-lg text-cream-50">
                                        Coffee · Dining · Cocktails
                                    </span>
                                </div>

                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════════════════
                    OPENING NARRATIVE
                ═══════════════════════════════════════ */}
                <section
                    id="story"
                    className="scroll-mt-24 bg-theme-cream"
                >
                    <div className="grid min-h-[650px] lg:grid-cols-2">

                        {/* LEFT - FULL HEIGHT & WIDTH IMAGE */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className="relative min-h-[400px] w-full lg:min-h-[650px]"
                        >
                            <img
                                src={ourstoryImg1}
                                alt="Mickey's Café & Lounge seating"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                        </motion.div>

                        {/* RIGHT - STORY CONTENT */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{
                                duration: 0.7,
                                delay: 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14 xl:px-20 lg:py-16"
                        >
                            <span className="font-curved text-2xl text-terracotta">
                                Where it started
                            </span>

                            <h2 className="mt-3 font-serif text-4xl leading-[1.05] md:text-5xl">
                                One roof.
                                <br />
                                <span className="text-terracotta">
                                    More ways to enjoy the day.
                                </span>
                            </h2>

                            <div className="mt-6 space-y-4 font-sans leading-7 text-roast/70">
                                <p>
                                    We imagined a space that brings the best of coffee
                                    culture, casual café dining and cocktail-hour
                                    hospitality under one roof.
                                </p>

                                <p>
                                    Somewhere you could stop in for a beautifully made
                                    coffee, meet someone for lunch, discover a favourite
                                    dessert or make an evening of it over drinks.
                                </p>

                                <p>
                                    What makes a place memorable, though, goes beyond the
                                    menu. It's the atmosphere, the conversations and the
                                    moments that unfold naturally — from quick catch-ups to
                                    celebrations worth remembering.
                                </p>

                                <p>
                                    Created for Kitchener, Mickey's is a welcoming,
                                    thoughtfully designed social destination with room for
                                    different people, different occasions and different ways
                                    to enjoy the day.
                                </p>
                            </div>

                            <div className="mt-8 border-l-2 border-terracotta pl-5">
                                <Quote
                                    className="mb-2 h-5 w-5 text-terracotta/60"
                                    strokeWidth={1.5}
                                />
                                <p className="font-serif text-lg italic text-roast/80">
                                    "Whatever the occasion, we'll see you at Mickey's."
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════════════════
                    PILLARS (was "Values")
                ═══════════════════════════════════════ */}
                <section className="bg-cream-50 px-6 py-20 md:px-12 md:py-28">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-14 text-center">
                            <span className="font-curved text-2xl text-terracotta">
                                What we're made for
                            </span>
                            <h2 className="mt-3 font-serif text-4xl leading-[1.05] md:text-5xl">
                                More than one
                                <br />
                                <span className="text-terracotta">way to enjoy.</span>
                            </h2>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {pillars.map((v, i) => (
                                <motion.div
                                    key={v.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-60px" }}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    className="group rounded-2xl border border-roast/10 bg-cream-100 p-7 text-center transition hover:-translate-y-1 hover:border-terracotta/30 hover:shadow-lg"
                                >
                                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/10 transition group-hover:bg-terracotta">
                                        <v.icon
                                            className="h-6 w-6 text-terracotta transition group-hover:text-cream-50"
                                            strokeWidth={1.5}
                                        />
                                    </div>
                                    <h3 className="mb-2 font-serif text-xl text-roast">
                                        {v.title}
                                    </h3>
                                    <p className="font-sans text-sm leading-6 text-roast/60">
                                        {v.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════════════════
                    GALLERY STRIP
                ═══════════════════════════════════════ */}
                <section className="bg-theme-cream px-6 py-20 md:px-12 md:py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <span className="font-curved text-2xl text-terracotta">
                                    A look inside
                                </span>
                                <h2 className="mt-2 font-serif text-4xl md:text-5xl">
                                    Moments from the room.
                                </h2>
                            </div>
                            <Link
                                to="/gallerypage"
                                className="group inline-flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-wider text-terracotta"
                            >
                                See full gallery
                                <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                            {galleryItems.map((item, i) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-40px" }}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    className="group relative aspect-square overflow-hidden rounded-2xl"
                                >
                                    <img
                                        src={`${API_URL}/${item.image}`}
                                        alt={`Mickey's café moment ${i + 1}`}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-roast/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════════════════
                    CTA
                ═══════════════════════════════════════ */}
                {/* <section className="relative overflow-hidden bg-roast px-6 py-24 text-center md:px-12 md:py-32">
                    <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-terracotta/20 blur-3xl" />
                    <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />

                    <div className="relative mx-auto max-w-4xl">
                        <span className="font-curved text-2xl text-terracotta-light">
                            Come be part of the story
                        </span>
                        <h2 className="mx-auto mt-4 font-serif text-4xl leading-[1.05] text-cream-50 md:text-6xl">
                            Whatever the occasion,
                            <br />
                            <span className="italic text-terracotta-light">
                                we'll see you at Mickey's.
                            </span>
                        </h2>
                        <p className="mx-auto mt-6 max-w-xl font-sans leading-7 text-cream-200/70">
                            Whether you're stopping in for coffee, meeting someone for
                            lunch, or making an evening of it — there's always a reason
                            to meet at Mickey's.
                        </p>
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                            <Link
                                to="/contact"
                                className="rounded-full bg-terracotta px-8 py-4 font-sans text-sm font-bold text-white transition hover:bg-terracotta-light"
                            >
                                Plan a Visit
                            </Link>
                            <Link
                                to="/menu"
                                className="rounded-full border border-cream-200/30 px-8 py-4 font-sans text-sm font-bold text-cream-50 transition hover:bg-cream-50 hover:text-roast"
                            >
                                Discover the Menu
                            </Link>
                        </div>
                    </div>
                </section> */}
            </main>

            <Footer />
        </>
    );
}