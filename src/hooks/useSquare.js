import { useQuery, useMutation } from "@tanstack/react-query";
import { CheckoutInitiate, CheckoutPay, getCatalog } from "../api/square";


export const useCatalog = () => {
    return useQuery({
        queryKey: ["catalog"],
        queryFn: getCatalog,
    });
};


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

export const useCheckoutPay = ()=>{
    return useMutation({
        mutationFn:CheckoutPay,
        onSuccess:(data)=>{
            console.log("checkout Payment successful", data);

        },
        onError:(error)=>{
            console.error("chekcout paymentfailed",  error.response?.data || error.message)
        }
    })
}
