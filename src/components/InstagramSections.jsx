
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Loader2
} from 'lucide-react';

import { site } from '../data/site';
import { useInsta } from '../hooks/useWebsite';

const InstagramIcon = ({ className = 'w-4 h-4' }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
    >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

export default function InstagramSection() {

    // Instagram API
    const {
        data: instaData = [],
        isLoading: loading,
        isError: error,
    } = useInsta();

    console.log('Instagram API Data:', instaData);
    console.log('Instagram Loading:', loading);
    console.log('Instagram Error:', error);

    // Convert Laravel API fields into the existing UI fields
    const displayPosts = Array.isArray(instaData)
        ? instaData
            .filter((post) => post.image_url)
            .map((post) => ({
                ...post,
                media_url: post.image_url,
                permalink: post.link,
            }))
        : [];

    const trackRef = useRef(null);

    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(true);

    /* ------------------- Slider scroll management ------------------- */

    function updateArrows() {
        const el = trackRef.current;

        if (!el) return;

        const atStart = el.scrollLeft <= 4;
        const atEnd =
            el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;

        setCanPrev(!atStart);
        setCanNext(!atEnd);
    }

    function scrollByCard(dir) {
        const el = trackRef.current;

        if (!el) return;

        // Scroll by one card width (plus gap)
        const firstChild = el.querySelector('[data-card]');

        const cardWidth = firstChild
            ? firstChild.getBoundingClientRect().width
            : el.clientWidth / 4;

        const gap = 16;

        el.scrollBy({
            left: dir * (cardWidth + gap),
            behavior: 'smooth',
        });
    }

    useEffect(() => {
        const el = trackRef.current;

        if (!el) return;

        updateArrows();

        el.addEventListener('scroll', updateArrows, {
            passive: true,
        });

        window.addEventListener('resize', updateArrows);

        return () => {
            el.removeEventListener('scroll', updateArrows);
            window.removeEventListener('resize', updateArrows);
        };
    }, [displayPosts.length]);

    return (
        <section className="relative py-24 lg:py-32 bg-cream-50 overflow-hidden px-6">

            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-copper-400/20" />

            <div className="relative max-w-6xl mx-auto">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 lg:mb-16"
                >

                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <InstagramIcon className="w-4 h-4 text-copper-400" />

                            <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.25em] text-copper-400">
                                Instagram
                            </span>
                        </div>

                        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-plum-500 tracking-tight leading-[1.05]">
                            {site.instagram}
                        </h2>

                        <p className="max-w-md text-plum-500/60 font-sans text-sm sm:text-base mt-3 leading-relaxed">
                            Daily pours, warm plates, and quiet moments — captured at Mickey's.
                        </p>
                    </div>

                    {/* Desktop arrows + follow link */}
                    <div className="flex items-center gap-4">

                        <div className="hidden md:flex items-center gap-2">

                            <button
                                type="button"
                                onClick={() => scrollByCard(-1)}
                                disabled={!canPrev}
                                aria-label="Previous posts"
                                className="w-10 h-10 rounded-full border border-plum-500/15 flex items-center justify-center text-plum-500/70 hover:text-copper-400 hover:border-copper-400/40 transition disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>

                            <button
                                type="button"
                                onClick={() => scrollByCard(1)}
                                disabled={!canNext}
                                aria-label="Next posts"
                                className="w-10 h-10 rounded-full border border-plum-500/15 flex items-center justify-center text-plum-500/70 hover:text-copper-400 hover:border-copper-400/40 transition disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>

                        </div>

                        <a
                            href={site.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[11px] font-sans font-semibold uppercase tracking-[0.15em] text-plum-500/70 hover:text-copper-400 transition-colors duration-300 group whitespace-nowrap"
                        >
                            Follow along

                            <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>

                    </div>

                </motion.div>

                {/* Loading */}
                {loading && (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-6 h-6 text-copper-400 animate-spin" />
                    </div>
                )}

                {/* Error / empty */}
                {!loading && (error || displayPosts.length === 0) && (
                    <div className="text-center py-16">

                        <p className="text-sm text-plum-500/50 font-sans">
                            Unable to load feed right now.
                        </p>

                        <a
                            href={site.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-4 text-xs font-semibold uppercase tracking-widest text-copper-400 underline underline-offset-4"
                        >
                            Visit {site.instagram} on Instagram
                        </a>

                    </div>
                )}

                {/* Slider track */}
                {!loading && !error && displayPosts.length > 0 && (
                    <div className="relative">

                        <div
                            ref={trackRef}
                            className="
                                flex gap-3 md:gap-4
                                overflow-x-auto snap-x snap-mandatory
                                scroll-smooth
                                pb-2
                                [-ms-overflow-style:none] [scrollbar-width:none]
                                [&::-webkit-scrollbar]:hidden
                            "
                        >

                            {displayPosts.map((post, i) => (

                                <motion.a
                                    key={post.id || i}
                                    data-card
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{
                                        once: true,
                                        margin: '-40px',
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        delay: Math.min(i * 0.05, 0.25),
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    href={post.permalink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        group relative shrink-0 snap-start overflow-hidden
                                        aspect-square bg-plum-500/5
                                        basis-[calc(50%-6px)]
                                        md:basis-[calc(33.333%-11px)]
                                        lg:basis-[calc(20%-13px)]
                                    "
                                >

                                    <img
                                        src={post.media_url}
                                        alt={
                                            post.caption?.slice(0, 60) ||
                                            `Instagram post ${i + 1}`
                                        }
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                    />

                                    <div className="absolute inset-0 bg-plum-500/0 group-hover:bg-plum-500/20 transition-colors duration-500" />

                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">

                                        <span className="w-8 h-8 rounded-full bg-cream-50/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
                                            <InstagramIcon className="w-3.5 h-3.5 text-plum-500" />
                                        </span>

                                    </div>

                                </motion.a>

                            ))}

                        </div>

                        {/* Mobile: subtle fade edge hint */}
                        {canNext && (
                            <div className="pointer-events-none absolute top-0 right-0 bottom-2 w-12 bg-gradient-to-l from-cream-50 to-transparent md:hidden" />
                        )}

                    </div>
                )}

                {/* Footer note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.6,
                        delay: 0.3,
                    }}
                    className="text-center text-[11px] text-plum-500/40 font-sans mt-10 tracking-wide"
                >
                    Tag <span className="text-copper-400/80">{site.instagram}</span> to be featured
                </motion.p>

            </div>

        </section>
    );
}
