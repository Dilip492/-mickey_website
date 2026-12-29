import { useState, useMemo, useRef, useEffect } from "react";
import {
    ShoppingBag,
    Plus,
    Minus,
    X,
    Search,
    Coffee,
    UtensilsCrossed,
    Cake,
    Wine,
    ArrowRight,
    Trash2,
    Clock,
    MapPin,
    Utensils,
    CakeSlice,
    ArrowLeft,
    ChevronDown,

    CheckCircle2,
    ShoppingBagIcon,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/footer";
import { useCheckout, useCheckoutPay, useMenu } from "../hooks/useSquare";
import Checkout from "./Checkout";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";



const ProductSkeleton = () => (
    <article className="flex animate-pulse flex-col overflow-hidden rounded-2xl border border-[#9B562E]/15 bg-[#FAEBDD]">

        {/* Image skeleton */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#E8CDB3] sm:aspect-[4/3]">
            <div className="absolute left-2.5 top-2.5 h-5 w-16 rounded-full bg-[#D8B99D] sm:left-3 sm:top-3" />
        </div>

        {/* Content skeleton */}
        <div className="flex flex-1 flex-col p-3.5 sm:p-4">

            <div className="flex items-start justify-between gap-2 sm:gap-3">
                <div className="h-5 w-2/3 rounded bg-[#E8CDB3] sm:h-6" />
                <div className="h-4 w-12 shrink-0 rounded bg-[#E8CDB3] sm:h-5" />
            </div>

            <div className="mt-3 flex-1 space-y-2">
                <div className="h-3 w-full rounded bg-[#E8CDB3]" />
                <div className="h-3 w-5/6 rounded bg-[#E8CDB3]" />
            </div>

            <div className="mt-3.5 h-10 w-full rounded-full bg-[#D8B99D] sm:mt-4" />
        </div>
    </article>
);


const All = "all"


/* -------------------- Subcategory Dropdown -------------------- */

function SubcategoryDropdown({
    subcategories,
    activeSubcategory,
    onChange,
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    const activeLabel =
        activeSubcategory === "all"
            ? "All Items"
            : subcategories.find((s) => s.id === activeSubcategory)?.name || "All";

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
                className="inline-flex mt-1 items-center gap-2 rounded-full border border-[#441D28]/20 bg-transparent px-5 py-2 text-xs text-[#441D28] transition hover:bg-[#441D28]/5 focus:border-[#441D28] focus:outline-none"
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
                        aria-selected={activeSubcategory === All}
                        onClick={() => select(All)}
                        className={`block w-full px-4 py-2.5 text-left text-xs transition ${activeSubcategory === All
                            ? "bg-[#441D28] text-[#F1DBC2]"
                            : "text-[#441D28] hover:bg-[#441D28]/5"
                            }`}
                    >
                        All Items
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


export default function OrderOnline() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [activeSubcategory, setActiveSubcategory] = useState("all");
    // const [searchQuery, setSearchQuery] = useState("");

    const [searchParams, setSearchParams] = useSearchParams();

    const [toast, setToast] = useState(null);

    const searchQuery = searchParams.get("search") || "";

    const searchTerms = searchQuery
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean);

    const handleSearchChange = (value) => {
        setSearchParams((prev) => {
            const params = new URLSearchParams(prev);

            if (value.trim()) {
                params.set("search", value);
            } else {
                params.delete("search");
            }

            return params;
        });

        setActiveCategory("all");
    };

    // console.log("params", searchParams.get("search"));


    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem("mickeys_cart");
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Error loading cart:", error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("mickeys_cart", JSON.stringify(cart));
    }, [cart]);

    const [checkoutOpen, setCheckoutOpen] = useState(false);

    const { mutateAsync: checkoutAsync, isPending: isCheckoutPending, } = useCheckout();
    const { mutateAsync: checkoutPayAsync, isPending: isPaymentPending, } = useCheckoutPay();



    // Unique id for each cart line (item + modifiers combination)
    const makeCartLineId = (item) => {
        const variationKey = item.variationId || "default";
        const modKey = (item.selectedModifiers || [])
            .map((m) => m.id)
            .sort()
            .join("-");

        return `${item.id}::${variationKey}::${modKey}`;
    };


    const handlePayment = async (paymentData) => {
        try {
            const points = Number(paymentData.redeem_points || 0);

            // STEP 1: Initiate checkout
            const checkoutData = {
                name: paymentData.name,
                email: paymentData.email,
                phone: paymentData.phone,

                items: cart.map((item) => ({
                    item_id: item.id,
                    catalog_object_id: item.variationId,              // was item_id
                    // keep if backend uses it
                    variation_name: item.variationName || null,
                    name: item.name,
                    price: Number(item.basePrice ?? item.price),
                    quantity: Number(item.quantity),
                    note: item.note || null,                 // add if you have notes
                    modifiers: (item.selectedModifiers || []).map((mod) => ({
                        id: mod.id,
                        name: mod.name,
                        price: Number(mod.price),
                    })),
                })),

                redeem_points: points,
            };

            console.log("=== CHECKOUT INITIATE PAYLOAD ===");
            console.log(JSON.stringify(checkoutData, null, 2));
            const response = await checkoutAsync(checkoutData);

            const initiatedData = response?.data;

            if (
                !initiatedData?.user_id ||
                !initiatedData?.order_id ||
                !initiatedData?.customer_id
            ) {
                throw new Error("Unable to create your order.");
            }

            // STEP 2: Calculate discounted amount
            const originalAmount = Number(
                initiatedData.amount_in_smallest_unit
            );

            const discountInCents = Number(
                initiatedData.loyalty_discount_in_smallest_unit || 0
            );

            const finalAmount = originalAmount - discountInCents;

            if (
                !Number.isSafeInteger(originalAmount) ||
                !Number.isSafeInteger(discountInCents) ||
                finalAmount < 0
            ) {
                throw new Error("Invalid checkout amount.");
            }

            // console.log("Original Amount:", originalAmount);
            // console.log("Loyalty Discount:", discountInCents);
            // console.log("Final Amount:", finalAmount);

            // STEP 3: Process payment and loyalty redemption
            // Backend handles payment, points deduction and order completion.

            if (finalAmount === 0) {
                throw new Error(
                    "Your loyalty points cover the full order amount. Please try another payment option."
                );
            }

            const paymentPayload = {
                source_id: paymentData.sourceId.token,

                order_id: initiatedData.order_id,
                customer_id: initiatedData.customer_id,
                user_id: initiatedData.user_id,

                // Informational only: backend must calculate the
                // authoritative amount independently.
                amount_in_cents: finalAmount,

                currency: initiatedData.currency,
                redeem_points: points,

                items: checkoutData.items,
            };

            const paymentResponse = await checkoutPayAsync(paymentPayload);

            console.log("Payment and Order Response:", paymentResponse);

            // Clear cart only after backend confirms success
            setCart([]);
            localStorage.removeItem("mickeys_cart");

            return paymentResponse;

        } catch (error) {
            console.error(
                "Order/payment failed:",
                error.response?.data || error.message
            );

            throw error;
        }
    };


    const [cartOpen, setCartOpen] = useState(false);
    const [orderType, setOrderType] = useState("pickup");
    const [selectedVariations, setSelectedVariations] = useState({});


    // Fetch Square catalog
    // const {
    //     data: catalog,
    //     isLoading,
    //     isError,
    // } = useCatalog();


    // const { data: category } = useCategory();
    // const { data: items, isLoading, isError } = useItems();
    const { data: menu, isLoading, isError } = useMenu();

    const squareCategories = menu?.data?.categories || [];
    const squareItems = menu?.data?.items || [];
    const squareModifiers = menu?.data?.modifiers || [];

    // Category icons
    const categoryIcons = {
        food: Utensils,
        beverage: Coffee,
        dessert: CakeSlice,
    };

    // Category lookup
    const categoryMap = new Map(
        squareCategories.map((category) => [
            category.id,
            category,
        ])
    );

    // Find Square root category (Mickey's Menu)
    const rootCategory = squareCategories.find(
        (category) => category.is_top_level
    );

    // Get all descendant category IDs recursively
    const getDescendantCategoryIds = (parentId) => {
        const children = squareCategories.filter(
            (category) => category.parent_category_id === parentId
        );

        return children.flatMap((child) => [
            child.id,
            ...getDescendantCategoryIds(child.id),
        ]);
    };

    // ----------------------------------
    // 1. MAP SQUARE ITEMS FIRST
    // ----------------------------------

    const MENU_ITEMS = squareItems.map((item) => {

        const categoryIds = [
            ...(item.categories || []).map((cat) =>
                typeof cat === "string" ? cat : cat.id
            ),
            ...(item.category_id ? [item.category_id] : []),
        ];

        const uniqueCategoryIds = [
            ...new Set(categoryIds.filter(Boolean)),
        ];

        const matchedCategories = uniqueCategoryIds
            .map((id) => categoryMap.get(id))
            .filter(Boolean);

        // Map variations
        const variations = (item.variations || []).map((variation) => ({
            id: variation.id,
            name:
                variation.name ||
                variation.item_variation_data?.name ||
                "Standard",
            price:
                variation.price !== undefined && variation.price !== null
                    ? Number(variation.price)
                    : variation.price_money?.amount != null
                        ? Number(variation.price_money.amount) / 100
                        : Number(item.price) || 0,
        }));

        return {
            id: item.id,
            name: item.name,
            description:
                item.description || "Discover this menu favourite.",

            price: Number(item.price) || 0,
            currency: item.currency || "CAD",

            categoryIds: uniqueCategoryIds,

            categoryNames: matchedCategories.map(
                (category) => category.name
            ),

            categoryId: uniqueCategoryIds[0] || null,
            category: matchedCategories[0]?.name || "Other",

            image:
                item.image_url ||
                item.image ||
                item.imageUrl ||
                "",

            tags: item.tags || [],

            // Preserve existing modifier data
            modifier_list_ids: item.modifier_list_ids || [],

            // Preserve existing variation data
            variations,
        };
    });

    // ----------------------------------
    // 2. CATEGORY ITEM HELPER
    // ----------------------------------

    const getCategoryItems = (categoryId) => {
        const allowedIds = [
            categoryId,
            ...getDescendantCategoryIds(categoryId),
        ];

        return MENU_ITEMS.filter((item) =>
            item.categoryIds.some((id) => allowedIds.includes(id))
        );
    };

    // ----------------------------------
    // 3. MAIN CATEGORIES
    // ----------------------------------

    const parentCategories = squareCategories
        .filter(
            (category) =>
                category.parent_category_id === rootCategory?.id
        )
        .sort((a, b) => (a.ordinal || 0) - (b.ordinal || 0));

    const CATEGORIES = [
        {
            id: "all",
            label: "All",
            icon: Utensils,
        },

        ...parentCategories
            .filter(
                (category) =>
                    getCategoryItems(category.id).length > 0
            )
            .map((category) => ({
                id: category.id,
                label: category.name,
                icon:
                    categoryIcons[category.name.toLowerCase()] ||
                    Utensils,
            })),
    ];

    // ----------------------------------
    // 4. SUBCATEGORIES
    // ----------------------------------

    const SUBCATEGORIES =
        activeCategory !== "all"
            ? squareCategories
                .filter(
                    (category) =>
                        category.parent_category_id === activeCategory &&
                        getCategoryItems(category.id).length > 0
                )
                .sort((a, b) => (a.ordinal || 0) - (b.ordinal || 0))
            : [];

    // ----------------------------------
    // 5. MODIFIER LOOKUP
    // ----------------------------------

    const modifierMap = new Map(
        squareModifiers.map((modifier) => [
            modifier.id,
            modifier,
        ])
    );

    // ----------------------------------
    // 6. FILTER ITEMS
    // ----------------------------------

    const filteredItems = MENU_ITEMS.filter((item) => {

        // Category filtering
        const matchesCategory =
            activeCategory === "all"
                ? true
                : activeSubcategory !== "all"
                    ? getCategoryItems(activeSubcategory).some(
                        (categoryItem) => categoryItem.id === item.id
                    )
                    : getCategoryItems(activeCategory).some(
                        (categoryItem) => categoryItem.id === item.id
                    );

        // Search filtering
        const query = searchQuery.toLowerCase().trim();

        const matchesSearch =
            searchTerms.length > 0
                ? searchTerms.some((term) =>
                    item.name?.toLowerCase().includes(term.toLowerCase()) ||
                    item.description?.toLowerCase().includes(term.toLowerCase())
                )
                : !query ||
                item.name?.toLowerCase().includes(query) ||
                item.description?.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });
    // ---------------------------------------------------------------------
    // Cart helpers (updated for modifier lines)
    // ---------------------------------------------------------------------
    const addToCart = (item) => {
        const lineId = makeCartLineId(item);

        setCart((prev) => {
            const existing = prev.find(
                (c) => c.cartLineId === lineId
            );

            if (existing) {
                return prev.map((c) =>
                    c.cartLineId === lineId
                        ? { ...c, quantity: c.quantity + 1 }
                        : c
                );
            }

            return [
                ...prev,
                {
                    ...item,
                    selectedModifiers: [],
                    cartLineId: lineId,
                    quantity: 1,
                },
            ];
        });

        setToast({
            id: Date.now(),
            name: item.name,
            image: item.image,
        });

        setTimeout(() => {
            setToast(null);
        }, 2500);
    };

    const removeFromCart = (lineId) => {
        setCart((prev) => prev.filter((c) => c.cartLineId !== lineId));
    };

    const updateQuantity = (lineId, delta) => {
        setCart((prev) =>
            prev
                .map((c) =>
                    c.cartLineId === lineId
                        ? { ...c, quantity: Math.max(0, c.quantity + delta) }
                        : c
                )
                .filter((c) => c.quantity > 0)
        );
    };

    const decreaseProductQuantity = (productId) => {
        setCart((prev) => {
            const index = prev.findLastIndex(
                (item) => item.id === productId
            );

            if (index === -1) return prev;

            return prev
                .map((item, i) =>
                    i === index
                        ? {
                            ...item,
                            quantity: Math.max(
                                0,
                                Number(item.quantity || 0) - 1
                            ),
                        }
                        : item
                )
                .filter((item) => item.quantity > 0);
        });
    };

    // Total quantity for a base menu item (sums all customized lines)
    const getQuantity = (id) => {
        return cart
            .filter((c) => c.id === id)
            .reduce((sum, c) => sum + c.quantity, 0);
    };

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const deliveryFee = orderType === "delivery" ? 3.5 : 0;
    const total = subtotal + deliveryFee;
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const updateCartModifier = (cartLineId, group, option) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.cartLineId !== cartLineId) return item;

                const currentModifiers = item.selectedModifiers || [];

                const alreadySelected = currentModifiers.some(
                    (mod) => mod.id === option.id
                );

                let updatedModifiers;

                if (group.selection_type === "SINGLE") {
                    updatedModifiers = [
                        ...currentModifiers.filter(
                            (mod) => mod.groupId !== group.id
                        ),
                        ...(alreadySelected
                            ? []
                            : [{
                                groupId: group.id,
                                groupName: group.name,
                                id: option.id,
                                name: option.name,
                                price: Number(
                                    option.price ??
                                    option.price_money?.amount ??
                                    option.amount ??
                                    0
                                ),
                            }]),
                    ];
                } else {
                    updatedModifiers = alreadySelected
                        ? currentModifiers.filter(
                            (mod) => mod.id !== option.id
                        )
                        : [
                            ...currentModifiers,
                            {
                                groupId: group.id,
                                groupName: group.name,
                                id: option.id,
                                name: option.name,
                                price: Number(
                                    option.price ??
                                    option.price_money?.amount ??
                                    option.amount ??
                                    0
                                ),
                            },
                        ];
                }

                const modifierTotal = updatedModifiers.reduce(
                    (sum, mod) => sum + mod.price,
                    0
                );

                return {
                    ...item,
                    selectedModifiers: updatedModifiers,
                    price: Number(item.basePrice ?? item.price) + modifierTotal,
                    basePrice: Number(item.basePrice ?? item.price),
                };
            })
        );
    };


    const getSelectedVariation = (item) => {
        const variations = item.variations || [];

        if (variations.length === 0) return null;

        const selectedId =
            selectedVariations[item.id] || variations[0].id;

        return (
            variations.find((variation) => variation.id === selectedId) ||
            variations[0]
        );
    };

    // ---------------------------------------------------------------------
    // Modifier helpers
    // ---------------------------------------------------------------------
    // Find the modifier groups assigned to a particular item


    const getItemModifierGroups = (item) => {
        const assignedIds = item?.modifier_list_ids || [];

        if (!assignedIds.length) return [];

        // Return only modifier groups assigned to this item
        return assignedIds
            .map((id) =>
                squareModifiers.find((group) => group.id === id)
            )
            .filter(Boolean);
    };

    const handleCategoryChange = (categoryId) => {
        setActiveCategory(categoryId);
        setActiveSubcategory("all");

        // Clear search when switching categories
        setSearchParams("");

        if (searchParams.get("search")) {
            setSearchParams((prev) => {
                const params = new URLSearchParams(prev);
                params.delete("search");
                return params;
            });
        }
    };

    const handleSubcategoryChange = (categoryId) => {
        setActiveSubcategory(categoryId);
    };





    return (
        <main className="min-h-screen bg-[var(--color-theme-cream)] text-[var(--color-dusty-plumb)]">
            <Header />

            {/* ===== HERO ===== */}
            <section className="border-b border-[var(--color-copper-cup)]/10 px-4 py-10 sm:px-6 sm:py-14 md:px-8 md:py-16 lg:px-12 lg:py-20">
                <div className="mx-auto max-w-7xl">
                    <p className="mb-3 font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-copper-cup)]">
                        Order online
                    </p>
                    <h1 className="max-w-3xl font-serif text-3xl leading-[1.05] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                        Your favourites,
                        <br />
                        <span className="text-[var(--color-copper-cup)]">
                            ready when you are.
                        </span>
                    </h1>
                    <p className="mt-4 max-w-xl font-sans text-sm leading-6 text-[var(--color-dusty-plumb)]/65 sm:mt-5 sm:leading-7 md:text-base">
                        Browse the menu, build your order, and pick it up — or have it
                        delivered to your door.
                    </p>
                </div>
            </section>

            {/* ===== MAIN CONTENT ===== */}
            <section className="px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-12 lg:py-14">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_360px] lg:gap-10 xl:grid-cols-[1fr_380px] xl:gap-12">

                    {/* ===== LEFT: Menu ===== */}
                    <div className="min-w-0">
                        {/* Search + category filters — sticky on all sizes */}
                        <div className="sticky top-0 z-20 -mx-4 mb-6 border-b border-[var(--color-copper-cup)]/10 bg-[var(--color-theme-cream)]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 md:-mx-8 md:px-8 lg:-mx-0 lg:border-b-0 lg:px-0 lg:py-0 lg:backdrop-blur-0">
                            {/* Search */}
                            <div className="relative">
                                <Search
                                    size={16}
                                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-dusty-plumb)]/40 sm:left-4"
                                />
                                <input
                                    type="text"
                                    placeholder="Search the menu…"
                                    value={searchQuery}
                                    onChange={(e) => handleSearchChange(e.target.value)}
                                    className="w-full rounded-full border border-[var(--color-copper-cup)]/20 bg-[var(--color-theme-cream)]/40 py-2.5 pl-10 pr-4 font-sans text-sm text-[var(--color-dusty-plumb)] placeholder:text-[var(--color-dusty-plumb)]/35 transition-colors duration-200 focus:border-[var(--color-copper-cup)] focus:outline-none focus:ring-4 focus:ring-[var(--color-copper-cup)]/10 sm:py-3 sm:pl-11"
                                />
                            </div>

                            {/* Categories — horizontal scroll */}
                            <div className="-mx-1 mt-2.5 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-hide sm:mt-3">
                                {CATEGORIES.map(({ id, label, icon: Icon }) => (
                                    <button
                                        key={id}
                                        type="button"
                                        onClick={() => handleCategoryChange(id)}
                                        aria-pressed={activeCategory === id}
                                        className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-sans text-[11px] font-bold uppercase tracking-wider transition-all duration-200 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs ${activeCategory === id
                                            ? "bg-[var(--color-copper-cup)] text-[var(--color-theme-cream)]"
                                            : "border border-[var(--color-copper-cup)]/20 text-[var(--color-dusty-plumb)]/70 hover:border-[var(--color-copper-cup)]/50 hover:text-[var(--color-dusty-plumb)]"
                                            }`}
                                    >
                                        <Icon size={12} />
                                        {label}
                                    </button>
                                ))}
                            </div>


                            {activeCategory !== "all" && SUBCATEGORIES.length > 0 && (
                                <div className="mt-3 flex justify-end">
                                    <SubcategoryDropdown
                                        subcategories={SUBCATEGORIES}
                                        activeSubcategory={activeSubcategory}
                                        onChange={handleSubcategoryChange}
                                    />
                                </div>
                            )}

                        </div>

                        {/* Menu grid */}
                        {isLoading ? (
                            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-3">
                                {Array.from({ length: 8 }).map((_, index) => (
                                    <ProductSkeleton key={index} />
                                ))}
                            </div>
                        ) : isError ? (
                            <div className="py-16 text-center">
                                <p className="font-serif text-lg text-red-700">
                                    Unable to load the menu.
                                </p>
                                <p className="mt-2 text-sm text-[var(--color-dusty-plumb)]/60">
                                    Please try again later.
                                </p>
                            </div>
                        ) : filteredItems.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-[var(--color-copper-cup)]/25 px-4 py-12 text-center sm:py-16">
                                <Search
                                    size={28}
                                    className="mx-auto text-[var(--color-copper-cup)]/40"
                                />
                                <p className="mt-4 font-serif text-lg sm:text-xl">
                                    Nothing matches that search.
                                </p>
                                <p className="mt-1 font-sans text-xs text-[var(--color-dusty-plumb)]/60 sm:text-sm">
                                    Try a different keyword or browse another category.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                                {filteredItems.map((item) => {
                                    const qty = getQuantity(item.id);
                                    const selectedVariation = getSelectedVariation(item);
                                    const hasVariations = item.variations.length > 1;

                                    const displayPrice = selectedVariation
                                        ? selectedVariation.price
                                        : item.price;

                                    const handleAddSelectedItem = () => {
                                        addToCart({
                                            ...item,
                                            variationId: selectedVariation?.id || null,
                                            variationName: selectedVariation?.name || null,
                                            basePrice: displayPrice,
                                            price: displayPrice,
                                        });
                                    };


                                    return (
                                        <article
                                            key={item.id}
                                            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-copper-cup)]/15 bg-cream-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:hover:-translate-y-1"
                                        >
                                            {/* Image — smaller aspect on mobile */}

                                            {item.image?.trim() ? (

                                                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-copper-cup)]/10 sm:aspect-[4/3]">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        loading="lazy"
                                                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                    />
                                                    {item.tags.length > 0 && (
                                                        <span className="absolute left-2.5 top-2.5 rounded-full bg-[var(--color-mellow-yellow)] px-2.5 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wider text-[var(--color-dusty-plumb)] shadow-sm sm:left-3 sm:top-3 sm:px-3 sm:py-1">
                                                            {item.tags[0]}
                                                        </span>
                                                    )}
                                                </div>

                                            ) : null}



                                            <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                                                <div className="flex items-start justify-between gap-2 sm:gap-3">
                                                    <h3 className="font-serif text-base font-medium leading-tight sm:text-lg">
                                                        {item.name}
                                                    </h3>
                                                    <span className="shrink-0 font-serif text-sm font-medium text-[var(--color-copper-cup)] sm:text-base">
                                                        ${displayPrice.toFixed(2)}
                                                    </span>
                                                </div>
                                                <p className="mt-1.5 flex-1 font-sans text-xs leading-5 text-[var(--color-dusty-plumb)]/60">
                                                    {item.description}
                                                </p>

                                                {/* Variations — only when multiple options exist */}

                                                {hasVariations && (
                                                    <div className="mt-5">
                                                        <div className="mb-3 flex items-center justify-between">
                                                            <span
                                                                id={`variation-label-${item.id}`}
                                                                className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-dusty-plumb)]/70"
                                                            >
                                                                Select your size
                                                            </span>

                                                            {/* {selectedVariation && (
                                                                <span className="font-sans text-xs font-semibold tabular-nums text-[var(--color-dusty-plumb)]">
                                                                    ${selectedVariation.price.toFixed(2)}
                                                                </span>
                                                            )} */}
                                                        </div>

                                                        <div
                                                            role="radiogroup"
                                                            aria-labelledby={`variation-label-${item.id}`}
                                                            className="grid gap-2"
                                                            style={{
                                                                gridTemplateColumns: `repeat(${item.variations.length}, minmax(0, 1fr))`
                                                            }}
                                                        >
                                                            {item.variations.map((variation) => {
                                                                const isSelected = selectedVariation?.id === variation.id;

                                                                return (
                                                                    <button
                                                                        key={variation.id}
                                                                        type="button"
                                                                        role="radio"
                                                                        aria-checked={isSelected}
                                                                        onClick={() =>
                                                                            setSelectedVariations((prev) => ({
                                                                                ...prev,
                                                                                [item.id]: variation.id,
                                                                            }))
                                                                        }
                                                                        className={[
                                                                            "relative flex min-w-0 flex-col items-center justify-center",
                                                                            " border px-2 py-2 rounded-xl",
                                                                            "font-sans transition-all duration-200 ease-out",
                                                                            "focus-visible:outline-none focus-visible:ring-2",
                                                                            "focus-visible:ring-[var(--color-copper-cup)]/40",
                                                                            isSelected
                                                                                ? "border-[var(--color-copper-cup)] bg-[var(--color-copper-cup)] text-white shadow-sm"
                                                                                : "border-[var(--color-copper-cup)]/20 bg-white/45 text-[var(--color-dusty-plumb)] hover:border-[var(--color-copper-cup)]/50 hover:bg-white/80",
                                                                        ].join(" ")}
                                                                    >
                                                                        <span className="text-xs font-semibold tracking-wide">
                                                                            {variation.name}
                                                                        </span>

                                                                        <span
                                                                            className={[
                                                                                "mt-1 text-[11px] tabular-nums",
                                                                                isSelected
                                                                                    ? "text-white/85"
                                                                                    : "text-[var(--color-dusty-plumb)]/60",
                                                                            ].join(" ")}
                                                                        >
                                                                            ${variation.price.toFixed(2)}
                                                                        </span>

                                                                        {isSelected && (
                                                                            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-white/90" />
                                                                        )}
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                )}


                                                {/* Add / quantity controls */}
                                                <div className="mt-3.5 sm:mt-4">

                                                    {/* <button
                                                        onClick={() => addToCart(item)}
                                                        className="flex cursor-pointer w-full items-center justify-center gap-1.5 rounded-full border border-[var(--color-dusty-plumb)] bg-transparent py-2.5 font-sans text-[11px] font-bold uppercase tracking-wider text-[var(--color-dusty-plumb)] transition-all duration-200 hover:bg-[var(--color-dusty-plumb)] hover:text-[var(--color-theme-cream)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-mellow-yellow)]/40 sm:gap-2 sm:text-xs"
                                                    >
                                                        <Plus size={13} />
                                                        Add to order
                                                    </button> */}
                                                    {qty === 0 ? (
                                                        <button
                                                            onClick={handleAddSelectedItem}
                                                            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--color-dusty-plumb)] bg-transparent py-2.5 font-sans text-[11px] font-bold uppercase tracking-wider text-[var(--color-dusty-plumb)] transition-all duration-200 hover:bg-[var(--color-dusty-plumb)] hover:text-[var(--color-theme-cream)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-mellow-yellow)]/40 active:scale-[0.97] sm:gap-2 sm:text-xs"
                                                        >
                                                            <Plus size={13} />
                                                            Add to order
                                                        </button>
                                                    ) : (
                                                        <div className="flex w-full items-center justify-between rounded-full bg-[var(--color-dusty-plumb)] px-3 py-2.5 text-[11px] animate-[qtyPop_220ms_cubic-bezier(0.16,1,0.3,1)]">
                                                            <button
                                                                onClick={() => decreaseProductQuantity(item.id)}
                                                                className="flex h-5 w-5 items-center justify-center rounded-full cursor-pointer text-white hover:bg-[var(--color-dusty-plumb)]/10"
                                                                aria-label="Decrease quantity"
                                                            >
                                                                <Minus size={15} />
                                                            </button>

                                                            <span className="text-sm font-bold text-white">
                                                                {qty}
                                                            </span>

                                                            <button
                                                                onClick={handleAddSelectedItem}
                                                                className="flex h-5 w-5 items-center justify-center rounded-full cursor-pointer text-white hover:bg-[var(--color-dusty-plumb)]/10"
                                                                aria-label="Increase quantity"
                                                            >
                                                                <Plus size={15} />
                                                            </button>
                                                        </div>
                                                    )}


                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* ===== RIGHT: Order summary (desktop only) ===== */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-24  rounded-2xl border border-[var(--color-copper-cup)]/15 bg-[var(--color-theme-cream)] p-5 xl:p-6">
                            <div className="flex items-center justify-between">
                                <h2 className="font-serif text-xl font-medium xl:text-2xl">
                                    Your order
                                </h2>
                                {totalItems > 0 && (
                                    <span className="rounded-full bg-[var(--color-mellow-yellow)] px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-[var(--color-dusty-plumb)]">
                                        {totalItems} item{totalItems !== 1 ? "s" : ""}
                                    </span>
                                )}
                            </div>

                            {cart.length === 0 ? (
                                <div className="py-8 text-center">
                                    <ShoppingBag size={28} className="mx-auto text-[var(--color-copper-cup)]/40" />
                                    <p className="mt-3 font-serif text-base text-[var(--color-dusty-plumb)]/70">
                                        Your bag is empty
                                    </p>
                                    <p className="mt-1 font-sans text-xs text-[var(--color-dusty-plumb)]/50">
                                        Add something from the menu to get started.
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <ul className="mt-4 max-h-[40vh] space-y-0 overflow-y-auto scrollbar-hide divide-y divide-[var(--color-copper-cup)]/15">
                                        {cart.map((item) => {



                                            return (

                                                <li key={item.cartLineId} className="flex items-start gap-3 py-3">
                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-copper-cup)]/10 text-[var(--color-copper-cup)]">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="h-full w-full object-center rounded-xl"
                                                        />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate font-serif text-sm font-medium">
                                                            {item.name}
                                                        </p>

                                                        {item.variationName && (
                                                            <p className="mt-1 font-sans text-xs font-medium text-[var(--color-copper-cup)]">
                                                                Size: {item.variationName}
                                                            </p>
                                                        )}
                                                        {/* Modifiers */}

                                                        <p className="font-sans text-xs text-[var(--color-dusty-plumb)]/55">
                                                            ${(item.price * item.quantity).toFixed(2)}
                                                        </p>

                                                        {getItemModifierGroups(item).length > 0 && (
                                                            <div className="mt-3 space-y-3">
                                                                {getItemModifierGroups(item).map((group) => (
                                                                    <div key={group.id}>
                                                                        <p className="mb-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-[var(--color-dusty-plumb)]/65">
                                                                            {group.name}
                                                                        </p>

                                                                        <div className="flex flex-wrap gap-1.5">
                                                                            {(group.modifiers || []).map((option) => {
                                                                                const selected = item.selectedModifiers?.some(
                                                                                    (mod) => mod.id === option.id
                                                                                );

                                                                                const price = Number(
                                                                                    option.price ??
                                                                                    option.price_money?.amount ??
                                                                                    option.amount ??
                                                                                    0
                                                                                );

                                                                                return (
                                                                                    <button
                                                                                        key={option.id}
                                                                                        type="button"
                                                                                        onClick={() =>
                                                                                            updateCartModifier(
                                                                                                item.cartLineId,
                                                                                                group,
                                                                                                option
                                                                                            )
                                                                                        }
                                                                                        className={`rounded-full border px-2.5 py-1.5 text-[10px] transition-colors ${selected
                                                                                            ? "border-[var(--color-copper-cup)] bg-[var(--color-copper-cup)] text-white"
                                                                                            : "border-[var(--color-copper-cup)]/25 text-[var(--color-dusty-plumb)] hover:border-[var(--color-copper-cup)]"
                                                                                            }`}
                                                                                    >
                                                                                        {option.name}
                                                                                        {price > 0 && ` +$${price.toFixed(2)}`}
                                                                                    </button>
                                                                                );
                                                                            })}
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-0.5">
                                                        <button
                                                            onClick={() => updateQuantity(item.cartLineId, -1)}
                                                            aria-label="Decrease"
                                                            className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--color-dusty-plumb)]/60 transition-colors hover:bg-[var(--color-dusty-plumb)]/10 hover:text-[var(--color-dusty-plumb)]"
                                                        >
                                                            <Minus size={11} />
                                                        </button>
                                                        <button
                                                            onClick={() => updateQuantity(item.cartLineId, 1)}
                                                            aria-label="Increase"
                                                            className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--color-dusty-plumb)]/60 transition-colors hover:bg-[var(--color-dusty-plumb)]/10 hover:text-[var(--color-dusty-plumb)]"
                                                        >
                                                            <Plus size={11} />
                                                        </button>
                                                        <button
                                                            onClick={() => removeFromCart(item.cartLineId)}
                                                            aria-label="Remove"
                                                            className="ml-0.5 flex h-6 w-6 items-center justify-center rounded-full text-[var(--color-dusty-plumb)]/40 transition-colors hover:bg-red-50 hover:text-red-600"
                                                        >
                                                            <Trash2 size={11} />
                                                        </button>
                                                    </div>
                                                </li>
                                            )
                                        }
                                        )}
                                    </ul>


                                    <div className="mt-4 space-y-2 border-t border-[var(--color-copper-cup)]/15 pt-4 font-sans text-sm">
                                        <div className="flex justify-between text-[var(--color-dusty-plumb)]/70">
                                            <span>Subtotal</span>
                                            <span>${subtotal.toFixed(2)}</span>
                                        </div>
                                        {orderType === "delivery" && (
                                            <div className="flex justify-between text-[var(--color-dusty-plumb)]/70">
                                                <span>Delivery</span>
                                                <span>${deliveryFee.toFixed(2)}</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between border-t border-[var(--color-copper-cup)]/15 pt-3 font-serif text-base font-medium xl:text-lg">
                                            <span>Total</span>
                                            <span className="text-[var(--color-copper-cup)]">
                                                ${total.toFixed(2)}
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setCheckoutOpen(true)}
                                        disabled={isCheckoutPending || isPaymentPending || cart.length === 0}
                                        className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-dusty-plumb)] px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-[var(--color-theme-cream)] transition-all duration-300 hover:bg-[var(--color-copper-cup)] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        Checkout
                                        <ArrowRight size={15} />
                                    </button>

                                    <p className="mt-3 text-center font-sans text-[10px] uppercase tracking-wider text-[var(--color-dusty-plumb)]/45">
                                        Secure payment · Confirmation by email
                                    </p>
                                </>
                            )}
                        </div>
                    </aside>
                </div>
            </section >

            {/* ===== MOBILE CART BAR ===== */}
            {totalItems > 0 && (
                <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--color-copper-cup)]/15 bg-[var(--color-theme-cream)]/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:px-6 lg:hidden">
                    <button
                        onClick={() => setCartOpen(true)}
                        className="group flex w-full items-center justify-between gap-3 rounded-full bg-[var(--color-dusty-plumb)] px-4 py-3 text-[var(--color-theme-cream)] shadow-lg shadow-[var(--color-dusty-plumb)]/20 transition-all duration-200 hover:bg-[var(--color-copper-cup)] hover:shadow-[var(--color-copper-cup)]/25 active:scale-[0.98] focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-mellow-yellow)]/40 sm:px-5 sm:py-3.5"
                    >
                        <span className="flex items-center gap-2.5 font-sans text-sm font-bold">
                            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-theme-cream)]/15">
                                <ShoppingBagIcon size={15} />
                                <span className="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[var(--color-copper-cup)] px-1 font-sans text-[10px] font-bold leading-none text-white">
                                    {totalItems}
                                </span>
                            </span>
                            <span>View order</span>
                        </span>

                        <span className="flex items-center gap-1.5">
                            <span className="font-serif text-base font-medium sm:text-lg">
                                ${total.toFixed(2)}
                            </span>
                            <ArrowRight
                                size={16}
                                className="opacity-70 transition-transform duration-200 group-hover:translate-x-0.5"
                            />
                        </span>
                    </button>
                </div>
            )}

            {/* ===== MOBILE CART DRAWER ===== */}

            <AnimatePresence>


                {
                    cartOpen && (
                        <motion.div
                            key="cart-dialog"
                            className="fixed inset-0 z-50 lg:hidden"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Your order"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            {/* Backdrop */}
                            <motion.div
                                className="absolute inset-0 bg-[var(--color-dusty-plumb)]/50 backdrop-blur-sm"
                                onClick={() => setCartOpen(false)}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            />

                            {/* Panel */}
                            <motion.div
                                className="absolute bottom-0 left-0 right-0 flex max-h-[90vh] flex-col rounded-t-3xl bg-[var(--color-theme-cream)] shadow-2xl sm:max-h-[85vh]"
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                exit={{ y: "100%" }}
                                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                                drag="y"
                                dragConstraints={{ top: 0, bottom: 0 }}
                                dragElastic={{ top: 0, bottom: 0.6 }}
                                onDragEnd={(_, info) => {
                                    // Close if dragged down far enough or flicked fast
                                    if (info.offset.y > 120 || info.velocity.y > 600) {
                                        setCartOpen(false);
                                    }
                                }}
                            >
                                <div className="flex shrink-0 justify-center pt-2.5 pb-1">
                                    <div className="h-1.5 w-10 rounded-full bg-[var(--color-dusty-plumb)]/20" />
                                </div>
                                {/* Header */}
                                <div className="flex shrink-0 items-center justify-between border-b border-[var(--color-copper-cup)]/15 px-4 py-4 sm:px-6">
                                    <div>
                                        <h2 className="font-serif text-xl font-medium sm:text-2xl">
                                            Your order
                                        </h2>
                                        <p className="font-sans text-xs text-[var(--color-dusty-plumb)]/55">
                                            {totalItems} item{totalItems !== 1 ? "s" : ""} ·{" "}
                                            {orderType === "pickup" ? "Pickup" : "Delivery"}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setCartOpen(false)}
                                        aria-label="Close cart"
                                        className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-dusty-plumb)]/60 transition-colors hover:bg-[var(--color-dusty-plumb)]/10 sm:h-10 sm:w-10"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                {/* Scrollable content */}
                                <div className="flex-1 overflow-y-auto px-4 py-2 sm:px-6">
                                    <ul className="divide-y divide-[var(--color-copper-cup)]/15">
                                        {cart.map((item) => (
                                            <li key={item.cartLineId} className="flex items-start gap-3 py-3.5">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="h-14 w-14 shrink-0 rounded-lg object-cover sm:h-16 sm:w-16"
                                                />
                                                <div className="min-w-0 flex-1">
                                                    <p className="font-serif text-sm font-medium sm:text-base">
                                                        {item.name}
                                                    </p>

                                                    {item.variationName && (
                                                        <p className="mt-1 font-sans text-xs font-medium text-[var(--color-copper-cup)]">
                                                            Size: {item.variationName}
                                                        </p>
                                                    )}


                                                    {/* Modifiers */}

                                                    <p className="font-sans text-xs text-[var(--color-dusty-plumb)]/55">
                                                        ${item.price.toFixed(2)} each
                                                    </p>

                                                    {getItemModifierGroups(item).length > 0 && (
                                                        <div className="mt-3 space-y-3">
                                                            {getItemModifierGroups(item).map((group) => (
                                                                <div key={group.id}>
                                                                    <p className="mb-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-[var(--color-dusty-plumb)]/65">
                                                                        {group.name}
                                                                    </p>

                                                                    <div className="flex flex-wrap gap-1.5">
                                                                        {(group.modifiers || []).map((option) => {
                                                                            const selected = item.selectedModifiers?.some(
                                                                                (mod) => mod.id === option.id
                                                                            );

                                                                            const price = Number(
                                                                                option.price ??
                                                                                option.price_money?.amount ??
                                                                                option.amount ??
                                                                                0
                                                                            );

                                                                            return (
                                                                                <button
                                                                                    key={option.id}
                                                                                    type="button"
                                                                                    onClick={() =>
                                                                                        updateCartModifier(
                                                                                            item.cartLineId,
                                                                                            group,
                                                                                            option
                                                                                        )
                                                                                    }
                                                                                    className={`rounded-full border px-2.5 py-1.5 text-[10px] transition-colors ${selected
                                                                                        ? "border-[var(--color-copper-cup)] bg-[var(--color-copper-cup)] text-white"
                                                                                        : "border-[var(--color-copper-cup)]/25 text-[var(--color-dusty-plumb)] hover:border-[var(--color-copper-cup)]"
                                                                                        }`}
                                                                                >
                                                                                    {option.name}
                                                                                    {price > 0 && ` +$${price.toFixed(2)}`}
                                                                                </button>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                    <div className="mt-2 flex items-center gap-2">
                                                        <button
                                                            onClick={() => updateQuantity(item.cartLineId, -1)}
                                                            aria-label="Decrease quantity"
                                                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-dusty-plumb)]/20 text-[var(--color-dusty-plumb)] transition-colors hover:bg-[var(--color-dusty-plumb)]/10"
                                                        >
                                                            <Minus size={12} />
                                                        </button>
                                                        <span className="min-w-[1.5rem] text-center font-sans text-sm font-bold">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.cartLineId, 1)}
                                                            aria-label="Increase quantity"
                                                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-dusty-plumb)]/20 text-[var(--color-dusty-plumb)] transition-colors hover:bg-[var(--color-dusty-plumb)]/10"
                                                        >
                                                            <Plus size={12} />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <p className="font-serif text-sm font-medium text-[var(--color-copper-cup)] sm:text-base">
                                                        ${(item.price * item.quantity).toFixed(2)}
                                                    </p>
                                                    <button
                                                        onClick={() => removeFromCart(item.cartLineId)}
                                                        aria-label="Remove item"
                                                        className="text-[var(--color-dusty-plumb)]/40 transition-colors hover:text-red-600"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Sticky footer with totals + CTA */}
                                <div className="shrink-0 border-t border-[var(--color-copper-cup)]/15 bg-[var(--color-theme-cream)] px-4 pb-5 pt-4 sm:px-6">
                                    <div className="space-y-1.5 font-sans text-sm">
                                        <div className="flex justify-between text-[var(--color-dusty-plumb)]/70">
                                            <span>Subtotal</span>
                                            <span>${subtotal.toFixed(2)}</span>
                                        </div>
                                        {orderType === "delivery" && (
                                            <div className="flex justify-between text-[var(--color-dusty-plumb)]/70">
                                                <span>Delivery</span>
                                                <span>${deliveryFee.toFixed(2)}</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between border-t border-[var(--color-copper-cup)]/15 pt-2.5 font-serif text-lg font-medium">
                                            <span>Total</span>
                                            <span className="text-[var(--color-copper-cup)]">
                                                ${total.toFixed(2)}
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => {
                                            setCartOpen(false);
                                            setCheckoutOpen(true);
                                        }}
                                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-dusty-plumb)] px-6 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-[var(--color-theme-cream)] transition-all duration-300 hover:bg-[var(--color-copper-cup)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-mellow-yellow)]/40"
                                    >
                                        Checkout · ${total.toFixed(2)}
                                        <ArrowRight size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )
                }

            </AnimatePresence>

            {/* ===== ADD TO CART TOAST ===== */}
            {/* ===== PREMIUM CART TOAST ===== */}
            <div
                className={`fixed right-4 top-24 z-[200] w-[calc(100%-2rem)] max-w-[360px] transition-all duration-500 ease-out ${toast
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 pointer-events-none opacity-0"
                    }`}
            >
                {toast && (
                    <div className="overflow-hidden rounded-2xl bg-[#441D28] shadow-2xl shadow-[#441D28]/25">

                        {/* Top section */}
                        <div className="flex items-center justify-between px-4 pt-4">
                            <div className="flex items-center gap-2">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9B562E]">
                                    <CheckCircle2 size={14} className="text-[#F1DBC2]" />
                                </span>

                                <span className="font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-[#E7B25A]">
                                    Added to your order
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={() => setToast(null)}
                                className="text-[#F1DBC2]/50 transition-colors hover:text-[#F1DBC2]"
                                aria-label="Close notification"
                            >
                                <X size={17} />
                            </button>
                        </div>

                        {/* Product details */}
                        <div className="flex items-center gap-3 px-4 py-4">
                            <div className="h-[62px] w-[62px] shrink-0 overflow-hidden rounded-xl border border-[#F1DBC2]/15">
                                <img
                                    src={toast.image}
                                    alt={toast.name}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <div className="min-w-0 flex-1">
                                <h4 className="truncate font-serif text-lg text-[#F1DBC2]">
                                    {toast.name}
                                </h4>

                                <p className="mt-1 font-sans text-[11px] text-[#F1DBC2]/55">
                                    Freshly added to your bag
                                </p>
                            </div>
                        </div>

                        {/* Bottom action */}
                        <div className="flex items-center justify-between border-t border-[#F1DBC2]/15 px-4 py-3">
                            <span className="font-sans text-[10px] text-[#F1DBC2]/55">
                                Your order is getting better.
                            </span>

                            <button
                                type="button"
                                onClick={() => {
                                    setToast(null);
                                    setCartOpen(true);
                                }}
                                className="flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-widest text-[#E7B25A] transition-all hover:gap-2.5"
                            >
                                View bag
                                <ArrowRight size={13} />
                            </button>
                        </div>

                        {/* Auto-dismiss progress */}
                        <div className="h-[3px] w-full bg-[#F1DBC2]/10">
                            <div className="toast-progress h-full bg-[#E7B25A]" />
                        </div>
                    </div>
                )}
            </div>
            {/* ===== MODIFIER SELECTION MODAL ===== */}


            {/* Spacer for mobile cart bar so footer isn't covered */}
            {totalItems > 0 && <div className="h-20 lg:hidden" />}

            {checkoutOpen && (
                <div className="fixed inset-0 z-[100] overflow-y-auto scrollbar-hide bg-[#F1DBC2]">
                    <Header />
                    <div className="mx-auto max-w-7xl px-5 py-8">
                        <button
                            type="button"
                            onClick={() => setCheckoutOpen(false)}
                            className="group mb-8 inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#9B562E]/20 bg-[#FFFaf5] px-5 py-3 text-sm font-semibold text-[#441D28] shadow-sm transition-all duration-300 hover:border-[#9B562E] hover:bg-[#441D28] hover:text-[#F1DBC2]"
                        >
                            <ArrowLeft
                                size={17}
                                strokeWidth={1.8}
                                className="transition-transform duration-300 group-hover:-translate-x-1"
                            />
                            <span>Back to Menu</span>
                        </button>

                        <Checkout
                            cart={cart}
                            onPaymentTokenized={handlePayment}
                            onPaymentComplete={() => {
                                setCart([]);
                                setCheckoutOpen(false);
                                setCartOpen(false);
                            }}
                        />
                    </div>
                    <Footer />
                </div>
            )}

            <Footer />
        </main >
    );
}