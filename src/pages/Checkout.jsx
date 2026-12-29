
import { useState, useEffect } from "react";
import {
    PaymentForm,
    CreditCard,
    GiftCard
} from "react-square-web-payments-sdk";
import Header from "../components/Header";
import { useAuthContext } from "../context/AuthContext";
import { Coffee, Check } from "lucide-react";
import img from "../assets/Mickey's_Icon.svg"
import { useNavigate } from "react-router-dom";
import { useLoyalty, useLoyaltyRedeem } from "../hooks/useLoyalty";
import toast from "react-hot-toast";




const Checkout = ({ cart,
    onPaymentTokenized,
    onPaymentComplete, }) => {

    const { user } = useAuthContext();



    const navigate = useNavigate();


    const [customerInfo, setCustomerInfo] = useState({
        name: "",
        email: "",
        phone: "",
    });

    useEffect(() => {
        if (user) {
            setCustomerInfo({
                name: user.name || "",
                email: user.email || "",
                phone: user.phone || "",
            });
        }
    }, [user]);

    const [error, setError] = useState("");
    const [paymentStatus, setPaymentStatus] = useState("idle");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [paymentMethod, setPaymentMethod] = useState("card");


    // const [useLoyalty, setUseLoyalty] = useState(false);
    const [isLoyaltyEnabled, setIsLoyaltyEnabled] = useState(false);
    const [redeemPoints, setRedeemPoints] = useState("");
    const [loyaltyLoading, setLoyaltyLoading] = useState(false);

    const { data: loyalty } = useLoyalty(user?.id);

    // console.log("loyalty", loyalty);


    // Use the actual balance returned by your loyalty API
    const availablePoints = Number(loyalty?.data?.points_balance ?? 0);


    // const { mutateAsync: redeemLoyalty, isPending: redeemLoading } = useLoyaltyRedeem();
    const POINTS_PER_DOLLAR = 10;

    const pointsToRedeem = Number(redeemPoints || 0);

    const loyaltyDiscount =
        isLoyaltyEnabled && pointsToRedeem > 0
            ? pointsToRedeem / POINTS_PER_DOLLAR
            : 0;


    const subtotal = cart.reduce(
        (total, item) =>
            total + Number(item.price) * Number(item.quantity),
        0
    );

    const TAX_RATE = 0.13;

    const discountedSubtotal = Math.max(0, subtotal - loyaltyDiscount);

    const taxAmount = discountedSubtotal * TAX_RATE;


    // const finalTotal = Math.max(0, subtotal - loyaltyDiscount);
    const finalTotal = discountedSubtotal + taxAmount;


    const totalItems = cart.reduce(
        (total, item) => total + Number(item.quantity),
        0
    );

    const handleChange = (e) => {
        const { name, value } = e.target;

        setCustomerInfo((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleTokenized = async (token) => {
        if (isSubmitting) return;

        setError("");

        const digits = customerInfo.phone.replace(/\D/g, "");

        const phone =
            digits.length === 11 && digits.startsWith("1")
                ? digits.slice(1)
                : digits;

        if (!customerInfo.name.trim()) {
            setError("Please enter your name.");
            toast.error("Please enter your name.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerInfo.email)) {
            setError("Please enter a valid email address.");
            toast.error("Please enter a valid email address.");
            return;
        }

        if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(phone)) {
            setError("Please enter a valid 10-digit Canadian phone number.");
            toast.error("Please enter a valid 10-digit Canadian phone number.");
            return;
        }

        if (!cart.length) {
            setError("Your cart is empty.");
            toast.error("Your cart is empty.");
            return;
        }

        const points = Number(redeemPoints || 0);

        if (isLoyaltyEnabled) {
            if (!Number.isInteger(points) || points <= 0) {
                setError("Please enter valid loyalty points.");
                toast.error("Please enter valid loyalty points.")
                return;
            }

            if (points > availablePoints) {
                setError("You don't have enough loyalty points.");
                toast.error("You don't have enough loyalty points.")
                return;
            }
        }

        try {
            setIsSubmitting(true);
            setPaymentStatus("processing");

            await onPaymentTokenized({
                name: customerInfo.name.trim(),
                email: customerInfo.email.trim(),
                phone,

                items: cart.map((item) => ({
                    name: item.name,
                    price: Number(item.price),
                    quantity: Number(item.quantity),
                })),

                sourceId: token,
                // Loyalty details
                redeem_points: isLoyaltyEnabled ? Number(redeemPoints) : 0,
            });

            // Both API calls completed successfully
            setPaymentStatus("success");

        } catch (err) {

            setPaymentStatus("idle");

            const status = err?.response?.status;
            const data = err?.response?.data || {};

            const errorCode =
                data?.errors?.[0]?.code ||
                data?.code ||
                err?.code ||
                "";

            const rawMessage = [
                err?.message,
                data?.message,
                data?.errors?.[0]?.detail,
                errorCode,
            ].filter(Boolean).join(" ").toLowerCase();

            const isTimeout =
                err?.code === "ECONNABORTED" ||
                err?.code === "ETIMEDOUT" ||
                err?.code === "ERR_NETWORK" ||
                status === 408 ||
                status === 504 ||
                rawMessage.includes("timeout") ||
                rawMessage.includes("timed out") ||
                rawMessage.includes("network error");

            const isInsufficientFunds =
                rawMessage.includes("insufficient_funds");

            const isCardDeclined =
                rawMessage.includes("card_declined");

            const isInvalidCard =
                rawMessage.includes("invalid_card_data");

            let message;

            if (isTimeout) {
                message =
                    "We couldn't confirm your payment. Your order may already have been created or payment processed. Please don't retry yet. Contact us to verify your payment status.";

                setPaymentStatus("unknown");
            } else if (isInsufficientFunds) {
                message = "Insufficient funds. Please try another card.";
            } else if (isCardDeclined) {
                message = "Your card was declined. Please try another card.";
            } else if (isInvalidCard) {
                message =
                    "Unable to process your card. Please refresh checkout and try again.";
            } else if (status >= 500) {
                message =
                    "Our payment service is temporarily unavailable. Please verify your order status before trying again.";
                setPaymentStatus("unknown");
            } else {
                message =
                    data?.message ||
                    "We couldn't complete your payment. Please contact us if an order was already created.";
            }

            setError(message);
            toast.error(message);

            console.error("Checkout error:", {
                code: errorCode,
                status,
                message: err?.message,
                response: data,
            });

        } finally {
            setIsSubmitting(false);
        }
    };

    return (

        <>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Checkout Form */}
                <div className="lg:col-span-2">
                    <div className="rounded-2xl border border-[#e8ddd2] bg-[#fffaf5] p-6 sm:p-8">

                        <h2 className="text-2xl font-bold text-[#441D28]">
                            Checkout
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Enter your details to complete your order.
                        </p>

                        {/* Customer Details */}
                        <div className="mt-8 space-y-5">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#441D28]">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={customerInfo.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className="w-full rounded-xl border border-[#e8ddd2] bg-white px-4 py-3 outline-none focus:border-[#9B562E]"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#441D28]">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={customerInfo.email}
                                    onChange={handleChange}
                                    placeholder="Enter your Email"
                                    className="w-full rounded-xl border border-[#e8ddd2] bg-white px-4 py-3 outline-none focus:border-[#9B562E]"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#441D28]">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={customerInfo.phone}
                                    onChange={handleChange}
                                    placeholder="000 000-0000"
                                    className="w-full rounded-xl border border-[#e8ddd2] bg-white px-4 py-3 outline-none focus:border-[#9B562E]"
                                    required
                                />
                            </div>
                        </div>


                        {/* LOYALTY POINTS REDEMPTION */}

                        {!(Number(availablePoints) <= 0) && !(paymentMethod === "gift") && (
                            <>
                                <div className="mt-8 rounded-2xl border border-[#9B562E]/20 bg-[#FAEBDD] p-5 sm:p-6">

                                    <div className="flex items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-[#441D28]">
                                                Mickey's Loyalty Rewards
                                            </h3>
                                            <p className="mt-1 text-sm text-[#654B48]">
                                                Redeem your points on this order.
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-[#441D28] px-4 py-2 text-[#F1DBC2] ">
                                            <p className="text-xs">Available Points</p>
                                            <p className="text-xl font-bold">
                                                {availablePoints}
                                            </p>
                                        </div>
                                    </div>

                                    <label className="mt-5 flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={isLoyaltyEnabled}
                                            onChange={(e) => {
                                                setIsLoyaltyEnabled(e.target.checked);
                                                setRedeemPoints("");
                                            }}
                                            disabled={!availablePoints}
                                            className="h-5 w-5 accent-[#441D28]"
                                        />

                                        <span className="font-semibold text-[#441D28]">
                                            Redeem my loyalty points
                                        </span>
                                    </label>

                                    {isLoyaltyEnabled && (
                                        <div className="mt-5">
                                            <label className="mb-2 block text-sm font-semibold text-[#441D28]">
                                                Points to Redeem
                                            </label>

                                            <input
                                                type="number"
                                                min="1"
                                                max={availablePoints}
                                                step="1"
                                                value={redeemPoints}
                                                onChange={(e) => setRedeemPoints(e.target.value)}
                                                placeholder="Enter points"
                                                className="w-full rounded-xl border border-[#D8B99D] bg-white px-4 py-3 outline-none focus:border-[#9B562E]"
                                            />

                                            <p className="mt-2 text-xs text-[#654B48]">
                                                You can redeem up to {availablePoints} points.
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {loyaltyDiscount > 0 && (
                                    <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="font-medium text-gray-700">
                                                Points Redeemed
                                            </span>

                                            <span className="font-bold text-gray-900">
                                                {pointsToRedeem} points
                                            </span>
                                        </div>

                                        <div className="mt-2 flex justify-between">
                                            <span className="font-semibold text-green-700">
                                                Loyalty Discount
                                            </span>

                                            <span className="text-lg font-bold text-green-700">
                                                -${loyaltyDiscount.toFixed(2)} CAD
                                            </span>
                                        </div>
                                    </div>
                                )}

                            </>


                        )}



                        {/* Payment Details */}

                        <div className="mt-9 rounded-2xl border border-[#9B562E]/20 bg-[#FAEBDD] p-5 sm:p-6">

                            <h3 className="text-lg font-bold text-[#441D28]">
                                Payment Details
                            </h3>

                            <p className="mt-1 text-sm text-[#654B48]">
                                Secure card payment powered by Square.
                            </p>



                            {/* with giftcard ui both  */}


                            <div className="mt-5">

                                {/* PAYMENT METHOD TABS */}
                                <div className="mb-4 grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setPaymentMethod("card")}
                                        className={`min-w-0 rounded-lg border px-2 py-3 text-xs font-semibold transition-all duration-300 sm:px-4 sm:py-4 sm:text-sm ${paymentMethod === "card"
                                            ? "border-[#441D28] bg-[#441D28] text-[#F1DBC2]"
                                            : "border-[#D8B99D] bg-[#FAEBDD] text-[#441D28] hover:border-[#9B562E]"
                                            }`}
                                    >
                                        Credit / Debit Card
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setPaymentMethod("gift")}
                                        className={`min-w-0 rounded-lg border px-2 py-3 text-xs font-semibold transition-all duration-300 sm:px-4 sm:py-4 sm:text-sm ${paymentMethod === "gift"
                                            ? "border-[#441D28] bg-[#441D28] text-[#F1DBC2]"
                                            : "border-[#D8B99D] bg-[#FAEBDD] text-[#441D28] hover:border-[#9B562E]"
                                            }`}
                                    >
                                        Gift Card
                                    </button>

                                </div>

                                {/* PAYMENT FORM */}
                                <div className="rounded-lg bg-[#FAEBDD] p-1">

                                    <PaymentForm
                                        applicationId={import.meta.env.VITE_SQUARE_APP_ID}
                                        locationId={import.meta.env.VITE_SQUARE_LOCATION_ID}
                                        cardTokenizeResponseReceived={handleTokenized}
                                    >

                                        {paymentMethod === "card" ? (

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

                                        ) : (

                                            <GiftCard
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

                                        )}

                                    </PaymentForm>

                                </div>

                            </div>



                            {/* <div className="mt-5">
                                <div className="rounded-lg bg-[#FAEBDD]">
                                    <PaymentForm
                                        applicationId={import.meta.env.VITE_SQUARE_APP_ID}
                                        locationId={import.meta.env.VITE_SQUARE_LOCATION_ID}
                                        // cardTokenizeResponseReceived={handleTokenized}
                                        cardTokenizeResponseReceived={(token, buyer) => {
                                            console.log("========== CARD PAYMENT ==========");
                                            console.log("Card Token:", token);
                                            console.log("Buyer:", buyer);

                                            handleTokenized(token, buyer);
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
                                        <GiftCard />
                                    </PaymentForm>
                                </div>
                            </div> */}


                        </div>




                        {error && (
                            <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </p>
                        )}
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 rounded-2xl border border-[#e8ddd2] bg-[#fffaf5] p-6">

                        <h3 className="text-xl font-bold text-[#441D28]">
                            Your Order
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            {totalItems} items in your cart
                        </p>

                        <div className="mt-6 space-y-4">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex justify-between gap-3 text-sm"
                                >
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-14 w-14 rounded-xl object-cover"
                                        />

                                        <div className="min-w-0 flex-1">
                                            <p className="font-semibold text-[#441D28]">
                                                {item.name}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Qty: {item.quantity}
                                            </p>
                                        </div>

                                    </div>
                                    <p className="font-semibold text-[#441D28]">
                                        ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 space-y-3 border-t border-[#e8ddd2] pt-5">

                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)} </span>
                            </div>

                            {loyaltyDiscount > 0 && (
                                <div className="flex justify-between text-sm font-semibold text-green-700">
                                    <span>Loyalty Discount</span>
                                    <span>-${loyaltyDiscount.toFixed(2)} </span>
                                </div>
                            )}

                            {/* Tax */}
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>HST (13%)</span>
                                <span>${taxAmount.toFixed(2)} </span>
                            </div>

                            <div className="flex justify-between text-lg font-bold text-[#441D28]">
                                <span>Total</span>
                                <span>${finalTotal.toFixed(2)} </span>
                            </div>
                        </div>
                        <p className="mt-5 text-xs leading-relaxed text-gray-500">
                            Your payment will be securely processed through Square.
                        </p>
                    </div>
                </div>
            </div>


            {/* PAYMENT STATUS POPUP */}
            {paymentStatus !== "idle" && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#441D28]/60 px-4 backdrop-blur-sm">

                    <div className="w-full max-w-md rounded-3xl border border-[#9B562E]/15 bg-[#FFFaf5] p-8 text-center shadow-2xl">

                        {paymentStatus === "processing" ? (
                            <>
                                {/* Processing animation */}

                                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">

                                    <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#9B562E]/20 border-t-[#441D28]" />

                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F1DBC2]">
                                        <img
                                            src={img}
                                            alt="Mickey's"
                                            className="h-full w-full rounded-full object-cover"
                                        />
                                    </div>

                                </div>

                                <h2 className="mt-7 text-2xl font-bold text-[#441D28]">
                                    Processing Your Order
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-[#987B70]">
                                    Please wait while we securely process your payment.
                                    This may take a few moments.
                                </p>

                                <div className="mt-7 flex justify-center gap-2">
                                    <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#441D28]" />
                                    <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#9B562E] [animation-delay:150ms]" />
                                    <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#E7B25A] [animation-delay:300ms]" />
                                </div>

                                <p className="mt-6 text-xs text-gray-400">
                                    Please don't close this window or refresh the page.
                                </p>
                            </>
                        ) : (
                            <>
                                {/* Success animation */}

                                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">

                                    <Check
                                        size={52}
                                        strokeWidth={2.5}
                                        className="animate-[bounce_0.5s_ease-out] text-green-600"
                                    />
                                </div>

                                <h2 className="mt-7 text-2xl font-bold text-[#441D28]">
                                    Payment Successful!
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-[#987B70]">
                                    Thank you for ordering with Mickey's Café & Lounge.
                                    Your order has been received and is being prepared.
                                </p>

                                <div className="mt-7 rounded-xl bg-[#F1DBC2]/60 p-4">
                                    <p className="text-sm font-semibold text-[#441D28]">
                                        We appreciate your order!
                                    </p>
                                    <p className="mt-1 text-xs text-[#987B70]">
                                        We look forward to seeing you.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        onPaymentComplete();
                                        navigate("/my-mickeys/orders");
                                    }}
                                    className="mt-7 w-full rounded-full bg-[#441D28] px-6 py-3.5 text-sm font-bold text-[#F1DBC2] transition hover:bg-[#9B562E]"
                                >
                                    View My Order
                                </button>
                            </>
                        )}

                    </div>
                </div>
            )}

        </>

    );
};

export default Checkout;
