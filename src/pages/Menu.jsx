
import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Coffee,
  Croissant,
  Sandwich,
  CakeSlice,
  Martini,
  Wine,
  Leaf,
  Utensils,
  CalendarDays,
  Gift,
  MapPin,
  ShoppingBag,
  Image,
  ChevronDown,
  FilterIcon,
  SlidersHorizontalIcon
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/footer";

import menuImg from "../assets/img12.jpg";
import menuImg1 from "../assets/img18.jpg";
import { useMenu } from "../hooks/useSquare";
import { useNavigate } from "react-router-dom";

const ALL = "all";
const FEATURED_COUNT = 8;



/* -------------------- Product Card -------------------- */

const MenuCardSkeleton = () => (
  <article className="group min-w-0 animate-pulse">
    {/* Image skeleton */}
    <div className="relative overflow-hidden bg-[#E7B25A]/10">
      <div className="aspect-[4/3] w-full bg-[#E8CDB3]" />

      {/* Arrow skeleton */}
      <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#D8B99D]" />
    </div>

    {/* Content skeleton */}
    <div className="pt-4">
      <div className="flex items-start justify-between gap-3">
        <div className="h-5 w-2/3 rounded bg-[#E8CDB3] sm:h-6" />
        <div className="h-4 w-12 shrink-0 rounded bg-[#E8CDB3]" />
      </div>

      <div className="mt-3 space-y-2">
        <div className="h-3 w-full rounded bg-[#E8CDB3]" />
        <div className="h-3 w-5/6 rounded bg-[#E8CDB3]" />
      </div>
    </div>
  </article>
);

