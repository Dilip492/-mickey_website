
import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { useAuthContext } from "../context/AuthContext";

export default function ProtectedRoute() {

  const {
    isAuthenticated,
    loading,
    authError,
    checkAuth,
  } = useAuthContext();

  const location = useLocation();


  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#F1DBC2]">

        {/* Loader */}
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#9B562E]/20 border-t-[#441D28]" />

          <div className="h-8 w-8 animate-pulse rounded-full bg-[#441D28]/10" />
        </div>

        {/* Loading Text */}
        <div className="text-center space-y-2">
          <h2 className="font-semibold text-lg tracking-wide text-[#441D28]">
            Verifying Your Account
          </h2>

          <p className="text-sm text-[#9B562E]">
            Checking your authentication status...
          </p>
        </div>

      </div>
    );
  }


  if (authError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3">
        <p>{authError}</p>

        <button onClick={checkAuth}>
          Try Again
        </button>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}
