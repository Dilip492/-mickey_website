
import { MapPin, Navigation, ExternalLink } from "lucide-react";

const ADDRESS =
  "495 King St. E, Unit 30, Kitchener, Ontario N2G 0E6, Canada";

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

const EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

export default function LocationMap() {
  return (
    <section className="w-full bg-cream-50 py-20 px-6">
      <div className="mx-auto">

        <div className="mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-copper-400">
            Find Us
          </span>

          <h2 className="font-serif text-4xl md:text-5xl text-plum-500 mt-3">
            Come Visit Mickey's
          </h2>

          <p className="text-plum-500/60 mt-3">
            We'd love to welcome you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 overflow-hidden rounded-xl">

          <div className="min-h-[350px] md:min-h-[450px]">
            <iframe
              title="Mickey's Cafe and Lounge Location"
              src={EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="bg-[#441D28] text-[#F1DBC2] p-8 md:p-12 flex flex-col justify-center">

            <MapPin className="w-7 h-7 text-[#E7B25A] mb-6" />

            <h3 className="font-serif text-3xl mb-4">
              Mickey's Café & Lounge
            </h3>

            <p className="text-[#F1DBC2]/70 leading-relaxed mb-8">
              495 King St. E, Unit 30,
              <br />
              Kitchener, Ontario N2G 0E6,
              <br />
              Canada
            </p>

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#E7B25A] text-[#441D28] px-6 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-[#F1DBC2] transition-colors w-fit"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
