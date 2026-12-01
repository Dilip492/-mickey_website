import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    Briefcase,
    CheckCircle2,
    Loader2,
    MapPin,
    Paperclip,
    Send,
    ShieldCheck,
    XCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/footer";
import { useCareer, useCareerSend } from "../hooks/useWebsite";
import { toast } from "react-hot-toast"


/* ---------------- DEMO DATA (remove when backend is live) ---------------- */
const USE_MOCK_JOBS = true;

const MOCK_JOBS = [
    {
        id: "job_001",
        title: "Barista",
        description: "Craft espresso drinks, greet guests, and keep the bar running smoothly during morning rush.",
        type: "Full-time",
        location: "Windsor, ON",
    },
    {
        id: "job_002",
        title: "Server",
        description: "Take orders, deliver food & drinks, and create a warm dining experience for every guest.",
        type: "Part-time",
        location: "Windsor, ON",
    },
    {
        id: "job_003",
        title: "Kitchen Prep Cook",
        description: "Prep ingredients, support the line, and maintain a clean, safe kitchen.",
        type: "Full-time",
        location: "Windsor, ON",
    },
    {
        id: "job_004",
        title: "Weekend Host",
        description: "Welcome guests, manage reservations, and coordinate seating on busy weekends.",
        type: "Part-time",
        location: "Windsor, ON",
    },
    {
        id: "job_005",
        title: "Shift Supervisor",
        description: "Lead the floor, coach team members, and ensure service standards are met.",
        type: "Full-time",
        location: "Windsor, ON",
    },
];

const API_BASE = import.meta.env.VITE_API_BASE ?? "/api";
const RECRUITMENT_EMAIL = "hello@";

/* Optional: toggle to force the disabled state (e.g. pre-launch). */
const FORM_ENABLED = true;

