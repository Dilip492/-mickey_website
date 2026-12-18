import api from "./axios";

export const getOrders = async (id) => {
    const response = await api.get(`/api/v1/orders?user_id=${id}`)

    // console.log("response", response.data);
    return response.data
}

