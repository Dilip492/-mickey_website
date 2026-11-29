import { useState } from "react";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Send,
    Check,
    ArrowRight,
} from "lucide-react";
import Footer from "../components/footer";
import Header from "../components/Header";
import { contactApi } from "../api/contactApi";
import toast from "react-hot-toast";

/* =========================================
   HERO
========================================= */
function ContactHero() {
    return (
        <section className="border-b border-[var(--color-copper-cup)]/10 bg-[var(--color-theme-cream)] px-6 py-20 md:px-12 md:py-28">
            <div className="mx-auto max-w-7xl">
                <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-copper-cup)]">
                    Mickey's Café &amp; Lounge
                </p>
                <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight text-[var(--color-dusty-plumb)] md:text-7xl">
                    Let's talk over
                    <br />
                    <span className="italic text-[var(--color-copper-cup)]">a good cup.</span>
                </h1>
                <p className="mt-6 max-w-xl font-sans text-base leading-7 text-[var(--color-dusty-plumb)]/65 md:text-lg">
                    Questions, or just want to say hello — we'd love to
                    hear from you.
                </p>
            </div>
        </section>
    );
}

/* =========================================
   CONTACT DETAILS (clean, minimal list)
========================================= */
function ContactDetails() {
    const details = [
        {
            icon: MapPin,
            label: "Visit",
            value: (
                <>
                    42 Lantern Lane
                    <br />
                    Shoreditch, London EC2A 4NE
                </>
            ),
        },
        {
            icon: Phone,
            label: "Call",
            value: (
                <a
                    href="tel:+442071234567"
                    className="transition-colors duration-200 hover:text-[var(--color-copper-cup)]"
                >
                    +44 20 7123 4567
                </a>
            ),
        },
        {
            icon: Mail,
            label: "Email",
            value: (
                <a
                    href="mailto:hello@mickeyscafe.com"
                    className="transition-colors duration-200 hover:text-[var(--color-copper-cup)]"
                >
                    hello@mickeyscafe.com
                </a>
            ),
        },
        {
            icon: Clock,
            label: "Hours",
            value: (
                <ul className="space-y-1">
                    <li className="flex justify-between gap-8">
                        <span>Mon – Thu</span>
                        <span className="text-[var(--color-dusty-plumb)]/55">7:00 – 22:00</span>
                    </li>
                    <li className="flex justify-between gap-8">
                        <span>Fri – Sat</span>
                        <span className="text-[var(--color-dusty-plumb)]/55">7:00 – 00:00</span>
                    </li>
                    <li className="flex justify-between gap-8">
                        <span>Sunday</span>
                        <span className="text-[var(--color-dusty-plumb)]/55">8:00 – 20:00</span>
                    </li>
                </ul>
            ),
        },
    ];

    return (
        <ul className="divide-y divide-[var(--color-copper-cup)]/15 border-y border-[var(--color-copper-cup)]/15">
            {details.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-5 py-6">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-mellow-yellow)]/25 text-[var(--color-copper-cup)]">
                        <Icon size={17} strokeWidth={2} />
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="mb-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-copper-cup)]">
                            {label}
                        </p>
                        <div className="font-sans text-[15px] leading-6 text-[var(--color-dusty-plumb)]/80">
                            {value}
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}

/* =========================================
   CONTACT FORM
========================================= */
function ContactForm() {
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "General enquiry",
        message: "",
    });

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        try {
            const response = await contactApi(form);

            console.log("that is the contact response", response);

            if (response.status) {
                setStatus("sent");

                setForm({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "General enquiry",
                    message: "",
                });

                toast.success("Message sent successfully!");

                setTimeout(() => {
                    setStatus("idle");
                }, 3500);
            } else {
                throw new Error(
                    response.data.message || "Failed to submit your enquiry."
                );
            }
        } catch (error) {
            console.error(
                "Contact form submission error:",
                error.response?.data || error.message
            );

            toast.error("Failed to send message. Please try again.");

            setStatus("error");
        }
    };

    const inputClasses = `
    w-full rounded-xl border border-[var(--color-copper-cup)]/20 bg-[var(--color-theme-cream)]/40 px-4 py-3
    font-sans text-sm text-[var(--color-dusty-plumb)] placeholder:text-[var(--color-dusty-plumb)]/35
    transition-colors duration-200 focus:border-[var(--color-copper-cup)] focus:outline-none
    focus:ring-4 focus:ring-[var(--color-copper-cup)]/10
  `;

    const labelClasses =
        "mb-2 block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-dusty-plumb)]/55";

    return (
        <div className="rounded-3xl border border-[var(--color-copper-cup)]/15 bg-[var(--color-theme-cream)] p-7 md:p-10">
            <span className="font-serif text-2xl italic text-[var(--color-copper-cup)]">
                Send a note
            </span>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-[var(--color-dusty-plumb)] md:text-4xl">
                Drop us a message
            </h2>
            <p className="mt-3 max-w-lg font-sans text-sm leading-6 text-[var(--color-dusty-plumb)]/60">
                We usually reply within a few hours during opening times.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
                {/* Name + Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="name" className={labelClasses}>
                            Name
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className={inputClasses}
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className={labelClasses}>
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className={inputClasses}
                        />
                    </div>
                </div>

                {/* Phone + Subject */}
                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="phone" className={labelClasses}>
                            Phone
                            <span className="ml-1 normal-case tracking-normal text-[var(--color-dusty-plumb)]/40">
                                (optional)
                            </span>
                        </label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+44 20 7123 4567"
                            pattern="^[+()\-\s\d]{7,20}$"
                            title="Please enter a valid phone number (7–20 digits, may include + ( ) - and spaces)"
                            className={inputClasses}
                        />
                    </div>

                    <div>
                        <label htmlFor="subject" className={labelClasses}>
                            Subject
                        </label>
                        <select
                            id="subject"
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            className={`${inputClasses} cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23441d28%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                        >
                            <option>General enquiry</option>
                            <option>Private event</option>
                            <option>Catering</option>
                            <option>Feedback</option>
                        </select>
                    </div>
                </div>

                {/* Message */}
                <div>
                    <label htmlFor="message" className={labelClasses}>
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us what's on your mind…"
                        className={`${inputClasses} resize-none`}
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={status !== "idle"}
                    className={`
            mt-2 flex items-center justify-center gap-2 self-start rounded-full
            px-7 py-3.5 font-sans text-sm font-bold
            transition-all duration-300 focus:outline-none focus-visible:ring-4
            focus-visible:ring-[var(--color-mellow-yellow)]/40
            ${
                status === "sent"
                    ? "bg-[var(--color-copper-cup)] text-[var(--color-theme-cream)]"
                    : status === "sending"
                    ? "cursor-wait bg-[var(--color-copper-cup)]/70 text-[var(--color-theme-cream)]"
                    : "bg-[var(--color-dusty-plumb)] text-[var(--color-theme-cream)] hover:bg-[var(--color-copper-cup)] hover:shadow-lg"
            }
          `}
                >
                    {status === "sent" ? (
                        <>
                            <Check size={16} /> Message sent
                        </>
                    ) : status === "sending" ? (
                        <>
                            <Send size={16} className="animate-pulse" /> Sending…
                        </>
                    ) : (
                        <>
                            Send message <ArrowRight size={16} />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}

/* =========================================
   MAP
========================================= */
function MapSection() {
    return (
        <section className="px-6 pb-20 md:px-12 md:pb-24">
            <div className="mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-3xl border border-[var(--color-copper-cup)]/15">
                    <iframe
                        title="Mickey's Café & Lounge location"
                        src="https://www.openstreetmap.org/export/embed.html?bbox=-0.1276%2C51.5033%2C-0.1176%2C51.5083&layer=mapnik"
                        className="h-[400px] w-full grayscale-[40%] md:h-[480px]"
                        style={{ border: 0 }}
                        loading="lazy"
                    />
                    <div className="pointer-events-none absolute bottom-5 left-5 right-5 md:left-auto md:right-6 md:w-80">
                        <div className="pointer-events-auto rounded-2xl bg-[var(--color-theme-cream)]/95 p-5 shadow-lg backdrop-blur">
                            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-copper-cup)]">
                                Find us
                            </p>
                            <p className="mt-1.5 font-serif text-xl leading-tight text-[var(--color-dusty-plumb)]">
                                42 Lantern Lane
                            </p>
                            <p className="font-sans text-sm text-[var(--color-dusty-plumb)]/60">
                                Shoreditch, London EC2A 4NE
                            </p>
                            <a
                                href="https://maps.google.com/?q=Shoreditch+London"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-flex items-center gap-1.5 font-sans text-xs font-bold text-[var(--color-copper-cup)] transition-colors hover:text-[var(--color-dusty-plumb)]"
                            >
                                Get directions <ArrowRight size={13} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* =========================================
   BOTTOM CTA
========================================= */
function BottomCTA() {
    return (
        <section className="bg-[var(--color-dusty-plumb)] px-6 py-20 text-center md:px-12 md:py-28">
            <span className="font-serif text-2xl italic text-[var(--color-mellow-yellow)]">
                More than just coffee
            </span>
            <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl leading-tight text-[var(--color-theme-cream)] md:text-6xl">
                Bring a friend.
                <br />
                <span className="italic text-[var(--color-mellow-yellow)]">
                    Stay for the moment.
                </span>
            </h2>
        </section>
    );
}

/* =========================================
   MAIN COMPONENT
========================================= */
export default function Contact() {
    return (
        <main className="min-h-screen bg-theme-cream text-[var(--color-dusty-plumb)]">
            <Header />

            <section className="border-b border-[var(--color-copper-cup)]/10 px-6 py-20 md:px-12 md:py-24">
                <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
                    {/* LEFT: heading + details */}
                    <div>
                        {/* <span className="font-serif text-2xl italic text-[var(--color-copper-cup)]">
                            Come say hi
                        </span> */}
                        <h2 className="mt-2 font-serif text-3xl leading-tight text-[var(--color-dusty-plumb)] md:text-4xl">
                            See You at Mickey’s
                        </h2>
                        <p className="mt-4 max-w-md font-sans text-sm leading-7 text-[var(--color-dusty-plumb)]/65">
                            Whether it’s a coffee catch-up, a bite to eat or an evening with friends, we look forward to welcoming you.
                        </p>

                        <div className="mt-10">
                            <ContactDetails />
                        </div>
                    </div>

                    {/* RIGHT: form */}
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </main>
    );
}