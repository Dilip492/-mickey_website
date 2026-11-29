import { ArrowRight } from "lucide-react";
import image from "../assets/loyalty_card.png"

export default function RewardsSection() {
  return (
    <section className="bg-cream-100 px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        {/* LEFT — copy */}
        <div>
          <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.3em] text-terracotta">
            My Mickey's Rewards
          </p>

          <h2 className="max-w-xl font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
            Good things
            <br />
            <span className="italic text-terracotta">come back around.</span>
          </h2>

          <p className="mt-6 max-w-lg font-sans text-base leading-7 text-roast/60 md:text-lg">
            A more personal way to enjoy your favourites. Discover rewards
            and keep track of your eligible loyalty activity.
          </p>

          <div className="mt-8">
            <button className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 font-sans text-sm font-bold text-white transition hover:bg-terracotta-light focus:outline-none focus-visible:ring-4 focus-visible:ring-terracotta/25">
              Explore My Mickey's
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>

        {/* RIGHT — image */}
        <div className="relative">
          {/* soft decorative blob */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2.5rem] bg-terracotta/5 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-3xl border border-roast/10 bg-cream-50 shadow-[0_20px_50px_-25px_rgba(44,30,20,0.25)]">
            <img
              src={image}
              alt="My Mickey's Rewards"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}