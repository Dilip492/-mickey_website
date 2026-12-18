import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import OrderCard from "../../components/account/OrderCard.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import { mockOrders } from "../../data/mockdata.js"; import { useOrders } from "../../hooks/useOrders.js";
import { useAuthContext } from "../../context/AuthContext.jsx";
import { data } from "react-router-dom";
;

const FILTERS = ["All", "COMPLETED", "Cancelled",];

export default function Orders() {
  const [filter, setFilter] = useState("All");

  const { user } = useAuthContext();

  const id = user.id;

  console.log("id", id)

  const { data: Getorder, isLoading } = useOrders(id);

  const order = Getorder?.data

  const filtered = order?.filter((o) => filter === "All" || o.square_response?.status === filter);
  console.log("getorder", order);

  if (isLoading || !order) {
    return <div>Loading orders...</div>;
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Your Orders</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-plum">Order History</h1>
        <p className="mt-2 text-plum/60">Every visit, every memory.</p>
      </header>

      <div className="flex flex-wrap gap-2">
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

      <div className="space-y-4">
        {/* Check if it's an array and has elements */}
        {Array.isArray(filtered) && filtered?.length > 0 ? (
          filtered?.map((o) => <OrderCard key={o.id} order={o} />)
        ) : (
          <EmptyState
            icon={ShoppingBag}
            title={
              filter === "All"
                ? "No orders yet"
                : filter === "Completed"
                  ? "No completed orders"
                  : filter === "Pending"
                    ? "No pending orders"
                    : `No ${filter.toLowerCase()} orders`
            }
            description={
              filter === "All"
                ? "Your first Mickey's order is just a tap away."
                : `You don't have any ${filter.toLowerCase()} orders yet.`
            }
          />
        )}
      </div>

    </div>
  );
}