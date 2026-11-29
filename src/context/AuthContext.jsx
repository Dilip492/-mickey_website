
import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from "react";
import { ProfileApi } from "../api/authapi";

// import {  } from "../api/authapi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [authError, setAuthError] = useState(null);

    // Restore authentication when application loads
    const checkAuth = useCallback(async () => {

        const token = localStorage.getItem("token");

        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        }

        setLoading(true);
        setAuthError(null);

        try {

            const response = await ProfileApi();

            if (response?.success && response?.user) {
                setUser(response.user);
            } else {
                setUser(null);
                localStorage.removeItem("token");
            }

        } catch (error) {

            if (error.response?.status === 401) {
                // Token expired or invalid
                setUser(null);
                localStorage.removeItem("token");
            } else {
                // Network/server error: don't destroy a valid token
                setAuthError("Unable to verify your session.");
            }

        } finally {
            setLoading(false);
        }

    }, []);

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    // Logout
    // const logout = async () => {

    //     try {
    //         await LogoutApi();
    //     } catch (error) {
    //         console.error("Logout API error:", error);
    //     } finally {
    //         localStorage.removeItem("token");
    //         setUser(null);
    //         setAuthError(null);
    //     }

    // };

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                authError,
                isAuthenticated: Boolean(user),
                // logout,
                checkAuth,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuthContext must be used inside AuthProvider"
        );
    }

    return context;
}
