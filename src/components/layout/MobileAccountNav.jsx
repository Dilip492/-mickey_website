import { NavLink } from "react-router-dom";
import { Home, ShoppingBag, Gift, Heart, User , Star} from "lucide-react";
import { useAuthContext } from "../../context/AuthContext";

const MOBILE_NAV = [
  { to: "/my-mickeys", label: "Home", icon: Home, end: true },
  { to: "/my-mickeys/orders", label: "Orders", icon: ShoppingBag },
  { to: "/my-mickeys/loyalty", label: "Loyalty", icon: Star },
  { to: "/my-mickeys/gift-cards", label: "GiftCards", icon: Gift },
  // { to: "/my-mickeys/favorites", label: "Favorites", icon: Heart },
  { to: "/my-mickeys/profile", label: "Account", icon: User },
];

export default function MobileAccountNav() {

  const { isAuthenticated } = useAuthContext();
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-cream-200/60 bg-roast pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around px-2">
        {MOBILE_NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to} to={to} end={end}
            className="flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition"
          >
            {({ isActive }) => (
              <>
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${isActive
                    ? "bg-terracotta text-cream-50 shadow-[0_8px_20px_-8px_rgba(179,71,34,0.7)]"
                    : "text-cream-50"
                    }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={isActive ? 2.2 : 1.9} />
                </span>
                <span className={isActive ? "font-semibold text-terracotta" : "text-cream-50"}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}