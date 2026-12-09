
import { useEffect, useRef, useState } from "react";
import {
  X,
  ArrowUpRight,
  Coffee,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const STORAGE_KEY = "mickeys_newsletter_popup";
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

export default function NewsletterPopup({ onSubscribe }) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef(null);

  useEffect(() => {
    const lastShown = Number(
      localStorage.getItem(STORAGE_KEY) || 0
    );

    if (Date.now() - lastShown < SEVEN_DAYS) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      localStorage.setItem(
        STORAGE_KEY,
        Date.now().toString()
      );
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 500);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
      clearTimeout(timer);
    };
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      if (!onSubscribe) {
        throw new Error("Newsletter service is not connected.");
      }

      await onSubscribe(email.trim());
      setSuccess(true);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-end justify-center
      bg-[#180D11]/70 p-0 backdrop-blur-md
      sm:items-center sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          setIsOpen(false);
        }
      }}
      role="presentation"
    >
      <style>{`
        @keyframes newsletterFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes newsletterUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes newsletterScale {
          from {
            opacity: 0;
            transform: scale(.96) translateY(12px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .newsletter-overlay {
          animation: newsletterFade .3s ease;
        }

        .newsletter-card {
          animation: newsletterUp .45s cubic-bezier(.2,.8,.2,1);
        }

        @media (min-width: 640px) {
          .newsletter-card {
            animation: newsletterScale .4s ease;
          }
        }

        .newsletter-input:focus {
          border-color: #9B562E;
          box-shadow: 0 4px 16px -8px rgba(68,29,40,.3);
        }

        @media (prefers-reduced-motion: reduce) {
          .newsletter-overlay,
          .newsletter-card {
            animation: none;
          }
        }
      `}</style>

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="newsletter-heading"
        className="newsletter-card relative flex max-h-[92dvh]
        w-full flex-col overflow-y-auto rounded-t-[24px]
        bg-[#F1DBC2] shadow-2xl
        sm:max-h-[90vh] sm:max-w-[790px] sm:rounded-2xl
        md:grid md:grid-cols-2 md:overflow-hidden"
        style={{
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        {/* Close */}
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Close newsletter"
          className="absolute right-4 top-4 z-30 flex h-9 w-9
          items-center justify-center rounded-full
          bg-[#F1DBC2]/80 text-[#441D28]
          transition hover:bg-[#441D28] hover:text-[#F1DBC2]"
        >
          <X size={17} />
        </button>

        {/* Mobile Header */}
        <div className="relative overflow-hidden bg-[#441D28]
        px-6 pb-7 pt-5 text-[#F1DBC2] md:hidden">

          <div className="mx-auto mb-5 h-1 w-9 rounded-full
          bg-[#F1DBC2]/30" />

          <div className="flex items-center gap-2">
            <Coffee size={17} className="text-[#E7B25A]" />

            <span className="text-[10px] uppercase
            tracking-[.25em]">
              Mickey's Café & Lounge
            </span>
          </div>

          <p className="mt-5 text-[10px] uppercase
          tracking-[.25em] text-[#E7B25A]">
            A little something special
          </p>

          <h2
            id="newsletter-heading"
            className="mt-2 max-w-[290px] text-[32px]
            leading-[1.08] tracking-tight"
            style={{ fontFamily: "'Larosa', serif" }}
          >
            Good Things Are Brewing.
          </h2>

          <div className="pointer-events-none absolute
          -bottom-16 -right-8 h-40 w-40 rounded-full
          border border-[#E7B25A]/20" />
        </div>

        {/* Desktop Editorial Panel */}
        <div className="relative hidden flex-col justify-between
        overflow-hidden bg-[#441D28] p-10 text-[#F1DBC2]
        md:flex lg:p-12">

          <div className="pointer-events-none absolute
          -bottom-24 -right-24 h-80 w-80 rounded-full
          border border-[#E7B25A]/20" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <Coffee className="text-[#E7B25A]" size={20} />

              <span className="text-[10px] uppercase
              tracking-[.25em]">
                Mickey's Café & Lounge
              </span>
            </div>

            <p className="mt-16 text-[10px] uppercase
            tracking-[.3em] text-[#E7B25A]">
              A little something special
            </p>

            <h2 className="mt-4 text-[48px] leading-[1.08]"
            style={{ fontFamily: "'Larosa', serif" }}>
              Good Things
              <br />
              Are Brewing.
            </h2>

            <p className="mt-5 max-w-[260px] text-sm
            leading-7 text-[#F1DBC2]/70"
            style={{ fontFamily: "'Gotham', sans-serif" }}>
              A little more Mickey's in your inbox.
              A little more joy in your everyday.
            </p>
          </div>

          <div className="relative z-10">
            <div className="mb-4 h-px w-12 bg-[#E7B25A]" />

            <p className="text-[9px] uppercase
            tracking-[.25em] text-[#F1DBC2]/60">
              Come As You Are. Stay Awhile.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="flex flex-col justify-center
        px-6 py-7 sm:px-10 sm:py-10 md:p-10 lg:p-12">

          {!success ? (
            <>
              <p className="text-[10px] font-semibold
              uppercase tracking-[.25em] text-[#9B562E]">
                Stay in the loop
              </p>

              <h3 className="mt-3 text-[27px] leading-tight
              text-[#441D28] sm:text-[32px] md:text-[34px]"
              style={{ fontFamily: "'Larosa', serif" }}>
                Your seat at our table.
              </h3>

              <p className="mt-3 text-[13px] leading-6
              text-[#441D28]/70"
              style={{ fontFamily: "'Gotham', sans-serif" }}>
                Seasonal favourites, special evenings,
                new experiences and little surprises.
                All the good things, delivered occasionally.
              </p>

              <form onSubmit={handleSubmit}
              className="mt-7 space-y-4">

                <label htmlFor="newsletter-email"
                className="block text-[10px] font-semibold
                uppercase tracking-[.18em] text-[#441D28]">
                  Your email address
                </label>

                <input
                  ref={inputRef}
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="newsletter-input h-12 w-full
                  border-b border-[#441D28]/25 bg-transparent
                  px-1 text-base text-[#441D28] outline-none
                  transition placeholder:text-[#441D28]/35"
                />

                {error && (
                  <p role="alert" className="text-xs text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-12 w-full items-center
                  justify-between bg-[#441D28] px-5
                  text-[10px] font-semibold uppercase
                  tracking-[.2em] text-[#F1DBC2]
                  transition hover:bg-[#9B562E]
                  active:scale-[.99] disabled:opacity-60"
                >
                  <span className="flex items-center gap-2">
                    {loading && (
                      <Loader2 size={14} className="animate-spin" />
                    )}
                    {loading ? "Joining..." : "Count Me In"}
                  </span>

                  <ArrowUpRight size={17}
                  className="transition-transform
                  group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </form>

              <p className="mt-4 text-center text-[10px]
              leading-5 text-[#441D28]/50">
                No noise, just good things.
                Unsubscribe anytime.
              </p>

              <button
                onClick={() => setIsOpen(false)}
                className="mt-3 self-center text-[10px]
                uppercase tracking-[.18em]
                text-[#441D28]/50 underline
                underline-offset-4 hover:text-[#9B562E]"
              >
                Maybe later
              </button>
            </>
          ) : (
            <div className="py-8 text-center">
              <CheckCircle2 size={42}
              className="mx-auto text-[#9B562E]" />

              <h3 className="mt-5 text-3xl text-[#441D28]"
              style={{ fontFamily: "'Larosa', serif" }}>
                You're on the list.
              </h3>

              <p className="mt-4 text-sm leading-7
              text-[#441D28]/70">
                Thanks for joining us.
                We can't wait to share a little more
                Mickey's with you.
              </p>

              <button
                onClick={() => setIsOpen(false)}
                className="mt-7 bg-[#441D28] px-7 py-3
                text-[10px] uppercase tracking-[.2em]
                text-[#F1DBC2] transition hover:bg-[#9B562E]"
              >
                Lovely, thank you
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
