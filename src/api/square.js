import api from './axios'

export const getCatalog = async () => {
    const response = await api.get("/api/v1/catalog");
    return response.data;
}

export const CheckoutInitiate = async (data) => {
    const response = await api.post("/api/v1/checkout/initiate", data);
    return response.data;
}


export const CheckoutPay = async (data) =>{
    const response = await api.post("/api/v1/checkout/pay", data);
    return response.data;    
}