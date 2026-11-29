
import api from "./axios";


export const getCategoriesApi = async () => {
    const response = await api.get("/api/v1/categories",);
    return response.data;
};


// Fetch a single product
export const getProductApi = async (id) => {
    const response = await api.get(`/api/v1/products/${id}`);
    return response.data;
};
export const getallProductApi = async () => {
    const response = await api.get("/api/v1/products");
    return response.data;
};
