import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChefHat,
  ClipboardList,
  Coffee,
  CakeSlice,
  Heart,
  MapPin,
  Send,
  Users,
  Utensils,
  Building2,
  X,
} from "lucide-react";

import Header from "../components/Header.jsx";
import Footer from "../components/footer";
import { useCateringEnquiry } from "../hooks/useWebsite.js";
import toast from "react-hot-toast";
import img from "../assets/img20.jpg"
import background from "../assets/img5.jpg"

const eventTypes = [
  "Corporate Catering",
  "Wedding",
  "Birthday",
  "Anniversary",
  "Baby or Bridal Shower",
  "Graduation",
  "Family Gathering",
  "Other Special Event",
];

const serviceOptions = [
  "Desserts",
  "Bakery",
  "Sandwiches & Lunch",
  "Buffet",
  "Custom Menu",
];

const cateringHighlights = [
  {
    number: "01",
    title: "Corporate Catering",
    description:
      "Make your next meeting, team lunch or company celebration something to look forward to. Choose from baked goods, desserts, sandwiches and lunch options, or discuss a customized buffet menu for your group.",
    icon: Building2,
    tag: "Meetings, lunches & teams",
  },
  {
    number: "02",
    title: "Wedding Catering",
    description:
      "From dessert selections and dessert tables to complete wedding buffets, we can help bring your plans together. Mickey’s provides desserts and bakery offerings, while Drayton Chop House can prepare savoury food and customized buffet menus.",
    icon: Heart,
    tag: "Desserts to buffet menus",
  },
  {
    number: "03",
    title: "Celebrations & Special Events",
    description:
      "Birthdays, anniversaries, showers, graduations, family gatherings and other occasions: choose desserts, bakery, lunch catering or discuss a full customized meal.",
    icon: CakeSlice,
    tag: "Made for your occasion",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Catering() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    venue: "",
    guests: "",
    services: [],
    dietaryNeeds: "",
    budget: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { mutate: submitCateringEnquiry, isPending } = useCateringEnquiry();

  // Lock page scroll while the premium inquiry popup is open
  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  // Close popup with Escape key
  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isModalOpen]);

  const openModal = () => {
    setSubmitted(false);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const updateField = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const toggleService = (service) => {
    setFormData((previous) => ({
      ...previous,
      services: previous.services.includes(service)
        ? previous.services.filter((item) => item !== service)
        : [...previous.services, service],
    }));
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = submitCateringEnquiry(formData);

      toast.success(
        response?.message || "Catering enquiry submitted successfully!"
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        eventDate: "",
        venue: "",
        guests: "",
        services: [],
        dietaryNeeds: "",
        budget: "",
        notes: "",
      });

      setIsModalOpen(false);

    } catch (error) {
      console.error("Catering enquiry submission failed:", error);

      toast.error(
        error.response?.data?.message ||
        "Failed to submit catering enquiry. Please try again."
      );
    }
  };


  //   const handleSubmit = (e) => {
  //     e.preventDefault();

  //     const subject = encodeURIComponent(
  //       `Catering Quote Request — ${formData.eventType}`
  //     );

  //     const body = encodeURIComponent(
  //       `PRIVATE EVENTS & OFF-SITE CATERING INQUIRY

  // Name: ${formData.name}
  // Email: ${formData.email}
  // Phone: ${formData.phone}
  // Event Type: ${formData.eventType}
  // Event Date: ${formData.eventDate}
  // Off-site Venue / Address: ${formData.venue}
  // Estimated Guest Count: ${formData.guests}
  // Services Requested: ${formData.services.join(", ") || "Not specified"}
  // Dietary Needs: ${formData.dietaryNeeds || "Not specified"}
  // Approximate Budget: ${formData.budget || "Not specified"}

  // Event Notes:
  // ${formData.notes || "None provided"}

  // Please contact me to discuss my catering requirements.`
  //     );

  //     window.location.href =
  //       `mailto:info@themickeyscafe.ca?subject=${subject}&body=${body}`;

  //     setSubmitted(true);
  //   };



  return (
    <div className="min-h-screen overflow-hidden bg-theme-cream text-roast">
      <Header />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-dusty-plumb text-cream-50">
        <div className="absolute inset-0 -z-10">
          <img
            src={background}
            alt="Beautifully arranged catering desserts and bakery selections"
            className="h-full w-full object-cover opacity-35"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dusty-plumb via-roast/90 to-roast/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-dusty-plumb/60 via-transparent to-transparent" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-36">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-mellow" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-mellow">
                Mickey’s Café & Lounge
              </p>
            </div>

            <h1 className="max-w-3xl  text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Your Event.
              <br />
              <span className="text-mellow-yellow">Your Menu.</span>
              <br />
              Our Pleasure.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-cream-100/80 sm:text-lg">
              From corporate gatherings and office lunches to weddings and
              special celebrations, Mickey’s Café & Lounge brings fresh
              desserts, bakery favourites and tailored catering to your event.
              We primarily cater off-site, with menus designed around your
              occasion, preferences and budget.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="click"
                // disabled={isPending}
                onClick={openModal}
                className="group inline-flex min-h-14 flex-1 items-center justify-center gap-3 rounded-full bg-terracotta px-7 text-sm font-semibold text-white transition hover:bg-roast disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
              >
                Request a Catering Quote
                <Send className="h-4 w-4" />
              </button>

              <a
                href="#catering-services"
                className="inline-flex min-h-14 items-center gap-2 rounded-full border border-cream-50/30 px-6 text-sm font-medium text-cream-50 transition hover:bg-cream-50/10"
              >
                Explore Catering
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-lg"
          >
            {/* <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full border border-mellow-yellow/50 sm:-right-7 sm:-top-7" /> */}

            <div className="relative overflow-hidden rounded-[180px_180px_28px_28px] border border-cream-50/15 bg-cream-50/5 p-3">
              <img
                src={img}
                alt="Bakery treats, desserts and catering selections for a special gathering"
                className="aspect-[4/5] w-full rounded-[170px_170px_20px_20px] object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/20 bg-roast/85 p-5 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.2em] text-mellow">
                  Thoughtfully prepared
                </p>
                <p className="mt-2 font-serif text-2xl">
                  Something for every table.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 flex h-20 w-20 items-center justify-center rounded-full bg-mellow text-mellow-yellow shadow-xl sm:-left-8">
              <CakeSlice className="h-8 w-8" strokeWidth={1.4} />
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-terracotta via-mellow to-terracotta" />
      </section>

      {/* Intro strip */}
      <section className="border-b border-roast/10 bg-cream-100">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-9 sm:grid-cols-3 sm:gap-5">
          {[
            {
              icon: Utensils,
              title: "Made for your menu",
              text: "Desserts, bakery, lunch and customized options.",
            },
            {
              icon: Users,
              title: "Planned around you",
              text: "Tell us your guest count, preferences and budget.",
            },
            {
              icon: CalendarDays,
              title: "Built around your date",
              text: "Share your event details so we can discuss availability.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-semibold">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-roast/65">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Catering services */}
      <section
        id="catering-services"
        className="mx-auto max-w-7xl px-6 py-20 sm:py-28"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.23em] text-terracotta">
            <span className="h-px w-8 bg-terracotta" />
            Catering for every occasion
          </p>

          <h2 className="mt-5 font-serif text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Good food brings
            <span className="text-terracotta"> people together.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-roast/65">
            Whether you are planning a professional gathering or a personal
            milestone, we’ll work with you to explore catering options that
            suit the occasion.
          </p>
        </motion.div>

        <div className="space-y-6">
          {cateringHighlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group grid overflow-hidden rounded-[28px] border border-roast/10 bg-white transition hover:border-terracotta/35 hover:shadow-[0_20px_60px_-35px_rgba(68,29,40,0.3)] md:grid-cols-[100px_1fr_60px] md:items-center md:gap-6 md:p-8"
              >
                <div className="flex items-center justify-between bg-cream-100 p-6 md:flex-col md:items-start md:justify-center md:gap-5 md:bg-transparent md:p-0">
                  <span className="font-serif text-3xl text-terracotta/70">
                    {item.number}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                </div>

                <div className="p-6 md:p-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                    {item.tag}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-roast/65 sm:text-base">
                    {item.description}
                  </p>

                  {index === 1 && (
                    <p className="mt-4 border-l-2 border-mellow pl-4 text-sm leading-6 text-roast/70">
                      Full buffet and savoury catering options can be discussed
                      in collaboration with Drayton Chop House.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={openModal}
                  aria-label={`Request a quote for ${item.title}`}
                  className="hidden h-12 w-12 items-center justify-center rounded-full border border-roast/15 text-roast transition group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-white md:flex"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={openModal}
                  className="flex items-center justify-between border-t border-roast/10 px-6 py-4 text-sm font-semibold text-terracotta md:hidden"
                >
                  Discuss your event
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Custom menus */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <div className="relative overflow-hidden rounded-[28px] bg-roast p-8 text-cream-50 sm:p-12">
              <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full border border-mellow/30" />
              <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-mellow/30" />

              <ChefHat className="h-10 w-10 text-mellow" />

              <p className="mt-8 text-mellow-yellow text-xs font-semibold uppercase tracking-[0.22em] text-mellow">
                Your occasion, your way
              </p>

              <h3 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
                A menu that feels like it belongs.
              </h3>

              <p className="mt-5 text-sm leading-7 text-cream-100/75">
                From a thoughtful dessert spread to a complete customized
                buffet, let’s explore what works for your event.
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-6 text-sm text-cream-100/80">
                <Coffee className="h-5 w-5 text-mellow" />
                <span>Bakery favourites, desserts and more</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.23em] text-terracotta">
              <span className="h-px w-8 bg-terracotta" />
              Custom menus
            </p>

            <h2 className="mt-5 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Made for your
              <span className="text-terracotta"> occasion.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-roast/70">
              No two events are exactly alike. Share your event date, location,
              guest count, food preferences and budget, and we’ll work with
              you to create a menu suited to your celebration.
            </p>

            <p className="mt-4 text-base leading-8 text-roast/70">
              Full buffet and savoury catering options are available in
              collaboration with Drayton Chop House, complemented by Mickey’s
              desserts and bakery selections.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Menus tailored to your occasion and preferences",
                "Desserts, bakery, sandwiches and lunch options",
                "Buffet and savoury options to discuss with our team",
              ].map((text) => (
                <div key={text} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                  <p className="text-sm leading-6 text-roast/75">{text}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={openModal}
              className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-terracotta px-6 text-sm font-semibold text-white transition hover:bg-roast"
            >
              Let’s Plan Your Menu
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Catering inquiry — premium popup trigger */}
      <section
        id="catering-inquiry"
        className="scroll-mt-24 px-6 py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.23em] text-terracotta">
              <span className="h-px w-8 bg-terracotta" />
              Start a conversation
            </p>

            <h2 className="mt-5 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Tell us about
              <span className="text-terracotta"> your event.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-roast/65">
              Give us a few details and tell us what you have in mind. Our
              team can use this information to discuss a suitable menu and
              the next steps with you.
            </p>

            <div className="mt-8 space-y-5 border-t border-roast/10 pt-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Share your requirements</h3>
                  <p className="mt-1 text-sm leading-6 text-roast/60">
                    Date, venue, guest count and the kind of food you need.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Tell us where it’s happening</h3>
                  <p className="mt-1 text-sm leading-6 text-roast/60">
                    Include the off-site venue or address so delivery and
                    service requirements can be discussed.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 rounded-2xl border border-roast/10 bg-cream-100 p-5">
              <p className="text-sm leading-6 text-roast/70">
                Prefer email? Contact us at{" "}
                <a
                  href="mailto:info@themickeyscafe.ca"
                  className=" text-terracotta underline underline-offset-4"
                >
                  info@themickeyscafe.ca
                </a>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-center justify-center rounded-[28px] border border-roast/10 bg-white p-8 text-center shadow-[0_24px_80px_-50px_rgba(68,29,40,0.3)] sm:p-14"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
              <Send className="h-7 w-7" />
            </div>

            <h3 className="mt-6 font-serif text-3xl font-medium">
              Ready when you are.
            </h3>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-roast/65">
              Open our premium inquiry form — it takes less than two minutes
              and opens straight in a focused, distraction-free panel.
            </p>

            <button
              type="button"
              onClick={openModal}
              className="group mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-terracotta px-8 text-sm font-semibold text-white transition hover:bg-roast"
            >
              Open Inquiry Form
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <p className="mt-6 text-xs leading-6 text-roast/50">
              No account needed. Fields marked with * are required.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-20 sm:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-roast px-7 py-14 text-center text-cream-50 sm:px-14 sm:py-20">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-mellow/20" />
          <div className="absolute -bottom-36 -left-20 h-80 w-80 rounded-full border border-terracotta/30" />

          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.23em] text-mellow">
              Let’s make it memorable
            </p>

            <h2 className="mt-5 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Your people. Your occasion.
              <span className="text-mellow-yellow"> Something delicious.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-cream-100/70 sm:text-base">
              Tell us what you’re planning. We’ll work with you to explore
              the catering options that fit your event.
            </p>

            <button
              type="button"
              onClick={openModal}
              className="mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-mellow px-7 text-sm font-semibold text-roast transition hover:bg-cream-50"
            >
              Request a Catering Quote
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer links */}
      <div className="border-t border-roast/10 bg-cream-100/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-8 text-sm text-roast/60">
          <div className="flex flex-wrap gap-6">
            <Link
              to="/my-mickeys"
              className="transition hover:text-terracotta"
            >
              My Mickey’s
            </Link>
            <Link
              to="/gallery"
              className="transition hover:text-terracotta"
            >
              Gallery
            </Link>
            <a
              href="mailto:info@themickeyscafe.ca"
              className="transition hover:text-terracotta"
            >
              info@themickeyscafe.ca
            </a>
          </div>

          <span className="text-xs">
            Mickey’s Café & Lounge
          </span>
        </div>
      </div>

      {/* -------------------- PREMIUM INQUIRY MODAL -------------------- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            key="catering-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            style={{
              backgroundColor: "rgba(46, 30, 26, 0.6)",
              backdropFilter: "blur(8px)",
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="catering-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 18 }}
              transition={{ duration: 0.32, ease: [0.2, 0.9, 0.3, 1] }}
              className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[28px] border border-mellow/20 bg-cream-50 shadow-[0_40px_120px_-30px_rgba(46,30,26,0.6)]"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between gap-4 border-b border-roast/10 bg-white/60 px-6 py-5 sm:px-9 sm:py-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                    Catering inquiry
                  </p>
                  <h3
                    id="catering-modal-title"
                    className="mt-1.5 font-serif text-2xl font-medium text-roast sm:text-3xl"
                  >
                    Request a Catering Quote
                  </h3>
                  <p className="mt-1.5 text-xs text-roast/55 sm:text-sm">
                    Fields marked with * are required.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close inquiry form"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-roast/10 text-roast/60 transition hover:border-terracotta hover:bg-terracotta/10 hover:text-terracotta"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal body */}
              <div className="overflow-y-auto px-6 py-7 sm:px-9 sm:py-8">
                {/* {submitted ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>

                    <h4 className="mt-6 font-serif text-2xl sm:text-3xl">
                      Your email is ready.
                    </h4>

                    <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-roast/65">
                      Your email application should open with the catering
                      details filled in. Please send the email to complete your
                      inquiry. If it did not open, contact us directly at{" "}
                      <a
                        href="mailto:info@themickeyscafe.ca"
                        className="text-terracotta underline underline-offset-4"
                      >
                        info@themickeyscafe.ca
                      </a>
                      .
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="rounded-full border border-roast/15 px-6 py-3 text-sm font-semibold transition hover:border-terracotta hover:text-terracotta"
                      >
                        Back to the form
                      </button>
                      <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition hover:bg-roast"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                ) : ( */}
                {/* {submitted ? ( */}
                <form onSubmit={handleSubmit} className="space-y-7">

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField label="Full Name *">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={updateField}
                        placeholder="Your name"
                        autoComplete="name"
                        required
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="Email Address *">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={updateField}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="Phone Number *">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={updateField}
                        placeholder="Your contact number"
                        autoComplete="tel"
                        required
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="Event Type *">
                      <select
                        name="eventType"
                        value={formData.eventType}
                        onChange={updateField}
                        required
                        className={inputClass}
                      >
                        <option value="">Select event type</option>
                        {eventTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </FormField>

                    <FormField label="Event Date *">
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={updateField}
                        min={new Date().toLocaleDateString("en-CA")}
                        required
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="Estimated Guest Count *">
                      <input
                        type="number"
                        name="guests"
                        value={formData.guests}
                        onChange={updateField}
                        placeholder="e.g. 50"
                        min="1"
                        required
                        className={inputClass}
                      />
                    </FormField>
                  </div>

                  <FormField label="Off-site Venue / Address *">
                    <input
                      type="text"
                      name="venue"
                      value={formData.venue}
                      onChange={updateField}
                      placeholder="Venue name, address or event location"
                      required
                      className={inputClass}
                    />
                  </FormField>

                  <fieldset>
                    <legend className="mb-4 text-sm font-semibold">
                      What services are you interested in?
                    </legend>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {serviceOptions.map((service) => {
                        const selected =
                          formData.services.includes(service);

                        return (
                          <label
                            key={service}
                            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm transition ${selected
                              ? "border-terracotta bg-terracotta/5 text-roast"
                              : "border-roast/10 hover:border-roast/30"
                              }`}
                          >
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => toggleService(service)}
                              className="h-4 w-4 accent-terracotta"
                            />
                            <span>{service}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField label="Dietary Needs">
                      <input
                        type="text"
                        name="dietaryNeeds"
                        value={formData.dietaryNeeds}
                        onChange={updateField}
                        placeholder="Allergies, vegetarian, etc."
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="Approximate Budget">
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={updateField}
                        className={inputClass}
                      >
                        <option value="">Select a budget</option>
                        <option value="Under $500">Under $500</option>
                        <option value="$500–$1,000">$500–$1,000</option>
                        <option value="$1,000–$2,500">$1,000–$2,500</option>
                        <option value="$2,500–$5,000">$2,500–$5,000</option>
                        <option value="$5,000+">$5,000+</option>
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                    </FormField>
                  </div>

                  <FormField label="Tell Us More About Your Event">
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={updateField}
                      rows={4}
                      placeholder="Share your menu ideas, event details, preferences or anything else we should know."
                      className={`${inputClass} resize-y`}
                    />
                  </FormField>

                  <div className="flex flex-wrap items-center gap-4 border-t border-roast/10 pt-6">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="group cursor-pointer inline-flex min-h-14 flex-1 items-center justify-center gap-3 rounded-full bg-terracotta px-7 text-sm font-semibold text-white transition hover:bg-roast sm:flex-none"
                    >
                      {isPending ? "Submitting..." : "Request a Catering Quote"}

                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="inline-flex min-h-14 items-center justify-center rounded-full border border-roast/15 px-6 text-sm font-semibold text-roast/70 transition hover:border-terracotta hover:text-terracotta"
                    >
                      Cancel
                    </button>
                  </div>

                  <p className="text-xs leading-6 text-roast/50">
                    Submitting opens your default email application with your
                    inquiry details. Availability, menu options, delivery,
                    staffing and final pricing will need to be confirmed.
                  </p>
                </form>
                {/* )} */}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

const inputClass =
  "mt-2 min-h-12 w-full rounded-xl border border-roast/15 bg-cream-50 px-4 py-3 text-sm text-roast outline-none transition placeholder:text-roast/35 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10";

function FormField({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-roast">
        {label}
      </label>
      {children}
    </div>
  );
}