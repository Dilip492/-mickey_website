import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export default function GalleryGrid({ items }) {
  const [active, setActive] = useState(null);

  return (
    <>
      <div className="grid grid-cols-2 auto-rows-[120px] gap-3 sm:auto-rows-[160px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[180px]">
        {items.map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
            onClick={() => setActive(item)}
            className={`group relative overflow-hidden rounded-2xl bg-cream-100 text-left shadow-[0_8px_24px_-12px_rgba(42,20,13,0.25)] transition-shadow duration-300 hover:shadow-[0_16px_40px_-16px_rgba(42,20,13,0.4)] ${item.tall
                ? "row-span-2"
                : i % 5 === 0
                  ? "row-span-2"
                  : "row-span-1"
              }`}
          >
            <img
              src={`${API_URL}/${item.image}`}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-roast/80 via-roast/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Caption on hover */}
            <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {/* <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-mellow">
          {item.gallery_category?.name || "Uncategorized"}
        </p> */}
              <p className="mt-0.5 font-serif text-sm font-medium leading-snug text-cream-50">
                {item.title}
              </p>
            </div>
          </motion.button>
        ))}
      </div>


    </>
  );
}