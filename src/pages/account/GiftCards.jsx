import { useState } from "react";
import GiftCard from "../../components/account/GiftCard.jsx";
import Button from "../../components/ui/Button.jsx";
import { useAuthContext } from "../../context/AuthContext.jsx";
import { usegetMyGiftcards, useLinkGiftCard } from "../../hooks/useGiftCard.js";
import { formatDate } from "../../lib/utils.js";

import {
  Gift,
  Send,
  Mail,
  CalendarDays,
  Sparkles,
  Wallet,
  Clock3,
  Coffee,
  Search,
  X,
  Link2,
  Plus,
  CreditCard,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
// import { linkGiftCard } from "../../api/giftcardApi.js";
import toast from "react-hot-toast";

export default function GiftCards() {
  const { user } = useAuthContext();

  const navigate = useNavigate();

  const {
    data: giftcard,
    isLoading,
    isError,
  } = usegetMyGiftcards(user?.id);

  console.log("giftcard", giftcard);

  const { mutate: LinkGiftCard } = useLinkGiftCard();

  //  const {
  //          mutate: purchaseGiftCard,
  //          isPending,
  //          isSuccess,
  //          isError,
  //          error
  //      } = usePurchaseGiftCard();

  const cards = giftcard?.data || [];

  const sentCards = cards.filter(
    (card) => card.recipient_name || card.recipient_email
  );

  const receivedCards = cards.filter(
    (card) => !card.recipient_name && !card.recipient_email
  );

  const [activeTab, setActiveTab] = useState("sent");
  const [search, setSearch] = useState("");

  // Link gift card modal state
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkCode, setLinkCode] = useState("");
  const [linkError, setLinkError] = useState("");
  const [linkSuccess, setLinkSuccess] = useState("");

  // Add funds modal state
  const [fundsModalOpen, setFundsModalOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [fundAmount, setFundAmount] = useState("");
  const [fundError, setFundError] = useState("");
  const [fundSuccess, setFundSuccess] = useState("");

  const filteredSentCards = sentCards.filter((card) => {
    const query = search.toLowerCase();

    return (
      (card.recipient_name || "").toLowerCase().includes(query) ||
      (card.recipient_email || "").toLowerCase().includes(query)
    );
  });

  const totalGiftValue = sentCards.reduce(
    (total, card) => total + Number(card.balance || 0),
    0
  );

  const getStatusStyle = (status) => {
    switch (String(status || "").toUpperCase()) {
      case "ACTIVE":
        return "bg-[#EAF3E8] text-[#477348]";

      case "REDEEMED":
        return "bg-[#E9EFF9] text-[#496A9C]";

      case "PENDING":
        return "bg-[#FFF2DC] text-[#A36B24]";

      case "CANCELLED":
      case "CANCELED":
        return "bg-red-50 text-red-600";

      default:
        return "bg-[#F3EDE7] text-[#806B63]";
    }
  };

  // ---- Link gift card handler ----
  const handleLinkGiftCard = async (e) => {
    e.preventDefault();
    setLinkError("");
    setLinkSuccess("");

    const trimmed = linkCode.trim();

    if (!trimmed) {
      setLinkError("Please enter a gift card code.");
      return;
    }

    if (trimmed.length < 6) {
      setLinkError("Gift card codes are at least 6 characters long.");
      return;
    }

    const payload = {
      "gan": trimmed,
      "user_id": user.id
    };

    // TODO: Replace with your actual API mutation
    // await linkGiftCard({ code: trimmed, userId: user?.id });

    try {

      LinkGiftCard(payload, {
        onSuccess: (response) => {
          const result = response?.data?.data ?? response?.data ?? response;

          console.log("Gift card linked:", result);

          setLinkSuccess("Gift card linked successfully!");
          toast.success("Gift card linked successfully!")
          setLinkCode("");
        },

        onError: (error) => {
          console.error("Gift card link failed:", error);

          setLinkError(
            error?.response?.data?.message ||
            "Unable to link gift card. Please check your gift card code."
          );

          toast.error("Unable to link gift card. Please check your gift card code.");
        },
      });

    } catch (error) {
      toast.error("Unable to link gift card. Please check your gift card code." || error.message);
    }


    // setLinkSuccess("Gift card linked successfully!");
    // setLinkCode("");
    // setTimeout(() => {
    //   setLinkModalOpen(false);
    //   setLinkSuccess("");
    // }, 1400);
  };

  // ---- Add funds handler ----
  const handleAddFunds = (e) => {
    e.preventDefault();
    setFundError("");
    setFundSuccess("");

    const amount = Number(fundAmount);

    if (!selectedCard) {
      setFundError("Please select a gift card.");
      return;
    }

    if (!fundAmount || isNaN(amount) || amount <= 0) {
      setFundError("Enter a valid amount greater than 0.");
      return;
    }

    if (amount > 1000) {
      setFundError("Maximum top-up is $1,000.00 CAD.");
      return;
    }

    // TODO: Replace with your actual API mutation
    // await addFundsToCard({ cardId: selectedCard.id, amount, userId: user?.id });
    setFundSuccess(`$${amount.toFixed(2)} added to your gift card!`);
    setFundAmount("");
    setTimeout(() => {
      setFundsModalOpen(false);
      setFundSuccess("");
      setSelectedCard(null);
    }, 1400);
  };

  const openAddFunds = (card) => {
    setSelectedCard(card);
    setFundAmount("");
    setFundError("");
    setFundSuccess("");
    setFundsModalOpen(true);
  };

  return (
    <div className="space-y-6 pb-8 sm:space-y-8">

      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-roast-light via-roast to-roast-dark px-4 py-6 sm:rounded-3xl sm:px-9 sm:py-10">

        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-[#F1DBC2]/10" />
        <div className="absolute -right-5 -top-12 h-52 w-52 rounded-full border border-[#F1DBC2]/10" />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-[#D9A878]">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em]">
                A little something special
              </p>
            </div>

            <h1 className="mt-2 text-2xl text-[#F1DBC2] sm:mt-3 sm:text-4xl">
              Gift Cards
            </h1>

            <p className="mt-2 max-w-md text-xs leading-5 text-[#F1DBC2]/65 sm:mt-3 sm:text-sm sm:leading-6">
              Keep your favourite moments close and share
              something special with the people you love.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
            <Button
              variant="outline"
              onClick={() => setLinkModalOpen(true)}
              className="w-full justify-center text-xs text-cream-50 cursor-pointer sm:w-auto sm:text-sm"
            >
              <span className="flex items-center gap-1.5">
                <Link2 size={14} />
                Link Gift Card
              </span>
            </Button>

            <Button
              variant="copper"
              className="w-full justify-center text-xs text-cream-50 cursor-pointer sm:w-auto sm:text-sm"

              onClick={() => navigate("/gift")}
            >
              <span className="flex items-center gap-1.5">
                <Gift size={14} />
                Buy a Gift Card
              </span>
            </Button>
          </div>
        </div>
      </header>


      {/* ================================= */}
      {/* OVERVIEW CARDS */}
      {/* ================================= */}

      <section className="grid grid-cols-3 gap-2 sm:gap-4">

        {/* Total Cards */}
        <div className="rounded-xl border border-[#E8D9CA] bg-white p-3 transition hover:shadow-md sm:rounded-2xl sm:p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6EBDD] text-[#9B562E] sm:h-11 sm:w-11 sm:rounded-xl">
              <Wallet size={16} className="sm:hidden" />
              <Wallet size={21} className="hidden sm:block" />
            </div>
            <span className="hidden text-[10px] font-bold uppercase tracking-wider text-[#A28E82] sm:inline">
              Overview
            </span>
          </div>

          <p className="mt-3 text-[10px] text-[#806B63] sm:mt-5 sm:text-sm">
            Total Gift Cards
          </p>

          <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#441D28] sm:mt-1 sm:text-3xl">
            {isLoading ? "—" : cards.length}
          </h3>
        </div>


        {/* Sent Cards */}
        <div className="rounded-xl border border-[#E8D9CA] bg-white p-3 transition hover:shadow-md sm:rounded-2xl sm:p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6EBDD] text-[#9B562E] sm:h-11 sm:w-11 sm:rounded-xl">
              <Send size={16} className="sm:hidden" />
              <Send size={21} className="hidden sm:block" />
            </div>
            <span className="hidden text-[10px] font-bold uppercase tracking-wider text-[#A28E82] sm:inline">
              Gifting
            </span>
          </div>

          <p className="mt-3 text-[10px] text-[#806B63] sm:mt-5 sm:text-sm">
            Gifts Sent
          </p>

          <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#441D28] sm:mt-1 sm:text-3xl">
            {isLoading ? "—" : sentCards.length}
          </h3>
        </div>


        {/* Gift Value */}
        <div className="rounded-xl border border-[#E8D9CA] bg-white p-3 transition hover:shadow-md sm:rounded-2xl sm:p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6EBDD] text-[#9B562E] sm:h-11 sm:w-11 sm:rounded-xl">
              <Gift size={16} className="sm:hidden" />
              <Gift size={21} className="hidden sm:block" />
            </div>
            <span className="hidden text-[10px] font-bold uppercase tracking-wider text-[#A28E82] sm:inline">
              CAD
            </span>
          </div>

          <p className="mt-3 text-[10px] text-[#806B63] sm:mt-5 sm:text-sm">
            Sent Balance
          </p>

          <h3 className="mt-0.5 font-serif text-lg font-semibold text-[#441D28] sm:mt-1 sm:text-3xl">
            ${isLoading ? "—" : totalGiftValue.toFixed(2)}
          </h3>
        </div>

      </section>


      {/* ================================= */}
      {/* GIFT CARD TABS */}
      {/* ================================= */}

      <section>

        <div className="flex flex-col gap-4 border-b border-[#E8D9CA]">
          <div className="flex gap-4 overflow-x-auto sm:gap-6">
            <button
              onClick={() => setActiveTab("sent")}
              className={`relative whitespace-nowrap pb-3 text-xs font-semibold transition sm:pb-4 sm:text-sm ${activeTab === "sent"
                ? "text-[#441D28]"
                : "text-[#A28E82] hover:text-[#441D28]"
                }`}
            >
              <span className="flex items-center gap-1.5 sm:gap-2">
                <Send size={14} className="sm:hidden" />
                <Send size={16} className="hidden sm:block" />
                Gifts I've Sent
                <span className="rounded-full bg-[#F6EBDD] px-1.5 py-0.5 text-[9px] sm:px-2 sm:text-[10px]">
                  {sentCards.length}
                </span>
              </span>

              {activeTab === "sent" && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#9B562E]" />
              )}
            </button>


            <button
              onClick={() => setActiveTab("received")}
              className={`relative whitespace-nowrap pb-3 text-xs font-semibold transition sm:pb-4 sm:text-sm ${activeTab === "received"
                ? "text-[#441D28]"
                : "text-[#A28E82] hover:text-[#441D28]"
                }`}
            >
              <span className="flex items-center gap-1.5 sm:gap-2">
                <Wallet size={14} className="sm:hidden" />
                <Wallet size={16} className="hidden sm:block" />
                My Gift Cards
                <span className="rounded-full bg-[#F6EBDD] px-1.5 py-0.5 text-[9px] sm:px-2 sm:text-[10px]">
                  {receivedCards.length}
                </span>
              </span>

              {activeTab === "received" && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#9B562E]" />
              )}
            </button>
          </div>
        </div>


        {/* ================================= */}
        {/* SENT GIFT CARDS */}
        {/* ================================= */}

        {activeTab === "sent" && (
          <div className="space-y-4 pt-4 sm:space-y-5 sm:pt-6">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#441D28] sm:text-xl">
                  Gifts You've Shared
                </h2>

                <p className="mt-0.5 text-[11px] text-[#947D71] sm:mt-1 sm:text-xs">
                  A little happiness sent to someone special.
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A28E82]"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search recipients..."
                  className="w-full rounded-xl border border-[#E8D9CA] bg-white py-2 pl-9 pr-4 text-xs text-[#441D28] outline-none transition focus:border-[#9B562E] sm:py-2.5 sm:text-sm"
                />
              </div>
            </div>


            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-32 animate-pulse rounded-2xl bg-[#F6EBDD]"
                  />
                ))}
              </div>
            ) : isError ? (
              <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center sm:p-8">
                <p className="text-xs text-red-600 sm:text-sm">
                  Unable to load your gift cards. Please try again.
                </p>
              </div>
            ) : filteredSentCards.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-2">
                {filteredSentCards.map((card) => (
                  <div
                    key={card.id}
                    className="group relative overflow-hidden rounded-xl border border-[#E8D9CA] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C69B77] hover:shadow-[0_12px_30px_rgba(68,29,40,0.07)] sm:rounded-2xl sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-2 sm:gap-3">
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F6EBDD] text-[#9B562E] transition group-hover:bg-[#441D28] group-hover:text-[#F1DBC2] sm:h-12 sm:w-12 sm:rounded-2xl">
                          <Gift size={19} className="sm:hidden" />
                          <Gift size={23} className="hidden sm:block" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#A28E82] sm:text-[10px]">
                            Sent to
                          </p>

                          <h3 className="mt-0.5 truncate text-sm font-semibold text-[#441D28] sm:mt-1 sm:text-base">
                            {card.recipient_name || "Gift Recipient"}
                          </h3>
                        </div>
                      </div>

                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider sm:px-3 sm:py-1 sm:text-[10px] ${getStatusStyle(card.status)}`}>
                        {card.status || "Pending"}
                      </span>
                    </div>


                    <div className="mt-3 flex items-center gap-2 text-[11px] text-[#806B63] sm:mt-5 sm:text-xs">
                      <Mail size={13} className="shrink-0 text-[#9B562E]" />
                      <span className="truncate">
                        {card.recipient_email || "Email unavailable"}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-[11px] text-[#806B63] sm:mt-5 sm:text-xs">
                      <Mail size={13} className="shrink-0 text-[#9B562E]" />
                      <span className="truncate">
                        {card.gan || "Email unavailable"}
                      </span>
                    </div>



                    {card.message && (
                      <div className="mt-3 rounded-lg bg-[#FBF6F0] p-2.5 sm:mt-4 sm:rounded-xl sm:p-3">
                        <p className="text-[11px] italic leading-relaxed text-[#806B63] sm:text-xs">
                          "{card.message}"
                        </p>
                      </div>
                    )}


                    <div className="my-3 border-t border-dashed border-[#E8D9CA] sm:my-4" />


                    <div className="flex items-end justify-between gap-2 sm:gap-3">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-wider text-[#A28E82] sm:text-[10px]">
                          Gift Balance
                        </p>

                        <p className="mt-0.5 font-serif text-xl font-semibold text-[#441D28] sm:mt-1 sm:text-2xl">
                          ${Number(card.balance || 0).toFixed(2)}
                          <span className="ml-1 font-sans text-[10px] font-normal text-[#947D71] sm:text-xs">
                            CAD
                          </span>
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="flex items-center justify-end gap-1 text-[10px] text-[#947D71] sm:text-xs">
                          <CalendarDays size={12} />
                          {card.purchased_at
                            ? new Date(card.purchased_at).toLocaleString("en-CA", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            })
                            : "Date unavailable"}
                        </p>

                        {card.delivery_status && (
                          <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#9B562E] sm:mt-2 sm:text-[10px]">
                            {card.delivery_status}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#DCCABD] bg-[#FFFCF8] px-4 py-10 text-center sm:rounded-3xl sm:px-5 sm:py-12">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F6EBDD] text-[#9B562E] sm:h-16 sm:w-16">
                  <Gift size={25} className="sm:hidden" />
                  <Gift size={29} className="hidden sm:block" />
                </div>

                <h3 className="mt-4 font-serif text-lg font-semibold text-[#441D28] sm:mt-5 sm:text-xl">
                  No Gifts Sent Yet
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-[#947D71] sm:text-sm sm:leading-6">
                  Every thoughtful gesture starts somewhere.
                  Send a Mickey's gift card to someone special.
                </p>

                <div className="mt-5 sm:mt-6">
                  <Button variant="copper" className="cursor-pointer text-xs sm:text-sm">
                    <span className="flex items-center gap-1.5 sm:gap-2">
                      <Gift size={14} className="sm:hidden" />
                      <Gift size={16} className="hidden sm:block" />
                      Send a Gift
                    </span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}


        {/* ================================= */}
        {/* MY GIFT CARDS */}
        {/* ================================= */}

        {activeTab === "received" && (
          <div className="pt-4 sm:pt-6">

            <div className="mb-4 flex flex-col gap-2 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#441D28] sm:text-xl">
                  Your Collection
                </h2>

                <p className="mt-0.5 text-[11px] text-[#947D71] sm:mt-1 sm:text-xs">
                  Gift cards linked to your Mickey's account.
                </p>
              </div>

              <Button
                variant="outline"
                onClick={() => {
                  setFundsModalOpen(true);
                  setSelectedCard(receivedCards[0] || null);
                  setFundAmount("");
                  setFundError("");
                  setFundSuccess("");
                }}
                disabled={receivedCards.length === 0}
                className="cursor-pointer text-xs disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
              >
                <span className="flex items-center gap-1.5">
                  <Plus size={14} />
                  Add Funds
                </span>
              </Button>
            </div>

            {isLoading ? (
              <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-48 animate-pulse rounded-2xl bg-[#F6EBDD]"
                  />
                ))}
              </div>
            ) : receivedCards.length > 0 ? (
              <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
                {receivedCards.map((card) => (
                  <div key={card.id} className="space-y-2">
                    <GiftCard card={card} />

                    <button
                      onClick={() => openAddFunds(card)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E8D9CA] bg-white py-2 text-xs font-semibold text-[#9B562E] transition hover:border-[#C69B77] hover:bg-[#FBF6F0] sm:py-2.5 sm:text-sm"
                    >
                      <Plus size={14} />
                      Add Funds
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#DCCABD] bg-[#FFFCF8] px-4 py-10 text-center sm:rounded-3xl sm:px-5 sm:py-12">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F6EBDD] text-[#9B562E] sm:h-16 sm:w-16">
                  <Wallet size={24} className="sm:hidden" />
                  <Wallet size={28} className="hidden sm:block" />
                </div>

                <h3 className="mt-4 font-serif text-lg font-semibold text-[#441D28] sm:mt-5 sm:text-xl">
                  No Linked Gift Cards
                </h3>

                <p className="mt-2 text-xs text-[#947D71] sm:text-sm">
                  Add a gift card to your account to see it here.
                </p>

                <div className="mt-5 sm:mt-6">
                  <Button
                    variant="copper"
                    onClick={() => setLinkModalOpen(true)}
                    className="cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-1.5">
                      <Link2 size={14} />
                      Link Gift Card
                    </span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>


      {/* ================================= */}
      {/* FOOTER BRAND MESSAGE */}
      {/* ================================= */}

      <div className="rounded-xl border border-[#E8D9CA] bg-[#F6EBDD] p-4 sm:rounded-2xl sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#441D28] text-[#F1DBC2] sm:h-11 sm:w-11">
            <Coffee size={18} className="sm:hidden" />
            <Coffee size={20} className="hidden sm:block" />
          </div>

          <div>
            <h3 className="font-serif text-sm font-semibold text-[#441D28] sm:text-base">
              Meet Me at Mickey's
            </h3>

            <p className="mt-0.5 text-[11px] text-[#806B63] sm:mt-1 sm:text-xs">
              Good mornings. Great evenings. And thoughtful gifts in between.
            </p>
          </div>
        </div>
      </div>


      {/* ================================= */}
      {/* LINK GIFT CARD MODAL */}
      {/* ================================= */}

      {linkModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setLinkModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EBDD] text-[#9B562E]">
                  <Link2 size={20} />
                </div>

                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#441D28]">
                    Link Gift Card
                  </h3>
                  <p className="text-[11px] text-[#947D71]">
                    Add a gift card to your account
                  </p>
                </div>
              </div>

              <button
                onClick={() => setLinkModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#A28E82] transition hover:bg-[#F6EBDD] hover:text-[#441D28]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleLinkGiftCard} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#441D28]">
                  Gift Card Code
                </label>

                <input
                  type="text"
                  value={linkCode}
                  onChange={(e) => setLinkCode(e.target.value)}
                  placeholder="e.g. MICKEY-XXXX-XXXX"
                  className="w-full rounded-xl border border-[#E8D9CA] bg-white px-4 py-2.5 text-sm text-[#441D28] outline-none transition focus:border-[#9B562E]"
                />

                {linkError && (
                  <p className="mt-1.5 text-[11px] text-red-600">{linkError}</p>
                )}

                {linkSuccess && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#477348]">
                    <CheckCircle2 size={13} />
                    {linkSuccess}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLinkModalOpen(false)}
                  className="flex-1 cursor-pointer text-xs sm:text-sm"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  variant="copper"
                  className="flex-1 cursor-pointer text-xs sm:text-sm"
                >
                  <span className="flex items-center justify-center gap-1.5">
                    <Link2 size={14} />
                    Link Card
                  </span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* ================================= */}
      {/* ADD FUNDS MODAL */}
      {/* ================================= */}

      {fundsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setFundsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EBDD] text-[#9B562E]">
                  <CreditCard size={20} />
                </div>

                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#441D28]">
                    Add Funds
                  </h3>
                  <p className="text-[11px] text-[#947D71]">
                    Top up your gift card balance
                  </p>
                </div>
              </div>

              <button
                onClick={() => setFundsModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#A28E82] transition hover:bg-[#F6EBDD] hover:text-[#441D28]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddFunds} className="mt-5 space-y-4">
              {receivedCards.length > 1 && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#441D28]">
                    Select Gift Card
                  </label>

                  <select
                    value={selectedCard?.id || ""}
                    onChange={(e) => {
                      const card = receivedCards.find(
                        (c) => String(c.id) === e.target.value
                      );
                      setSelectedCard(card || null);
                    }}
                    className="w-full rounded-xl border border-[#E8D9CA] bg-white px-4 py-2.5 text-sm text-[#441D28] outline-none transition focus:border-[#9B562E]"
                  >
                    {receivedCards.map((card) => (
                      <option key={card.id} value={card.id}>
                        {card.code || `Card #${card.id}`} — $
                        {Number(card.balance || 0).toFixed(2)} CAD
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {selectedCard && (
                <div className="rounded-xl bg-[#FBF6F0] p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#806B63]">Current Balance</span>
                    <span className="font-semibold text-[#441D28]">
                      ${Number(selectedCard.balance || 0).toFixed(2)} CAD
                    </span>
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#441D28]">
                  Amount (CAD)
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#9B562E]">
                    $
                  </span>

                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={fundAmount}
                    onChange={(e) => setFundAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full rounded-xl border border-[#E8D9CA] bg-white py-2.5 pl-8 pr-4 text-sm text-[#441D28] outline-none transition focus:border-[#9B562E]"
                  />
                </div>

                <div className="mt-2 flex gap-2">
                  {[10, 25, 50, 100].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setFundAmount(String(amt))}
                      className="flex-1 rounded-lg border border-[#E8D9CA] bg-white py-1.5 text-[11px] font-semibold text-[#806B63] transition hover:border-[#C69B77] hover:text-[#9B562E]"
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                {fundError && (
                  <p className="mt-1.5 text-[11px] text-red-600">{fundError}</p>
                )}

                {fundSuccess && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#477348]">
                    <CheckCircle2 size={13} />
                    {fundSuccess}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setFundsModalOpen(false)}
                  className="flex-1 cursor-pointer text-xs sm:text-sm"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  variant="copper"
                  className="flex-1 cursor-pointer text-xs sm:text-sm"
                >
                  <span className="flex items-center justify-center gap-1.5">
                    <Plus size={14} />
                    Add Funds
                  </span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}