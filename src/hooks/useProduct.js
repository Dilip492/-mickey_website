import { useQuery } from "@tanstack/react-query";
import { getallProductApi, getCategoriesApi, getProductApi } from "../api/productApi";

export const useCategories = () => {
    return useQuery({
        queryKey: ["categories"],
        queryFn: getCategoriesApi,
    });
};

export const useProduct = (id) => {
    return useQuery({
        queryKey: ["product", id],
        queryFn: () => getProductApi(id),
        enabled: !!id,
    });
};
export const useAllProduct = () => {
    return useQuery({
        queryKey: ["products"],
        queryFn: getallProductApi,
    });
};