export default function Careers() {
    /* ----------------------------- Jobs state ----------------------------- */
    const [jobs, setJobs] = useState([]);
    const [jobsLoading, setJobsLoading] = useState(true);
    const [jobsError, setJobsError] = useState(null);


    const { data } = useCareer();

    console.log("career", data?.data);

    const { mutateAsync: sendjob } = useCareerSend();



    const careers = data?.data;


    /* ----------------------------- Form state ----------------------------- */
    const [file, setFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
    const [submitMessage, setSubmitMessage] = useState("");
    const [selectedCareerId, setSelectedCareerId] = useState(null);

    /* ----------------------------- Fetch jobs ----------------------------- */
    useEffect(() => {
        let cancelled = false;

        async function fetchJobs() {
            try {
                setJobsLoading(true);
                setJobsError(null);

                if (USE_MOCK_JOBS) {
                    // Simulate network latency so you can see the loading state
                    await new Promise((r) => setTimeout(r, 800));
                    if (!cancelled) setJobs(MOCK_JOBS);
                    return;
                }

                const res = await fetch(`${API_BASE}/jobs`);
                if (!res.ok) throw new Error(`Failed to load jobs (${res.status})`);
                const data = await res.json();
                if (!cancelled) setJobs(Array.isArray(data) ? data : data.jobs ?? []);
            } catch (err) {
                if (!cancelled) setJobsError(err.message || "Could not load jobs");
            } finally {
                if (!cancelled) setJobsLoading(false);
            }
        }
        fetchJobs();
        return () => {
            cancelled = true;
        };
    }, []);

    /* --------------------------- Submit handler --------------------------- */
    async function handleSubmit(e) {
        e.preventDefault();
        if (!FORM_ENABLED) return;

        const formEl = e.currentTarget;
        const formData = new FormData(formEl);

        if (file) {
            formData.set("resume", file);
        }

        if (selectedCareerId !== null) {
            formData.set("career_id", selectedCareerId);
        }
        try {
            setSubmitting(true);
            setSubmitStatus(null);
            setSubmitMessage("");

            const res = await sendjob(formData);

            console.log("Application response:", res);

            // Check if backend explicitly returned a failure
            if (res?.success === false) {
                throw new Error(res?.message || "Application submission failed.");
            }

            // Success
            toast.success(res?.message || "Application submitted successfully!");


            // if (USE_MOCK_JOBS) {
            //     await new Promise((r) => setTimeout(r, 1200)); // fake upload
            //     console.log("Demo submission:", Object.fromEntries(formData.entries()));
            //     setSubmitStatus("success");
            //     setSubmitMessage("Application received! We'll be in touch soon. (demo)");
            //     formEl.reset();
            //     setFile(null);
            //     return;
            // }

            // const res = await fetch(`${API_BASE}/applications`, {
            //     method: "POST",
            //     body: formData,
            // });
            // if (!res.ok) throw new Error(`Submission failed (${res.status})`);
            setSubmitStatus("success");
            setSubmitMessage("Application received! We'll be in touch soon.");
            formEl.reset();
            setFile(null);
        } catch (err) {

            const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                "Something went wrong. Please try again.";

            toast.error(errorMessage);

            setSubmitStatus("error");
            setSubmitMessage(errorMessage);
        } finally {
            setSubmitting(false);
        }
    }
    /* ------------------------------- Render ------------------------------- */
    return (
        <>
            <Header />

            <main className="bg-theme-cream text-[#441D28]">
                {/* ═══════════════════ HERO ═══════════════════ */}
                <section className="relative overflow-hidden bg-[#441D28] text-[#F1DBC2]">
                    <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#E7B25A]/15" />
                    <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#E7B25A]/10" />

                    <div className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 md:py-28">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <p className="flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E7B25A] sm:text-xs">
                                <span className="h-px w-10 bg-[#E7B25A]" />
                                Careers
                                <span className="h-px w-10 bg-[#E7B25A]" />
                            </p>

                            <h1 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                                Be Part of
                                <span className="mt-1 block text-mellow-yellow">
                                    Mickey's
                                </span>
                            </h1>

                            <div className="mx-auto mt-7 h-px w-16 bg-[#E7B25A]/60" />

                            <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[#F1DBC2]/85 sm:text-base sm:leading-8">
                                Great experiences begin with great people. If you care
                                about hospitality, food, drinks and making guests feel
                                welcome, we'd love to hear from you.
                            </p>

                            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                                <a
                                    href="#openings"
                                    className="group inline-flex items-center gap-3 border-b border-[#E7B25A] pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F1DBC2] transition hover:border-[#F1DBC2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B25A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#441D28]"
                                >
                                    View Open Roles
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </a>
                                <Link
                                    to="/ourstory"
                                    className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F1DBC2]/65 transition hover:text-[#E7B25A]"
                                >
                                    Learn about Mickey's
                                    <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════ OPEN ROLES (from admin) ═══════════════════ */}
                <section
                    id="openings"
                    className="scroll-mt-24 bg-[#FBF6EF] px-5 py-16 sm:px-8 md:px-12 md:py-20"
                >
                    <div className="mx-auto max-w-3xl">
                        <div className="mb-10 text-center">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9B562E] sm:text-xs">
                                Open Roles
                            </p>
                            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
                                Current Openings
                            </h2>
                            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#441D28]/70">
                                Positions are posted from our team dashboard and update
                                in real time.
                            </p>
                        </div>

                        {jobsLoading && (
                            <div className="flex items-center justify-center gap-2 py-10 text-sm text-[#441D28]/60">
                                <Loader2 size={16} className="animate-spin" />
                                Loading open roles…
                            </div>
                        )}

                        {jobsError && !jobsLoading && (
                            <div className="flex items-start gap-2 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                <XCircle size={16} className="mt-0.5 shrink-0" />
                                <span>
                                    We couldn't load open roles right now. You can still{" "}
                                    <a
                                        href="#apply"
                                        className="underline underline-offset-2"
                                    >
                                        apply below
                                    </a>
                                    .
                                </span>
                            </div>
                        )}

                        {!jobsLoading && !jobsError && jobs.length === 0 && (
                            <div className="border border-dashed border-[#441D28]/20 bg-[#F1DBC2] px-5 py-8 text-center text-sm text-[#441D28]/70">
                                No open positions right now — but we're always happy to
                                hear from great people. Send us a general application
                                below.
                            </div>
                        )}

                        {!jobsLoading && !jobsError && jobs.length > 0 && (
                            <ul className="space-y-4">
                                {careers.map((job) => {
                                    const isClosed = Number(job.status) === 0;

                                    return (
                                        <li key={job.id}>
                                            <a
                                                href={isClosed ? undefined : "#apply"}
                                                onClick={(e) => {
                                                    if (isClosed) {
                                                        e.preventDefault();
                                                        return;
                                                    }

                                                    setSelectedCareerId(job.career_id ?? job.id);

                                                    const input = document.querySelector(
                                                        'input[name="position"]'
                                                    );

                                                    if (input) {
                                                        input.value = job.title;
                                                    }
                                                }}
                                                className={`group flex flex-col gap-3 border border-[#441D28]/10 bg-[#F1DBC2] p-5 transition sm:flex-row sm:items-center sm:justify-between ${isClosed
                                                    ? "cursor-not-allowed opacity-60"
                                                    : "hover:border-[#9B562E]"
                                                    }`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <Briefcase
                                                        size={18}
                                                        className="mt-0.5 shrink-0 text-[#9B562E]"
                                                    />

                                                    <div>
                                                        <h3 className="font-serif text-lg leading-tight text-[#441D28]">
                                                            {job.title}
                                                        </h3>

                                                        {job.description && (
                                                            <p className="mt-1 text-xs leading-5 text-[#441D28]/70">
                                                                {job.description}
                                                            </p>
                                                        )}

                                                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9B562E]">
                                                            {job.type && <span>{job.type}</span>}

                                                            {job.location && (
                                                                <span className="inline-flex items-center gap-1">
                                                                    <MapPin size={11} />
                                                                    {job.location}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <span
                                                    className={`inline-flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] ${isClosed
                                                        ? "text-red-700"
                                                        : "text-[#441D28] group-hover:text-[#9B562E]"
                                                        }`}
                                                >
                                                    {isClosed ? "Closed" : "Apply"}

                                                    {!isClosed && (
                                                        <ArrowRight
                                                            size={14}
                                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                                        />
                                                    )}
                                                </span>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                </section>

                {/* ═══════════════════ APPLY ═══════════════════ */}
                <section
                    id="apply"
                    className=" bg-[#FBF6EF] px-5 pb-16 sm:px-8 md:px-12 md:pb-24"
                >
                    <div className="mx-auto max-w-2xl">
                        <div className="mb-10 text-center">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9B562E] sm:text-xs">
                                Join Our Team
                            </p>
                            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
                                Apply Now
                            </h2>
                            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#441D28]/70">
                                If you're interested in joining Mickey's, start by
                                applying here and attaching your resume.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5 rounded-sm border border-[#441D28]/10 bg-[#F1DBC2] p-6 sm:p-8"
                        >
                            <div className="grid gap-5 sm:grid-cols-2">
                                <label className="block">
                                    <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9B562E]">
                                        Full Name
                                    </span>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder="Your name"
                                        className="w-full border border-[#441D28]/15 bg-[#FBF6EF] px-3 py-2.5 text-sm text-[#441D28] placeholder:text-[#441D28]/35 focus:border-[#9B562E] focus:outline-none focus:ring-1 focus:ring-[#9B562E]"
                                    />
                                </label>

                                <label className="block">
                                    <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9B562E]">
                                        Email
                                    </span>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="you@example.com"
                                        className="w-full border border-[#441D28]/15 bg-[#FBF6EF] px-3 py-2.5 text-sm text-[#441D28] placeholder:text-[#441D28]/35 focus:border-[#9B562E] focus:outline-none focus:ring-1 focus:ring-[#9B562E]"
                                    />
                                </label>
                            </div>

                            <label className="block">
                                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9B562E]">
                                    Phone (optional)
                                </span>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="(519) 000-0000"
                                    className="w-full border border-[#441D28]/15 bg-[#FBF6EF] px-3 py-2.5 text-sm text-[#441D28] placeholder:text-[#441D28]/35 focus:border-[#9B562E] focus:outline-none focus:ring-1 focus:ring-[#9B562E]"
                                />
                            </label>

                            <label className="block">
                                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9B562E]">
                                    Position of Interest
                                </span>
                                <input
                                    type="text"
                                    name="position"
                                    placeholder="e.g. Barista, Server, Kitchen"
                                    className="w-full border border-[#441D28]/15 bg-[#FBF6EF] px-3 py-2.5 text-sm text-[#441D28] placeholder:text-[#441D28]/35 focus:border-[#9B562E] focus:outline-none focus:ring-1 focus:ring-[#9B562E]"
                                />
                            </label>

                            {/* Resume upload */}
                            <div>
                                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9B562E]">
                                    Attach Resume
                                </span>
                                <label className="flex cursor-pointer items-center justify-between gap-3 border border-dashed border-[#9B562E]/50 bg-[#FBF6EF] px-4 py-3.5 text-sm text-[#441D28] transition hover:border-[#9B562E] hover:bg-[#FBF6EF]">
                                    <span className="inline-flex items-center gap-2">
                                        <Paperclip size={15} className="text-[#9B562E]" />
                                        <span className="truncate">
                                            {file ? file.name : "Attach Resume (PDF, DOC)"}
                                        </span>
                                    </span>
                                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9B562E]">
                                        Browse
                                    </span>
                                    <input
                                        type="file"
                                        name="resume"
                                        accept=".pdf,.doc,.docx"
                                        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                                        className="sr-only"
                                    />
                                </label>
                            </div>

                            <label className="block">
                                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9B562E]">
                                    Message (optional)
                                </span>
                                <textarea
                                    name="message"
                                    rows={4}
                                    placeholder="A little about you and your experience"
                                    className="w-full resize-none border border-[#441D28]/15 bg-[#FBF6EF] px-3 py-2.5 text-sm text-[#441D28] placeholder:text-[#441D28]/35 focus:border-[#9B562E] focus:outline-none focus:ring-1 focus:ring-[#9B562E]"
                                />
                            </label>

                            <button
                                type="submit"
                                disabled={!FORM_ENABLED || submitting}
                                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#441D28] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#F1DBC2] transition hover:bg-[#9B562E] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                            >
                                {submitting ? (
                                    <>
                                        Sending…
                                        <Loader2 size={15} className="animate-spin" />
                                    </>
                                ) : (
                                    <>
                                        Send Application
                                        <Send
                                            size={15}
                                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                                        />
                                    </>
                                )}
                            </button>

                            {/* Feedback */}
                            {submitStatus === "success" && (
                                <p className="flex items-start gap-2 text-[11px] leading-5 text-green-700">
                                    <CheckCircle2
                                        size={12}
                                        className="mt-0.5 shrink-0"
                                    />
                                    {submitMessage}
                                </p>
                            )}
                            {submitStatus === "error" && (
                                <p className="flex items-start gap-2 text-[11px] leading-5 text-red-700">
                                    <XCircle size={12} className="mt-0.5 shrink-0" />
                                    {submitMessage}
                                </p>
                            )}

                            {!FORM_ENABLED && (
                                <p className="flex items-start gap-2 text-[11px] leading-5 text-[#441D28]/55">
                                    <ShieldCheck
                                        size={12}
                                        className="mt-0.5 shrink-0 text-[#9B562E]"
                                    />
                                    Applications are not yet being accepted online.
                                    Please email{" "}
                                    <a
                                        href={`mailto:${RECRUITMENT_EMAIL}`}
                                        className="underline decoration-[#9B562E]/40 underline-offset-2 hover:text-[#9B562E]"
                                    >
                                        {RECRUITMENT_EMAIL}
                                    </a>{" "}
                                    instead.
                                </p>
                            )}
                        </form>

                        <p className="mt-6 flex items-start gap-2 text-[11px] leading-5 text-[#441D28]/55">
                            <ShieldCheck
                                size={12}
                                className="mt-0.5 shrink-0 text-[#9B562E]"
                            />
                            Your information is only used to review your application.
                            If you have privacy questions, please contact us before
                            submitting personal details.
                        </p>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}