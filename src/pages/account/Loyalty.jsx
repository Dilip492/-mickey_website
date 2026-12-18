import { useState } from "react";
import LoyaltyCard from "../../components/account/LoyaltyCard.jsx";
import ActivityTimeline from "../../components/account/ActivityTimeline.jsx";
import SectionHeading from "../../components/ui/SectionHeading.jsx";
import { mockLoyalty, mockActivity } from "../../data/mockdata.js";
// import { useLoyalty } from "../../hooks/useOrders.js";
import { useAuthContext } from "../../context/AuthContext.jsx";
import { useHistoryloyalty, useLoyalty } from "../../hooks/useLoyalty.js";
import { useOrders } from "../../hooks/useOrders.js";
// import { boolean } from "zod";

const FILTERS = ["All", "Earned", "Redeemed"];

export default function Loyalty() {
  const [filter, setFilter] = useState("All");

  const { user } = useAuthContext();

  const id = user.id;

  const { data: loyalty } = useLoyalty(id);

  const { data: loyaltyHistory } = useHistoryloyalty(id);

  const { data: Getorder, isLoading } = useOrders(id);

  const order = Getorder?.data





  const history = (loyaltyHistory?.data || []).map((item) => {
    const matchedOrder = order.find((o) => o.square_order_id === item.order_id);

    return {
      ...item,
      order_name: matchedOrder?.items.map((item) => item.name).filter(Boolean).join(", ") ||
        matchedOrder?.reference_id || null,
    };

  })

  // const history = (loyaltyHistory?.data || []).map((item) => {
  //   const matchedOrder = (order || []).find(
  //     (o) => o.square_order_id === item.order_id
  //   );

  //   return {
  //     ...item,
  //     order_name:
  //       matchedOrder?.items
  //         ?.map((product) => product.name)
  //         .filter(Boolean)
  //         .join(", ") ||
  //       matchedOrder?.reference_id ||
  //       null,
  //   };
  // });

  const filtered = history.filter((item) => {
    const type = item.type?.toUpperCase();
    const points = Number(item.points || 0);

    if (filter === "All") return true;

    if (filter === "Earned") {
      return (
        type === "ACCUMULATE_POINTS" ||
        type === "ACCUMULATE_PROMOTIONAL_POINTS"
      );
    }

    if (filter === "Redeemed") {
      return (
        type === "ADJUST_POINTS" &&
        points < 0
      );
    }

    return true;
  });







  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Loyalty</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-plum">Your Points</h1>
      </header>

      <LoyaltyCard loyalty={loyalty?.data} />

      <section>
        <SectionHeading eyebrow="Activity" title="Loyalty Activity" />
        <div className="mb-4 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition min-h-[40px] ${filter === f ? "bg-plum text-cream" : "bg-cream-100 text-plum hover:bg-cream-200"
                }`}
            >
              {f}
            </button>
          ))}
        </div>
        <ActivityTimeline items={filtered} />
      </section>
    </div>
  );
}