function ProductCard({ item }) {

  const navigate = useNavigate();

  const handleOrderClick = () => {
    navigate(
      `/order-online?search=${encodeURIComponent(item.name)}`
    );
  }
  return (
    <article className="group min-w-0">
      <div className="relative   overflow-hidden bg-[#E7B25A]/10">
        {item.image !== " " ? (

          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

        ) : (
          <div className="relative aspect-[4/3] flex h-full w-full items-center justify-center overflow-hidden bg-[#E9D8C8]/10">

            {/* Shimmer animation */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Image placeholder */}
            <div className="relative flex flex-col items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-copper-cup)]/10">
                <Image
                  size={100}
                  strokeWidth={1.2}
                  className="text-[var(--color-copper-cup)]/50"
                />
              </div>

            </div>
          </div>
        )}

        <button
          onClick={handleOrderClick}
          aria-label={`Order ${item.name}`}
          aria-hidden="true"
          className="absolute bottom-3 right-3 cursor-pointer flex h-9 w-9 items-center justify-center rounded-full bg-[#E7B25A] text-[#441D28] transition-transform duration-300 group-hover:translate-x-0.5"
        >
          <ChevronRight size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-base leading-snug text-[#441D28] sm:text-lg">
            {item.name}
          </h3>

          <span className="shrink-0 pt-0.5 text-sm font-semibold text-[#441D28]/70">
            ${item.price}
          </span>
        </div>

        <p className="mt-2 text-xs leading-6 text-[#441D28]/60 sm:text-sm">
          {item.description}
        </p>
      </div>
    </article>
  );
}

/* -------------------- Quick Links -------------------- */

function QuickLinks() {
  const links = [
    {
      title: "Order Online",
      description: "Your favourites, made easy.",
      href: "/order-online",
      label: "Order now",
      Icon: ShoppingBag,
    },
    {
      title: "Events & Catering",
      description: "Gather for something special.",
      href: "/catering",
      label: "Learn more",
      Icon: CalendarDays,
    },
    {
      title: "My Mickey’s",
      description: "Discover your rewards.",
      href: "/my-mickeys",
      label: "Explore rewards",
      Icon: Gift,
    },
    {
      title: "Find Us",
      description: "Plan your next visit.",
      href: "/contact",
      label: "Get directions",
      Icon: MapPin,
    },
  ];

  return (
    <section className="border-y border-[#441D28]/10 bg-[#F1DBC2] px-5 py-12 sm:px-8 md:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-9 md:grid-cols-4">
        {links.map(({ title, description, href, label, Icon }, index) => (
          <a
            key={title}
            href={href}
            className={`group px-3 text-center transition-colors sm:px-6 ${index % 2 === 1 ? "border-l border-[#441D28]/10" : ""
              } md:border-l md:border-[#441D28]/10 md:first:border-l-0`}
          >
            <Icon
              size={22}
              strokeWidth={1.4}
              className="mx-auto text-[#9B562E] transition group-hover:text-[#441D28]"
            />

            <h3 className="mt-3 font-serif text-lg text-[#441D28] sm:text-xl">
              {title}
            </h3>

            <p className="mt-2 text-xs leading-5 text-[#441D28]/60">
              {description}
            </p>

            <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#9B562E] group-hover:text-[#441D28]">
              {label}
              <ArrowRight size={13} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* -------------------- Subcategory Dropdown -------------------- */

function SubcategoryDropdown({
  subcategories,
  activeSubcategory,
  onChange,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const activeLabel =
    activeSubcategory === ALL
      ? "All Items"
      : subcategories.find((s) => s.id === activeSubcategory)?.name || "All Items";

  // Close on outside click
  useEffect(() => {
    if (!open) return;

    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const select = (id) => {
    onChange(id);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-full border border-[#441D28]/20 bg-transparent px-5 py-2 text-xs text-[#441D28] transition hover:bg-[#441D28]/5 focus:border-[#441D28] focus:outline-none"
      >
        {activeLabel}
        <ChevronDown
          size={14}
          strokeWidth={1.8}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 z-20 mt-2 w-[200px] overflow-hidden rounded-xl border border-[#441D28]/15 bg-[#FBF6EF] shadow-lg"
        >
          <button
            type="button"
            role="option"
            aria-selected={activeSubcategory === ALL}
            onClick={() => select(ALL)}
            className={`block w-full px-4 py-2.5 text-left text-xs transition ${activeSubcategory === ALL
              ? "bg-[#441D28] text-[#F1DBC2]"
              : "text-[#441D28] hover:bg-[#441D28]/5"
              }`}
          >
            All
          </button>

          {subcategories.map((subcategory) => (
            <button
              key={subcategory.id}
              type="button"
              role="option"
              aria-selected={activeSubcategory === subcategory.id}
              onClick={() => select(subcategory.id)}
              className={`block w-full px-4 py-2.5 text-left text-xs transition ${activeSubcategory === subcategory.id
                ? "bg-[#441D28] text-[#F1DBC2]"
                : "text-[#441D28] hover:bg-[#441D28]/5"
                }`}
            >
              {subcategory.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------- Page -------------------- */

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [showAll, setShowAll] = useState(false);
  const [activeSubcategory, setActiveSubcategory] = useState(ALL);


  const { data: menu, isLoading, error } = useMenu();





  // const { data: category } = useCategory();

  // const { data: items, isLoading } = useItems();





  const squareCategories = menu?.data?.categories || [];
  const squareItems = menu?.data?.items || [];

  // Find the root category (Mickey's Menu)
  const rootCategory = squareCategories.find(
    (category) => category.is_top_level
  );

  // Direct children of the root category
  const parentCategories = squareCategories
    .filter(
      (category) =>
        category.parent_category_id === rootCategory?.id
    )
    .sort((a, b) => a.ordinal - b.ordinal);

  // Category lookup
  const categoryMap = new Map(
    squareCategories.map((category) => [
      category.id,
      category,
    ])
  );

  // Convert Square items into your existing menu format
  const menuItems = squareItems.map((item) => {
    const categoryIds = [
      ...(item.categories || []).map((cat) => cat.id),
      ...(item.category_id ? [item.category_id] : []),
    ];

    const uniqueCategoryIds = [...new Set(categoryIds)];

    const matchedCategories = uniqueCategoryIds
      .map((id) => categoryMap.get(id))
      .filter(Boolean);

    return {
      id: item.id,
      name: item.name,
      description:
        item.description || "Discover this menu favourite.",
      price: item.price,
      categoryIds: uniqueCategoryIds,
      categoryNames: matchedCategories.map(
        (category) => category.name
      ),
      currency: item.currency || "CAD",
      category: matchedCategories[0]
        ? matchedCategories[0].name
          .toLowerCase()
          .replace(/\s+/g, "-")
        : ALL,
      categoryName: matchedCategories[0]?.name || "Other",
      image:
        item.image_url ||
        item.image ||
        item.imageUrl ||
        " ",
      modifiers: item.modifiers || [],
    };
  });

  // Get all child category IDs recursively
  const getDescendantCategoryIds = (parentId) => {
    const children = squareCategories.filter(
      (category) =>
        category.parent_category_id === parentId
    );

    return children.flatMap((child) => [
      child.id,
      ...getDescendantCategoryIds(child.id),
    ]);
  };

  // Get items assigned to a category or its descendants
  const getCategoryItems = (categoryId) => {
    const allowedIds = [
      categoryId,
      ...getDescendantCategoryIds(categoryId),
    ];

    return menuItems.filter((item) =>
      item.categoryIds.some((id) => allowedIds.includes(id))
    );
  };

  // Show only parent categories that contain items
  const categories = [
    {
      id: ALL,
      name: "All",
      slug: ALL,
      Icon: Utensils,
    },
    ...parentCategories
      .filter(
        (category) =>
          getCategoryItems(category.id).length > 0
      )
      .map((category) => ({
        id: category.id,
        name: category.name,
        slug: category.name
          .toLowerCase()
          .replace(/\s+/g, "-"),
        Icon: Utensils,
        image: category.image_url,
      })),
  ];

  // Get visible subcategories of selected parent
  const subcategories =
    activeCategory !== ALL
      ? squareCategories
        .filter(
          (category) =>
            category.parent_category_id === activeCategory &&
            getCategoryItems(category.id).length > 0
        )
        .sort((a, b) => a.ordinal - b.ordinal)
      : [];

  // Filter products
  const filteredItems =
    activeCategory === ALL
      ? menuItems
      : activeSubcategory !== ALL
        ? getCategoryItems(activeSubcategory)
        : getCategoryItems(activeCategory);

  // Show only four items initially in All category
  const visibleItems =
    activeCategory === ALL && !showAll
      ? filteredItems.slice(0, FEATURED_COUNT)
      : filteredItems;

  const activeCategoryName =
    categories.find(
      (category) => category.id === activeCategory
    )?.name || "Whatever the moment calls for.";

  const canToggleShowAll =
    activeCategory === ALL &&
    filteredItems.length > FEATURED_COUNT;

  // Change parent category
  function changeCategory(categoryId) {
    setActiveCategory(categoryId);
    setActiveSubcategory(ALL);
    setShowAll(false);
  }

  // Change subcategory
  function changeSubcategory(categoryId) {
    setActiveSubcategory(categoryId);
    setShowAll(false);
  }



  function discoverDesserts() {
    const dessertCategory = squareCategories.find(
      (category) =>
        category.name.toLowerCase().includes("dessert") &&
        category.id !== rootCategory?.id &&
        getCategoryItems(category.id).length > 0
    );

    if (!dessertCategory) return;

    const isParent = parentCategories.some(
      (category) => category.id === dessertCategory.id
    );

    if (isParent) {
      setActiveCategory(dessertCategory.id);
      setActiveSubcategory(ALL);
    } else {
      const parent = parentCategories.find(
        (category) =>
          getDescendantCategoryIds(category.id).includes(
            dessertCategory.id
          )
      );

      if (!parent) return;

      setActiveCategory(parent.id);
      setActiveSubcategory(dessertCategory.id);
    }

    setShowAll(true);
    jumpToMenu();
  }

  return (
    <>
      <Header />

      <main className="bg-[#F1DBC2] text-[#441D28]">
        {/* ===== HERO ===== */}
        <section className="overflow-hidden bg-[#441D28] text-[#F1DBC2]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 md:gap-14 md:px-12 md:py-16 lg:py-24">
            <div>
              <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E7B25A] sm:text-xs">
                <span className="h-px w-8 bg-[#E7B25A]" />
                Our Menu
              </p>

              <h1 className="mt-5 max-w-xl font-serif text-5xl leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                Something for
                <span className="mt-1 block text-[#E7B25A]">
                  Every Occasion
                </span>
              </h1>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#F1DBC2]/80 sm:text-base">
                Explore carefully crafted coffee and espresso, tea and matcha,
                fresh bakery favourites, satisfying food, desserts and drinks.
              </p>

              <p className="mt-3 max-w-md text-sm leading-7 text-[#F1DBC2]/70 sm:text-base">
                Find something for a quick stop, a leisurely catch-up or an
                evening out.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-3 border-b border-[#E7B25A] pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F1DBC2] transition hover:gap-5 hover:text-[#E7B25A]"
                >
                  Browse the Menu
                  <ArrowRight size={16} />
                </a>

                <a
                  href="/order-online"
                  className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F1DBC2]/70 transition hover:text-[#E7B25A]"
                >
                  Order online
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="relative">
              <span className="absolute -right-3 -top-3 z-10 hidden h-20 w-20 flex-col items-center justify-center rounded-full bg-[#E7B25A] text-center text-[9px] font-bold uppercase leading-4 tracking-wider text-[#441D28] sm:flex">
                Made for
                <br />
                your moments
              </span>

              <img
                src={menuImg}
                alt="Coffee at Mickey’s Café & Lounge"
                className="aspect-[5/4] w-full object-cover"
              />

              <p className="mt-3 text-right text-[9px] uppercase tracking-[0.18em] text-[#F1DBC2]/60">
                Coffee · Food · Good company
              </p>
            </div>
          </div>
        </section>

        {/* ===== CATEGORY FILTERS ===== */}
        <section
          id="menu"
          className="scroll-mt-24  border-b border-[#441D28]/10 bg-[#F1DBC2]"
        >
          <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8 md:px-12 md:py-7">
            <div className="flex gap-3 scrollbar-hide overflow-x-auto pb-2">
              {categories.map(({ id, name, slug, Icon, image }) => {
                const isActive = activeCategory === id;


                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => changeCategory(id)}
                    aria-pressed={isActive}
                    className={`flex min-w-[105px] shrink-0 flex-col items-center gap-2 border-b-2 px-3 py-2 text-center transition ${isActive
                      ? "border-[#E7B25A] text-[#441D28]"
                      : "border-transparent text-[#441D28]/60 hover:text-[#9B562E]"
                      }`}
                  >
                    {/* <Icon
                      size={20}
                      strokeWidth={1.35}
                      className="text-[#9B562E]"
                    /> */}

                    <div className="flex h-16 w-16 items-center justify-center overflow-hidden   sm:h-[76px] sm:w-[76px]">
                      {image ? (
                        <img
                          src={image}
                          alt={name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            e.currentTarget.nextElementSibling.style.display = "flex";
                          }}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : null}

                      <div
                        className="hidden h-full w-full items-center justify-center text-[#9B562E]"
                        style={{ display: image ? "none" : "flex" }}
                      >
                        <Utensils size={25} strokeWidth={1.4} />
                      </div>
                    </div>

                    <span className="max-w-[125px] text-[10px] leading-4 sm:text-xs">
                      {name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>


        {/* ===== SUBCATEGORY FILTERS ===== */}
        <section className="border-[#441D28]/10 bg-[#F1DBC2]">
          {activeCategory !== ALL && subcategories.length > 0 && (
            <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8 md:px-12">
              <div className="flex justify-end">

                <SubcategoryDropdown
                  subcategories={subcategories}
                  activeSubcategory={activeSubcategory}
                  onChange={changeSubcategory}
                />
              </div>
            </div>
          )}
        </section>

        {/* ===== MENU GRID ===== */}
        <section className="px-5 py-12 sm:px-8 md:px-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9B562E] sm:text-xs">
                  Made with love
                </p>

                <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
                  {activeSubcategory !== ALL
                    ? squareCategories.find(
                      (cat) => cat.id === activeSubcategory
                    )?.name
                    : activeCategory === ALL
                      ? "Whatever the moment calls for."
                      : activeCategoryName}
                </h2>
              </div>


            </div>

            {isLoading ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-7 sm:gap-y-11 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <MenuCardSkeleton key={index} />
                ))}
              </div>
            ) : visibleItems.length ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-7 sm:gap-y-11 lg:grid-cols-4">
                {visibleItems.map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <p className="py-12 text-center text-sm text-[#441D28]/60">
                Nothing listed in this category yet. Check back soon.
              </p>
            )}

            {canToggleShowAll && (
              <div className="mt-12 flex justify-center border-t border-[#441D28]/10 pt-7">
                <button
                  type="button"
                  onClick={() => setShowAll((value) => !value)}
                  className="inline-flex min-h-12 items-center gap-3 bg-[#9B562E] px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F1DBC2] transition hover:bg-[#441D28]"
                >
                  {showAll ? "Show featured favourites" : "Browse the Menu"}
                  <ArrowUpRight size={15} />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ===== SEASONAL FEATURE ===== */}
        <section className="bg-[#FBF6EF] px-5 py-12 sm:px-8 md:px-12 md:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className="order-2 md:order-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9B562E] sm:text-xs">
                Seasonal Special
              </p>

              <h2 className="mt-4 max-w-lg font-serif text-4xl leading-tight sm:text-5xl">
                A little sweetness in every season.
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#441D28]/70">
                Discover fresh seasonal flavours and special treats selected
                for your next visit.
              </p>

              <button
                type="button"
                onClick={discoverDesserts}
                className="mt-6 inline-flex items-center gap-3 border-b border-[#9B562E] pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#9B562E] transition hover:gap-5 hover:text-[#441D28]"
              >
                Discover desserts
                <ArrowRight size={15} />
              </button>
            </div>

            <img
              src={menuImg1}
              alt="Seasonal dessert selection"
              loading="lazy"
              className="order-1 aspect-[5/3] w-full object-cover md:order-2"
            />
          </div>
        </section>

        {/* ===== QUICK LINKS ===== */}
        <QuickLinks />
      </main>

      <Footer />
    </>
  );
}
