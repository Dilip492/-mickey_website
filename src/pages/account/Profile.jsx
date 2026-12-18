
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";

import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import { useAuthContext } from "../../context/AuthContext.jsx";
import { useUpdateProfile } from "../../hooks/useAuth.js";
import { Sparkles, X, CheckCircle2, LogOut } from "lucide-react";
import LogoutModal from "../../components/LogoutModal.jsx";
import { LogoutApi } from "../../api/authapi.js";
// import { useAuthContext } from "../../context/AuthContext.jsx";/
// import { useUpdateProfile } from "../../hooks/useUpdateProfile.js";

const schema = z.object({
    firstName: z.string().min(1, "Name is required"),
    email: z.string().email("Enter a valid email"),
    phone: z.string().min(7, "Enter a valid phone number"),
});

export default function Profile() {
    const [saved, setSaved] = useState(false);
    const [apiError, setApiError] = useState("");
    const [logoutOpen, setLogoutOpen] = useState(false);

    const { user, setUser } = useAuthContext();

    const { mutateAsync, isPending } = useUpdateProfile();

    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            firstName: user?.name || "",
            email: user?.email || "",
            phone: user?.phone || "",
        },
    });

    // Load existing user details
    useEffect(() => {
        if (user) {
            reset({
                firstName: user.name || "",
                email: user.email || "",
                phone: user.phone || "",
            });
        }
    }, [user, reset]);

    // Update profile
    const onSubmit = async (data) => {
        setSaved(false);
        setApiError("");

        try {
            const payload = {
                name: data.firstName,
                email: data.email,
                // phone: data.phone,
            };

            const response = await mutateAsync(payload);
            console.log("payload", payload);
            console.log("response", response);

            if (response.success) {
                // Update global AuthContext
                setUser(response.user);

                setSaved(true);

                // Reset form with updated user data
                reset({
                    firstName: response.user.name || "",
                    email: response.user.email || "",
                    phone: response.user.phone || "",
                });

                setTimeout(() => {
                    setSaved(false);
                }, 2200);
            }

        } catch (error) {
            const responseErrors = error.response?.data?.errors;

            if (responseErrors) {
                Object.entries(responseErrors).forEach(([field, messages]) => {
                    const formField = field === "name" ? "firstName" : field;

                    if (["firstName", "email", "phone"].includes(formField)) {
                        setError(formField, {
                            type: "server",
                            message: messages[0],
                        });
                    }
                });
            } else {
                setApiError(
                    error.response?.data?.message ||
                    "Unable to update profile. Please try again."
                );
            }
        }
    };


    const logout = async () => {

        const res = await LogoutApi();

        console.log("response ", res);

        // localStorage.removeItem("token");

        window.location.reload();
        navigate("/login");
        setUser(null);
    };


    return (
        <div className="space-y-6">

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}
            <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-roast-light via-roast to-roast-dark px-5 py-6 sm:rounded-3xl sm:px-8 sm:py-8">
                {/* Decorative circles */}
                <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-[#F1DBC2]/10" />
                <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-[#F1DBC2]/10" />

                <div className="relative z-10">
                    <p className="eyebrow text-[#D9A878]">Profile</p>

                    <h1 className="mt-2 font-serif text-2xl font-semibold text-[#F1DBC2] sm:mt-3 sm:text-3xl">
                        Your Details
                    </h1>

                    <p className="mt-2 max-w-md text-xs leading-5 text-[#F1DBC2]/65 sm:mt-3 sm:text-sm sm:leading-6">
                        Manage your personal information so we can keep your
                        Mickey's experience warm and personal.
                    </p>
                </div>
            </header>



            {/* ================================= */}
            {/* FORM */}
            {/* ================================= */}
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="card-warm space-y-6 p-5 sm:p-6"
            >
                {/* Section heading */}
                <div className="flex items-center gap-3 border-b border-[#E8D9CA] pb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EBDD] text-[#9B562E]">
                        <Sparkles size={18} />
                    </div>

                    <div>
                        <h2 className="font-serif text-lg font-semibold text-[#441D28] sm:text-xl">
                            Personal Information
                        </h2>
                        <p className="mt-0.5 text-[11px] text-[#947D71] sm:text-xs">
                            Keep your contact details up to date.
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">

                    <Input
                        label="Full Name"
                        {...register("firstName")}
                        error={errors.firstName?.message}
                    />

                    <Input
                        label="Email"
                        type="email"
                        {...register("email")}
                        error={errors.email?.message}
                    />

                    <Input
                        label="Phone"
                        type="tel"
                        {...register("phone")}
                        error={errors.phone?.message}
                    />

                </div>

                {apiError && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-red-100 bg-red-50 p-3 sm:p-3.5">
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                            <X size={12} />
                        </div>

                        <p className="text-xs text-red-600 sm:text-sm">
                            {apiError}
                        </p>
                    </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 border-t border-[#E8D9CA] pt-5">

                    <Button
                        type="submit"
                        variant="outline"
                        disabled={isPending}
                        className="cursor-pointer text-xs sm:text-sm "
                    >
                        {isPending ? "Saving..." : "Save Changes"}
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                            reset({
                                firstName: user?.name || "",
                                email: user?.email || "",
                                phone: user?.phone || "",
                            });
                            setApiError("");
                            setSaved(false);
                        }}
                        className="cursor-pointer text-xs sm:text-sm "
                    >
                        Cancel
                    </Button>

                    {saved && (
                        <motion.span
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-1.5 rounded-full bg-[#EAF3E8] px-3 py-1.5 text-[11px] font-semibold text-[#477348] sm:text-xs"
                        >
                            <CheckCircle2 size={13} />
                            Saved
                        </motion.span>
                    )}

                </div>
            </form>

            {/* ================================= */}
            {/* ACCOUNT ACTIONS */}
            {/* ================================= */}
            <div className="flex flex-col gap-4 rounded-2xl border border-[#E8D9CA] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EFEB] text-[#A34F45]">
                        <LogOut size={19} />
                    </div>

                    <div>
                        <h3 className="font-serif text-base font-semibold text-[#441D28]">
                            Sign Out
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-[#947D71]">
                            Sign out of your Mickey's account on this device.
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => setLogoutOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9BDB4] px-5 py-2.5 text-xs font-semibold text-[#A34F45] transition-all duration-300 hover:border-[#A34F45] hover:bg-[#F9EFEB]"
                >
                    <LogOut size={15} />
                    Logout
                </button>

            </div>

            <LogoutModal
                isOpen={logoutOpen}
                onClose={() => setLogoutOpen(false)}
                onConfirm={logout}
            />

        </div>
    );
}
