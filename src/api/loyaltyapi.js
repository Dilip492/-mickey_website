import api from "./axios";


export const getLoyalty = async (id) => {
    const response = await api.get(`/api/v1/loyalty/balance?user_id=${id}`);
    return response.data;
}



export const loyaltyHistory = async (userId) => {

    const response = await api.get(`/api/v1/loyalty/history?user_id=${userId}`);

    return response.data;

}


export const loyaltyRedeem = async (data)=>{
    const response = await api.post("/api/v1/loyalty/redeem", data);
    return response.data;
}



//  https://mickey.dawebsolutions.com/api/v1/loyalty/redeem
// {
//   "status": true,
//   "message": "Checkout initiated successfully.",
//   "data": {
//     "user_id": 40,
//     "order_id": "IZXpKuqBjRVbannWZtA6mcMtxjEZY",
//     "customer_id": "4W4E3A3QGC1RBWK0V317S68FXW",
//     "name": "anil",
//     "email": "anil@gmail.com",
//     "phone": "+14379923757",
//     "amount": 46.8,
//     "amount_in_smallest_unit": 4680,
//     "currency": "CAD",
//     "currency_symbol": "$",
//     "country": "Canada",
//     "loyalty_discount_applied": true,
//     "discount_amount": 3.2,
//     "points_redeemed": 32
//   }
// }