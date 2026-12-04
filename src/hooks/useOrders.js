import { useQuery, useMutation } from "@tanstack/react-query";
import { getLoyalty, getOrders } from "../api/OrdersApi";

export const useOrders = (id) => {
    return useQuery({
        queryKey: ["orders", id],
        queryFn: () => getOrders(id),
        enabled: !!id
    });
}

export const useLoyalty = (id) => {
    return useQuery({
        queryKey: ["loyalty", id],
        queryFn: () => getLoyalty(id),
        enabled: !!id
    })
}


