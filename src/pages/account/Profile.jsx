
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";

import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import { useAuthContext } from "../../context/AuthContext.jsx";
import { useUpdateProfile } from "../../hooks/useAuth.js";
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
                // email: data.email,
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

    return (
        <div className="space-y-6">

            <header>
                <p className="eyebrow">Profile</p>

                <h1 className="mt-1 font-serif text-3xl font-semibold text-plum">
                    Your Details
                </h1>
            </header>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="card-warm space-y-6 p-6"
            >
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
                    <p className="text-sm text-red-600">
                        {apiError}
                    </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">

                    <Button
                        type="submit"
                        variant="copper"
                        disabled={isPending}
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
                    >
                        Cancel
                    </Button>

                    {saved && (
                        <motion.span
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-sm font-medium text-green-700"
                        >
                            ✓ Saved
                        </motion.span>
                    )}

                </div>
            </form>
        </div>
    );
}
