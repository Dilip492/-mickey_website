
import { useState, useEffect } from "react";
import {
    Gift,
    Coffee,
    ArrowRight,
    Check,
    Sparkles,
    Heart,
    Plus,
    Minus,
    Copy
} from "lucide-react";
import Header from "../components/Header";
import logo from "../assets/Mickey's_Icon.svg"
import logo2 from "../assets/Mickey's_Wordmark.svg"
import { usePurchaseGiftCard } from "../hooks/useGiftCard";
import { useAuthContext } from "../context/AuthContext";
import {
    PaymentForm,
    CreditCard,
} from "react-square-web-payments-sdk";
import Footer from "../components/footer";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const giftAmounts = [25, 50, 75, 100];

const Giftpage = () => {

    const [selectedAmount, setSelectedAmount] = useState(50);
    const [customAmount, setCustomAmount] = useState("");
    const [isCustom, setIsCustom] = useState(false);

    // Gift card type: myself or someone
    const [giftType, setGiftType] = useState("myself");

    // Recipient details
    const [recipientName, setRecipientName] = useState("");
    const [recipientEmail, setRecipientEmail] = useState("");

    const [purchaseModal, setPurchaseModal] = useState(false);
    const [giftCardResult, setGiftCardResult] = useState(null);
    const [purchaseError, setPurchaseError] = useState("");

    const [ganCopied, setGanCopied] = useState(false);

    // Sender details
    const [senderName, setSenderName] = useState("");


    const navigate = useNavigate();

    // Gift card message
    const [message, setMessage] = useState(
        "Wishing you good coffee and even better moments."
    );


    // --------------------------------
    // 2. Authentication
    // --------------------------------

    const { user } = useAuthContext();


    // --------------------------------
    // 3. Purchase Gift Card API Hook
    // --------------------------------

    const {
        mutate: purchaseGiftCard,
        isPending,
        isSuccess,
        isError,
        error
    } = usePurchaseGiftCard();



    // --------------------------------
    // 6. Calculate Gift Card Amount
    // --------------------------------

    const amount = isCustom
        ? Number(customAmount)
        : Number(selectedAmount);


    // --------------------------------
    // 7. Handle Preset Amount
    // --------------------------------

    const handleAmountSelect = (value) => {

        setSelectedAmount(value);

        setCustomAmount("");

        setIsCustom(false);
    };


    // --------------------------------
    // 8. Handle Custom Amount
    // --------------------------------

    const handleCustomAmount = (value) => {

        setCustomAmount(value);

        setIsCustom(true);
    };


    // --------------------------------
    // 9. Purchase Gift Card
    // --------------------------------

    const handlePurchase = async (result) => {

        // Validate amount
        if (
            !Number.isFinite(amount) ||
            amount < 10 ||
            amount > 500
        ) {
            // alert("Please choose an amount between $10 and $500.");
            toast.error("Please choose an amount between $10 and $500.");
            return;
        }

        // Validate custom amount precision
        if (Math.round(amount * 100) !== amount * 100) {
            // alert("Please enter a valid amount with up to 2 decimal places.");
            toast.error("Please enter a valid amount with up to 2 decimal places.")
            return;
        }

        // Validate sender name
        // if (giftType === "myself" && !senderName.trim()) {
        //     alert("Please enter your name.");
        //     return;
        // }

        // Validate recipient details
        if (giftType === "someone") {

            if (!recipientName.trim()) {
                // alert("Please enter the recipient's name.");
                toast.error("Please enter the recipient's name.")
                return;
            }

            if (!recipientEmail.trim()) {
                // alert("Please enter the recipient's email address.");
                toast.error("Please enter the recipient's email address.")
                return;
            }

        }

        // Validate authenticated user
        if (!user?.id) {
            // alert("Please login before purchasing a gift card.");
            toast.error("Please login before purchasing a gift card.")
            return;
        }


        try {

            // Step 1: Generate Square payment token

            // Step 2: Check tokenization status
            if (result.status !== "OK") {

                console.error(
                    "Square tokenization errors:",
                    result.errors
                );

                // alert(
                //     "Card validation failed. Please check your card details."
                // );

                toast.error("Card validation failed. Please check your card details.");

                return;
            }

            // Step 3: Get Square source ID
            const sourceId = result.token;

            // Step 4: Prepare backend payload
            const payload = {

                user_id: user.id,

                amount: Number(amount),

                source_id: sourceId,

                recipient_name:
                    giftType === "myself"
                        ? user.name
                        : recipientName.trim(),

                recipient_email:
                    giftType === "myself"
                        ? user.email
                        : recipientEmail.trim(),

                recipient_user_id:
                    giftType === "myself"
                        ? user.id
                        : null,

                message: message.trim(),

            };

            // Step 5: Call Gift Card Purchase API
            purchaseGiftCard(payload, {
                onSuccess: (response) => {
                    const result =
                        response?.data?.data ??
                        response?.data ??
                        response;

                    setGiftCardResult(result);
                    setPurchaseModal(true);

                    // Reset form
                    setRecipientName("");
                    setRecipientEmail("");
                    setSenderName("");
                    setMessage("Wishing you good coffee and even better moments.");
                    setSelectedAmount(50);
                    setCustomAmount("");
                    setIsCustom(false);
                    setGiftType("myself");
                },

                onError: (error) => {
                    console.error("Gift card purchase failed:", error);

                    setPurchaseError(
                        error.response?.data?.message ||
                        "Gift card purchase failed. Please try again."
                    );

                    setPurchaseModal(true);
                },
            });

        } catch (error) {

            console.error("Payment processing error:", error);

            alert(
                "Unable to process payment. Please try again."
            );

        }

    };

    return (
        <main className="min-h-screen bg-[#F1DBC2] text-[#441D28]">
            <Header></Header>

            {/* pop up  */}

            {/* GIFT CARD PURCHASE MODAL */}

            {/* GIFT CARD PURCHASE MODAL */}
            {(isPending || purchaseModal) && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">

                    <div className="relative w-full max-w-md rounded-2xl bg-[#F1DBC2] p-7 text-center shadow-2xl">

                        {/* PROCESSING */}
                        {isPending && (
                            <div className="py-10">

                                <div className="mx-auto mb-6 h-14 w-14 animate-spin rounded-full border-4 border-[#9B562E] border-t-transparent" />

                                <h2 className="mb-3 font-larosa text-2xl text-[#441D28]">
                                    Preparing Your Gift
                                </h2>

                                <p className="font-gotham text-sm text-[#441D28]/70">
                                    Please wait while we securely process your
                                    payment and activate your gift card.
                                </p>

                                <p className="mt-6 text-xs text-[#9B562E]">
                                    Please don't close this window.
                                </p>

                            </div>
                        )}

                        {/* SUCCESS */}
                        {!isPending && purchaseModal && giftCardResult && (
                            <div>

                                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#441D28]">
                                    <Check size={30} className="text-[#F1DBC2]" />
                                </div>

                                <h2 className="font-larosa text-3xl text-[#441D28]">
                                    Gift Card Activated!
                                </h2>

                                <p className="mt-2 text-sm text-[#441D28]/70">
                                    Your gift card purchase was successful.
                                </p>

                                <div className="mt-7 rounded-xl bg-[#441D28] p-6 text-[#F1DBC2]">

                                    <p className="text-xs uppercase tracking-[3px] opacity-70">
                                        Mickey's Café & Lounge
                                    </p>

                                    <h3 className="mt-3 font-larosa text-4xl">
                                        ${giftCardResult.amount}
                                    </h3>

                                    <div className="mt-6 border-t border-white/20 pt-5">

                                        <p className="text-xs uppercase tracking-widest opacity-70">
                                            Gift Card Number (GAN)
                                        </p>

                                        <p className="mt-2 break-all text-lg font-semibold tracking-wider">
                                            {giftCardResult.gan}
                                        </p>

                                        <button
                                            onClick={async () => {
                                                try {
                                                    await navigator.clipboard.writeText(giftCardResult.gan || "");

                                                    setGanCopied(true);

                                                    setTimeout(() => {
                                                        setGanCopied(false);
                                                    }, 2000);
                                                } catch (error) {
                                                    console.error("Failed to copy GAN:", error);
                                                }
                                            }}
                                            className={`mt-3 inline-flex cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-all duration-300 ${ganCopied
                                                ? "bg-green-600 text-white scale-105"
                                                : "bg-[#E7B25A] text-[#441D28] hover:bg-[#d69c42]"
                                                }`}
                                        >
                                            {ganCopied ? (
                                                <>
                                                    <Check size={14} className="animate-bounce" />
                                                    Copied Successfully!
                                                </>
                                            ) : (
                                                <>
                                                    <icon-placeholder />
                                                    Copy Gift Card Number
                                                </>
                                            )}
                                        </button>

                                    </div>

                                    <div className="mt-6 border-t border-white/20 pt-5">

                                        <p className="text-xs uppercase tracking-widest opacity-70">
                                            Gift Card PIN
                                        </p>

                                        <p className="mt-2 text-xl font-semibold tracking-widest">
                                            {giftCardResult.pin || "Not provided"}
                                        </p>

                                        {!giftCardResult.pin && (
                                            <p className="mt-2 text-xs opacity-70">
                                                A PIN was not returned by the payment
                                                service.
                                            </p>
                                        )}

                                        {giftCardResult.pin && (
                                            <button
                                                onClick={() =>
                                                    navigator.clipboard.writeText(
                                                        giftCardResult.pin
                                                    )
                                                }
                                                className="mt-3 cursor-pointer rounded-md bg-[#E7B25A] px-4 py-2 text-xs font-semibold text-[#441D28]"
                                            >
                                                Copy PIN
                                            </button>
                                        )}

                                    </div>

                                </div>

                                <p className="mt-5 text-xs leading-5 text-[#441D28]/70">
                                    Please save your gift card details securely.
                                </p>

                                <button
                                    onClick={() => {
                                        setPurchaseModal(false);
                                        setGiftCardResult(null);
                                        navigate("/my-mickeys/gift-cards")
                                        
                                    }}
                                    className="mt-6 w-full rounded-lg cursor-pointer bg-[#441D28] px-6 py-4 text-sm font-semibold uppercase tracking-widest text-[#F1DBC2] transition hover:bg-[#9B562E]"
                                >
                                    Done
                                </button>

                            </div>
                        )}

                        {/* ERROR */}
                        {!isPending && purchaseModal && purchaseError && (
                            <div className="py-8">

                                <h2 className="font-larosa text-2xl text-[#441D28]">
                                    Purchase Failed
                                </h2>

                                <p className="mt-3 text-sm text-red-700">
                                    {purchaseError}
                                </p>

                                <button
                                    onClick={() => {
                                        setPurchaseModal(false);
                                        setPurchaseError("");
                                    }}
                                    className="mt-6 rounded-lg bg-[#441D28] px-8 py-3 text-sm text-[#F1DBC2]"
                                >
                                    Close
                                </button>

                            </div>
                        )}

                    </div>
                </div>
            )}


            {/* HERO */}
            <section className="relative overflow-hidden bg-[#441D28] px-5 py-20 text-[#F1DBC2] sm:px-8 sm:py-28">

                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#E7B25A]/10 sm:h-[450px] sm:w-[450px]" />
                <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full border border-[#E7B25A]/10 sm:h-[350px] sm:w-[350px]" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

                    <div>
                        <span className="mb-5 inline-flex items-center gap-2 font-gotham text-[10px] uppercase tracking-[0.25em] text-[#E7B25A]">
                            <Gift size={14} />
                            something special
                        </span>

                        <h1 className="font-larosa text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
                            A Little
                            <br />
                            Mickey’s Goes a
                            <br />
                            <span className="text-[#E7B25A]">Long Way.</span>
                        </h1>

                        {/* A Little Mickey’s Goes a Long Way */}

                        <p className="mt-6 max-w-md font-gotham text-sm leading-7 text-[#F1DBC2]/75 sm:text-base">
                            For coffee dates, sweet treats, leisurely lunches and evenings together, give someone a reason to meet at Mickey’s
                        </p>

                        <a
                            href="#gift-selection"
                            className="mt-8 inline-flex min-h-[52px] items-center gap-3 border border-[#E7B25A] bg-[#E7B25A] px-7 font-gotham text-xs font-medium text-[#441D28] transition-all duration-300 hover:bg-transparent hover:text-[#E7B25A]"
                        >
                            Explore a gift card
                            <ArrowRight size={16} />
                        </a>
                    </div>

                    {/* HERO GIFT CARD */}
                    <div className="mx-auto w-full max-w-[520px]">
                        <div className="relative aspect-[1.55/1] rotate-2 overflow-hidden rounded-2xl bg-[#9B562E] p-6 shadow-2xl shadow-black/20 sm:p-10">

                            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#F1DBC2]/10" />
                            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-[#F1DBC2]/10" />

                            <div className="relative flex h-full flex-col justify-between">

                                <div className="flex items-start justify-between">
                                    <div className="flex items-center">
                                        <img
                                            src={logo}
                                            alt="Mickey's Café & Lounge"
                                            className="h-10 w-auto max-w-[180px] object-contain sm:h-14 sm:max-w-[  ]"
                                        />
                                    </div>

                                    <Gift className="text-[#E7B25A]" size={26} />
                                </div>

                                <div>
                                    <p className="font-gotham text-[9px] uppercase tracking-[0.3em] text-[#F1DBC2]/70">
                                        Gift Card
                                    </p>

                                    <p className="mt-2 font-larosa text-5xl text-[#E7B25A] sm:text-6xl">
                                        $50
                                    </p>
                                </div>

                                <div className="flex items-end justify-between">
                                    <p className="font-gotham text-[9px] uppercase tracking-[0.2em] text-[#F1DBC2]/70">
                                        Good mornings.
                                        <br />
                                        Great evenings.
                                    </p>

                                    <Coffee
                                        size={35}
                                        strokeWidth={1}
                                        className="text-[#F1DBC2]/70"
                                    />
                                </div>
                            </div>
                        </div>

                        <p className="mt-5 text-center font-gotham text-[10px] tracking-[0.2em] text-[#F1DBC2]/45">
                            GOOD THINGS ARE MEANT TO BE SHARED
                        </p>
                    </div>
                </div>
            </section>

            {/* GIFT SELECTION */}
            <section
                id="gift-selection"
                className="px-5 py-16 sm:px-8 sm:py-24"
            >
                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 text-center">
                        <span className="font-gotham text-[10px] uppercase tracking-[0.25em] text-[#9B562E]">
                            Gift a moment
                        </span>

                        <h2 className="mt-3 font-larosa text-4xl sm:text-5xl">
                            Choose your gift
                        </h2>

                        <p className="mx-auto mt-4 max-w-lg font-gotham text-sm leading-7 text-[#441D28]/65">
                            Give them the freedom to enjoy their favourite
                            coffee, food, drinks, or moments at Mickey's.
                        </p>
                    </div>

                    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

                        {/* AMOUNT SELECTION */}
                        <div>
                            <h3 className="font-larosa text-2xl">
                                Select an amount
                            </h3>

                            <p className="mt-2 font-gotham text-xs text-[#441D28]/60">
                                Choose an amount that feels just right.
                            </p>

                            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                                {giftAmounts.map((value) => (
                                    <button
                                        key={value}
                                        onClick={() => handleAmountSelect(value)}
                                        className={`min-h-[90px] border p-4 transition-all duration-300 ${selectedAmount === value && !isCustom
                                            ? "border-[#441D28] bg-[#441D28] text-[#F1DBC2]"
                                            : "border-[#441D28]/15 bg-transparent hover:border-[#9B562E]"
                                            }`}
                                    >
                                        <span className="block font-larosa text-3xl">
                                            ${value}
                                        </span>

                                        <span className="mt-2 block font-gotham text-[9px] uppercase tracking-widest opacity-70">
                                            Gift card
                                        </span>
                                    </button>
                                ))}
                            </div>

                            {/* CUSTOM AMOUNT */}
                            <div
                                className={`mt-3 border p-4 transition-all ${isCustom
                                    ? "border-[#441D28] bg-[#441D28]/5"
                                    : "border-[#441D28]/15"
                                    }`}
                            >
                                <button
                                    onClick={() => {
                                        setIsCustom(true);
                                        setSelectedAmount(0);
                                    }}
                                    className="flex w-full items-center justify-between"
                                >
                                    <span className="font-gotham text-xs font-medium">
                                        Choose a custom amount
                                    </span>

                                    <Plus size={17} />
                                </button>

                                {isCustom && (
                                    <div className="mt-4">
                                        <div className="flex items-center border-b border-[#441D28]/25">
                                            <span className="py-3 pr-3 font-larosa text-2xl">
                                                $
                                            </span>

                                            <input
                                                type="number"
                                                min="10"
                                                max="500"
                                                value={customAmount}
                                                onChange={(e) =>
                                                    handleCustomAmount(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter amount"
                                                className="w-full bg-transparent py-3 font-gotham text-sm outline-none"
                                            />
                                        </div>

                                        <p className="mt-2 font-gotham text-[10px] text-[#441D28]/55">
                                            Minimum $10 · Maximum $500
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* SEND TO */}
                            <div className="mt-10">
                                <h3 className="font-larosa text-2xl">
                                    Who is this gift for?
                                </h3>

                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setGiftType("myself")}
                                        className={`flex items-center justify-center gap-2 border px-4 py-4 font-gotham text-xs transition-all ${giftType === "myself"
                                            ? "border-[#441D28] bg-[#441D28] text-[#F1DBC2]"
                                            : "border-[#441D28]/20 hover:border-[#441D28]"
                                            }`}
                                    >
                                        {giftType === "myself" && (
                                            <Check size={15} />
                                        )}
                                        For myself
                                    </button>

                                    <button
                                        onClick={() => setGiftType("someone")}
                                        className={`flex items-center justify-center gap-2 border px-4 py-4 font-gotham text-xs transition-all ${giftType === "someone"
                                            ? "border-[#441D28] bg-[#441D28] text-[#F1DBC2]"
                                            : "border-[#441D28]/20 hover:border-[#441D28]"
                                            }`}
                                    >
                                        {giftType === "someone" && (
                                            <Check size={15} />
                                        )}
                                        For someone
                                    </button>
                                </div>

                                {/* RECIPIENT DETAILS */}
                                {giftType === "someone" && (
                                    <div className="mt-5 space-y-4">

                                        <div>
                                            <label className="mb-2 block font-gotham text-[10px] uppercase tracking-widest">
                                                Recipient name
                                            </label>

                                            <input
                                                type="text"
                                                value={recipientName}
                                                onChange={(e) =>
                                                    setRecipientName(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Their name"
                                                className="w-full border border-[#441D28]/20 bg-transparent px-4 py-3 font-gotham text-xs outline-none transition-colors focus:border-[#9B562E]"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block font-gotham text-[10px] uppercase tracking-widest">
                                                Recipient email
                                            </label>

                                            <input
                                                type="email"
                                                value={recipientEmail}
                                                onChange={(e) =>
                                                    setRecipientEmail(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="their@email.com"
                                                className="w-full border border-[#441D28]/20 bg-transparent px-4 py-3 font-gotham text-xs outline-none transition-colors focus:border-[#9B562E]"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block font-gotham text-[10px] uppercase tracking-widest">
                                                Your name
                                            </label>

                                            <input
                                                type="text"
                                                value={senderName}
                                                onChange={(e) =>
                                                    setSenderName(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Your name"
                                                className="w-full border border-[#441D28]/20 bg-transparent px-4 py-3 font-gotham text-xs outline-none transition-colors focus:border-[#9B562E]"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block font-gotham text-[10px] uppercase tracking-widest">
                                                Gift message
                                            </label>

                                            <textarea
                                                value={message}
                                                onChange={(e) =>
                                                    setMessage(e.target.value)
                                                }
                                                rows={3}
                                                className="w-full resize-none border border-[#441D28]/20 bg-transparent px-4 py-3 font-gotham text-xs leading-6 outline-none transition-colors focus:border-[#9B562E]"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* PREVIEW / SUMMARY */}
                        <div>
                            <div className="sticky top-8">

                                <h3 className="font-larosa text-2xl">
                                    Your gift card
                                </h3>

                                <p className="mt-2 font-gotham text-xs text-[#441D28]/60">
                                    A little preview of your thoughtful gift.
                                </p>

                                {/* PREVIEW CARD */}
                                <div className="relative mt-6 aspect-[1.5/1] overflow-hidden rounded-xl bg-[#441D28] p-6 text-[#F1DBC2] shadow-xl sm:p-8">

                                    <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full border border-[#E7B25A]/10" />
                                    <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full border border-[#E7B25A]/10" />

                                    <div className="relative flex h-full flex-col justify-between">

                                        <div className="flex items-start justify-between">
                                            <div>
                                                <span className="font-gotham text-[9px] uppercase tracking-[0.3em] text-[#E7B25A]">
                                                    Mickey's
                                                </span>

                                                <h4 className="mt-1 font-larosa text-3xl sm:text-4xl">
                                                    Café & Lounge
                                                </h4>
                                            </div>

                                            <Gift
                                                size={25}
                                                className="text-[#E7B25A]"
                                            />
                                        </div>

                                        <div>
                                            <span className="font-gotham text-[9px] uppercase tracking-[0.3em] text-[#F1DBC2]/60">
                                                Gift Card
                                            </span>

                                            <p className="mt-1 font-larosa text-5xl text-[#E7B25A] sm:text-6xl">
                                                ${amount || 0}
                                            </p>
                                        </div>

                                        <div className="flex items-end justify-between">
                                            <p className="font-gotham text-[9px] uppercase leading-5 tracking-[0.15em] text-[#F1DBC2]/70">
                                                Good mornings.
                                                <br />
                                                Great evenings.
                                            </p>

                                            <Coffee
                                                size={30}
                                                strokeWidth={1}
                                                className="text-[#E7B25A]"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* SUMMARY */}
                                <div className="mt-8 border border-[#441D28]/15 p-5 sm:p-6">

                                    <div className="flex items-center justify-between">
                                        <span className="font-gotham text-xs text-[#441D28]/70">
                                            Gift card value
                                        </span>

                                        <span className="font-larosa text-2xl">
                                            ${amount || 0}
                                        </span>
                                    </div>

                                    <div className="my-4 border-t border-[#441D28]/15" />

                                    <div className="flex items-center justify-between">
                                        <span className="font-gotham text-xs">
                                            Total
                                        </span>

                                        <span className="font-larosa text-3xl">
                                            ${amount || 0}
                                        </span>
                                    </div>

                                    <div className="rounded-lg bg-[#FAEBDD] p-4">

                                        <PaymentForm
                                            applicationId={import.meta.env.VITE_SQUARE_APP_ID}
                                            locationId={import.meta.env.VITE_SQUARE_LOCATION_ID}
                                            cardTokenizeResponseReceived={async (token, buyer) => {
                                                await handlePurchase(token);
                                            }}
                                        >
                                            <CreditCard
                                                style={{
                                                    input: {
                                                        backgroundColor: "#FAEBDD",
                                                        color: "#441D28",
                                                        fontFamily: "Arial, sans-serif",
                                                        fontSize: "16px",
                                                    },
                                                    "input::placeholder": {
                                                        color: "#987B70",
                                                    },
                                                    ".input-container": {
                                                        borderColor: "#D8B99D",
                                                        borderWidth: "1px",
                                                        borderRadius: "8px",
                                                    },
                                                    ".input-container.is-focus": {
                                                        borderColor: "#9B562E",
                                                    },
                                                    ".input-container.is-error": {
                                                        borderColor: "#DC2626",
                                                    },
                                                }}
                                                buttonProps={{
                                                    css: {
                                                        backgroundColor: "#441D28",
                                                        color: "#F1DBC2",
                                                        border: "none",
                                                        borderRadius: "9999px",
                                                        fontWeight: "700",
                                                        fontSize: "15px",
                                                        padding: "14px 24px",
                                                        width: "100%",
                                                        cursor: "pointer",
                                                        "&:hover": {
                                                            backgroundColor: "#9B562E",
                                                            color: "#FFFFFF",
                                                        },
                                                        "&:disabled": {
                                                            backgroundColor: "#987B70",
                                                            color: "#FFFFFF",
                                                            cursor: "not-allowed",
                                                            opacity: 0.7,
                                                        },
                                                
                                                    },

                                                }}
                                            />
                                        </PaymentForm>

                                    </div>


                                    {/* <button
                                        onClick={handlePurchase}
                                        className="mt-6 flex min-h-[56px] w-full items-center justify-center gap-3 bg-[#441D28] px-6 font-gotham text-xs font-medium uppercase tracking-widest text-[#F1DBC2] transition-all duration-300 hover:bg-[#9B562E]"
                                    >
                                        Continue to purchase
                                        <ArrowRight size={16} />
                                    </button> */}

                                    <p className="mt-4 text-center font-gotham text-[10px] leading-5 text-[#441D28]/50">
                                        Secure checkout · A gift worth sharing
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="bg-[#441D28] px-5 py-16 text-[#F1DBC2] sm:px-8 sm:py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="text-center">
                        <span className="font-gotham text-[10px] uppercase tracking-[0.25em] text-[#E7B25A]">
                            Simple as that
                        </span>

                        <h2 className="mt-3 font-larosa text-4xl sm:text-5xl">
                            A gift in three steps
                        </h2>
                    </div>

                    <div className="mt-14 grid gap-10 sm:grid-cols-3">

                        <div className="text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E7B25A]/40">
                                <Gift
                                    size={24}
                                    className="text-[#E7B25A]"
                                />
                            </div>

                            <h3 className="mt-5 font-larosa text-2xl">
                                Choose
                            </h3>

                            <p className="mx-auto mt-3 max-w-xs font-gotham text-xs leading-6 text-[#F1DBC2]/60">
                                Select the amount and make it a gift for
                                yourself or someone special.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E7B25A]/40">
                                <Heart
                                    size={24}
                                    className="text-[#E7B25A]"
                                />
                            </div>

                            <h3 className="mt-5 font-larosa text-2xl">
                                Share
                            </h3>

                            <p className="mx-auto mt-3 max-w-xs font-gotham text-xs leading-6 text-[#F1DBC2]/60">
                                Add a personal note and send your gift
                                with a little love.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E7B25A]/40">
                                <Coffee
                                    size={24}
                                    className="text-[#E7B25A]"
                                />
                            </div>

                            <h3 className="mt-5 font-larosa text-2xl">
                                Enjoy
                            </h3>

                            <p className="mx-auto mt-3 max-w-xs font-gotham text-xs leading-6 text-[#F1DBC2]/60">
                                Redeem at Mickey's for coffee, food,
                                drinks and good company.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* BOTTOM CTA */}
            <section className="px-5 py-16 sm:py-20">
                <div className="mx-auto max-w-4xl text-center">
                    <Sparkles
                        size={24}
                        className="mx-auto text-[#9B562E]"
                    />

                    <h2 className="mt-5 font-larosa text-4xl sm:text-5xl">
                        Good things are
                        <br />
                        meant to be shared.
                    </h2>

                    <p className="mx-auto mt-5 max-w-lg font-gotham text-sm leading-7 text-[#441D28]/65">
                        Whether it's a birthday, a thank you, or simply
                        because — there's always a reason to make
                        someone's day.
                    </p>

                    <a
                        href="#gift-selection"
                        className="mt-8 inline-flex min-h-[52px] items-center gap-3 border border-[#441D28] bg-[#441D28] px-8 font-gotham text-xs uppercase tracking-widest text-[#F1DBC2] transition-all hover:bg-transparent hover:text-[#441D28]"
                    >
                        Give a Mickey's gift card
                        <ArrowRight size={16} />
                    </a>
                </div>
            </section>

            <Footer/>
        </main>

    );
};

export default Giftpage;
