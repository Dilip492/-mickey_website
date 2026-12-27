import { useQuery, useMutation } from "@tanstack/react-query";
import { CheckoutInitiate, CheckoutPay, getMenu } from "../api/square";


export const useMenu = () => {
    return useQuery({
        queryKey: ["menu"],
        queryFn: getMenu,
    })
}

export const useCheckout = () => {
    return useMutation({
        mutationFn: CheckoutInitiate,
        onSuccess: (data) => {
            console.log("Checkout successful:", data);
        },
        onError: (error) => {
            console.error(
                "Checkout failed:",
                error.response?.data || error.message
            );
        },
    });
};

export const useCheckoutPay = () => {
    return useMutation({
        mutationFn: CheckoutPay,
        onSuccess: (data) => {
            console.log("checkout Payment successful", data);

        },
        onError: (error) => {
            console.error("chekcout paymentfailed", error.response?.data || error.message)
        }
    })
}
