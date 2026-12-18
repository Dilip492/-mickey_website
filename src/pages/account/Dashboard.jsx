import { Link } from "react-router-dom";
import { Coffee, Gift, Heart, CreditCard, ArrowRight, Sparkles, Clock3 } from "lucide-react";
import LoyaltyCard from "../../components/account/LoyaltyCard.jsx";
import QuickAction from "../../components/account/QuickAction.jsx";
import OrderCard from "../../components/account/OrderCard.jsx";
import FavoriteItemCard from "../../components/account/FavoriteItemCard.jsx";
import RewardCard from "../../components/account/RewardCard.jsx";
import OfferCard from "../../components/account/OfferCard.jsx";
import EventCard from "../../components/account/EventCard.jsx";
import SectionHeading from "../../components/ui/SectionHeading.jsx";
import {
  mockCustomer, mockLoyalty, mockOrders, mockFavorites,
  mockRewards, mockEvents, mockOffers,
} from "../../data/mockdata.js";
import { greetingForHour } from "../../lib/utils.js";
import { useAuthContext } from "../../context/AuthContext.jsx";
import { useOrders } from "../../hooks/useOrders.js";
import { useLoyalty } from "../../hooks/useLoyalty.js";

function ViewAll({ to }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-terracotta transition-all hover:gap-2.5"
    >
      View all
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function Dashboard() {
  const greet = greetingForHour();

  const { user } = useAuthContext();

  const id = user.id;

  const { data: Getorder, isLoading } = useOrders(id);

  const { data: loyalty } = useLoyalty(id);

  const order = Getorder?.data;

  return (
    <div className="space-y-10 sm:space-y-12">

      {/* ================================= */}
      {/* HERO HEADER */}
      {/* ================================= */}
      <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-roast-light via-roast to-roast-dark px-5 py-7 sm:rounded-3xl sm:px-8 sm:py-10">

        {/* Decorative circles */}
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-[#F1DBC2]/10" />
        <div className="absolute -right-5 -top-12 h-52 w-52 rounded-full border border-[#F1DBC2]/10" />

        <div className="relative z-10">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#D9A878] sm:text-xs">
            <span className="inline-block h-px w-6 bg-[#D9A878]/50" />
            {greet}
          </p>

          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[52px]">
            Welcome back,{" "}
            <span className="text-terracotta-light">{user.name}</span>
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F1DBC2]/65 sm:text-base">
            Your next coffee is a little closer.
          </p>

          {/* Quick inline stats */}
          <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              to="/my-mickeys/orders"
              className="inline-flex items-center gap-2 rounded-full border border-[#F1DBC2]/15 bg-[#F1DBC2]/5 px-3.5 py-1.5 text-[11px] font-semibold text-[#F1DBC2] backdrop-blur-sm transition hover:border-[#D9A878]/40 hover:bg-[#F1DBC2]/10 sm:px-4 sm:py-2 sm:text-xs"
            >
              <Clock3 size={13} className="text-[#D9A878]" />
              Recent Orders
            </Link>

            <Link
              to="/my-mickeys/gift-cards"
              className="inline-flex items-center gap-2 rounded-full border border-[#F1DBC2]/15 bg-[#F1DBC2]/5 px-3.5 py-1.5 text-[11px] font-semibold text-[#F1DBC2] backdrop-blur-sm transition hover:border-[#D9A878]/40 hover:bg-[#F1DBC2]/10 sm:px-4 sm:py-2 sm:text-xs"
            >
              <Gift size={13} className="text-[#D9A878]" />
              Gift Cards
            </Link>
          </div>
        </div>
      </header>

      {/* ================================= */}
      {/* LOYALTY HERO */}
      {/* ================================= */}
      <LoyaltyCard loyalty={loyalty?.data} />

      {/* ================================= */}
      {/* QUICK ACTIONS */}
      {/* ================================= */}
      <section>
        <SectionHeading eyebrow="Quick Actions" title="What would you like today?" />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <QuickAction
            icon={Coffee}
            title="Order Again"
            text="Your favourites, ready in a tap."
            cta="Order Now"
            to="/my-mickeys/orders"
          />

          {/* <QuickAction
            icon={Gift}
            title="Rewards"
            text="You have 2 rewards available."
            cta="View Rewards"
            to="/my-mickeys/rewards"
          /> */}

          {/* <QuickAction icon={Heart} title="Favorites" text="Your favourite Mickey's picks." cta="View Favorites" to="/my-mickeys/favorites" /> */}

          <QuickAction
            icon={CreditCard}
            title="Gift Cards"
            text="Check your gift card balances."
            cta="View Cards"
            to="/my-mickeys/gift-cards"
          />
        </div>
      </section>

      {/* ================================= */}
      {/* RECENT ORDER */}
      {/* ================================= */}
      <section>
        <SectionHeading
          eyebrow="Recent Order"
          title="Last time at Mickey's"
          action={<ViewAll to="/my-mickeys/orders" />}
        />

        {isLoading ? (
          <div className="h-32 animate-pulse rounded-2xl bg-[#F6EBDD]" />
        ) : order && order.length > 0 ? (
          <OrderCard order={order[0]} />
        ) : (
          <div className="rounded-2xl border border-dashed border-[#DCCABD] bg-[#FFFCF8] px-5 py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F6EBDD] text-[#9B562E]">
              <Coffee size={24} />
            </div>

            <h3 className="mt-4 font-serif text-lg font-semibold text-[#441D28]">
              No orders yet
            </h3>

            <p className="mx-auto mt-1.5 max-w-xs text-xs text-[#947D71] sm:text-sm">
              Your first Mickey's order is just a tap away.
            </p>
          </div>
        )}
      </section>

      {/* ================================= */}
      {/* FAVORITES (commented out) */}
      {/* ================================= */}
      {/*
      <section>
        <SectionHeading
          eyebrow="Your Favourites"
          title="Picks you'll love again"
          action={<ViewAll to="/my-mickeys/favorites" />}
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {mockFavorites.slice(0, 4).map((f) => <FavoriteItemCard key={f.id} item={f} />)}
        </div>
      </section>
      */}

      {/* ================================= */}
      {/* REWARDS (commented out) */}
      {/* ================================= */}
      {/*
      <section>
        <SectionHeading
          eyebrow="Your Rewards"
          title="Ready when you are"
          action={<ViewAll to="/my-mickeys/rewards" />}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockRewards.slice(0, 3).map((r) => (
            <RewardCard key={r.id} reward={r} userPoints={mockLoyalty.points} />
          ))}
        </div>
      </section>
      */}

      {/* ================================= */}
      {/* EVENTS (commented out) */}
      {/* ================================= */}
      {/*
      <section>
        <SectionHeading
          eyebrow="What's Happening"
          title="At Mickey's this week"
          action={<ViewAll to="/my-mickeys/events" />}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {mockEvents.slice(0, 2).map((e) => <EventCard key={e.id} event={e} />)}
        </div>
      </section>
      */}

      {/* ================================= */}
      {/* OFFERS (commented out) */}
      {/* ================================= */}
      {/*
      <section>
        <SectionHeading
          eyebrow="Just For You"
          title="Personalized offers"
          action={<ViewAll to="/my-mickeys/offers" />}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {mockOffers.slice(0, 2).map((o) => <OfferCard key={o.id} offer={o} />)}
        </div>
      </section>
      */}

    </div>
  );
}