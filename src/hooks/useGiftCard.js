import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addGiftCardFunds, Getmygiftcard, linkGiftCard, purchaseGiftCard } from "../api/giftcardApi";

// export const useOrders = (id) => {
//     return useQuery({
//         queryKey: ["orders", id],
//         queryFn: () => getOrders(id),
//         enabled: !!id
//     });
// }


export const usegetMyGiftcards = (userId) => {
    return useQuery({
        queryKey: ["my-giftcards"],
        queryFn: () => Getmygiftcard(userId),
        enabled: !!userId
    })
}

export const usePurchaseGiftCard = () => {
    return useMutation({
        mutationFn: purchaseGiftCard,

        onSuccess: (data) => {
            console.log("Gift card purchased successfully:", data);
        },

        onError: (error) => {
            console.error(
                "Gift card purchase failed:",
                error.response?.data || error.message
            );
        },
    });
}


// Link gift card
export const useLinkGiftCard = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: linkGiftCard,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["my-giftcards"],
            });
        },
    });
};


export const useAddGiftCardFunds = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addGiftCardFunds,
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["my-giftcards", variables.user_id],
            });
        },
    });
};