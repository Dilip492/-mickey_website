import { useQuery, useMutation } from "@tanstack/react-query";
import {  getOrders } from "../api/OrdersApi";

export const useOrders = (id) => {
    return useQuery({
        queryKey: ["orders", id],
        queryFn: () => getOrders(id),
        enabled: !!id
    });
}


