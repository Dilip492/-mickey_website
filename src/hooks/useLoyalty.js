import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getLoyalty, loyaltyHistory, loyaltyRedeem } from "../api/loyaltyapi"


export const useLoyalty = (id) => {
    return useQuery({
        queryKey: ["loyalty", id],
        queryFn: () => getLoyalty(id),
        enabled: !!id
    })
}


// useQuery
export const useHistoryloyalty = (userId) => {
    return useQuery({
        queryKey: ["loyalty-history", userId],
        queryFn: () => loyaltyHistory(userId),
        enabled: !!userId
    })
}


// Redeem Loyalty Points
export const useLoyaltyRedeem = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => loyaltyRedeem(data),

        onSuccess: (response, variables) => {
            console.log("Loyalty Redeem Success:", response);

            // Refresh loyalty balance
            queryClient.invalidateQueries({
                queryKey: ["loyalty", variables.user_id]
            });

            // Refresh loyalty history
            queryClient.invalidateQueries({
                queryKey: ["loyalty-history", variables.user_id]
            });
        },

        onError: (error) => {
            console.error(
                "Loyalty Redeem Error:",
                error.response?.data || error.message
            );
        }
    });
};