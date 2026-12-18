import api from "./axios";


//  users gift card fetch 

export const Getmygiftcard = async (userId) => {

    const response = await api.get(`/api/v1/gift-cards/my-cards?user_id=${userId}`);

    return response.data;

}



//  https://mickey.dawebsolutions.com/api/v1/gift-cards/link
//  profile se link kerne ke liye ye api
// {
//   "gan": "7783327348525630",
//   "user_id": 42   // Jisko gift mila hai
// }


export const linkGiftCard = async (payload) => {
    const response = await api.post(
        "/api/v1/gift-cards/link",
        payload
    );

    return response.data;
};



export const addGiftCardFunds = async (payload) => {
    const response = await api.post(
        "/api/v1/gift-cards/add-funds",
        payload
    );

    return response.data;
};




//  https://mickey.dawebsolutions.com/api/v1/gift-cards/add-funds
//  ye card reaload ke liye
//  {
//   "user_id": 41,
//   "gift_card_id": 6,
//   "amount": 50.00,
//   "source_id": "cnon:card-nonce-ok"
// }



// https://mickey.dawebsolutions.com/api/v1/gift-cards/balance?gan=7783327348525630
// gift card balance fetch ki api he ye





// https://mickey.dawebsolutions.com/api/v1/gift-cards/purchase
// {
//     "user_id": 41,
//     "amount": 100.00,
//     "source_id": "cnon:card-nonce-ok",
//     "recipient_name": "Rajesh",
//     "recipient_email": "rajesh@gmail.com",
//     "recipient_user_id": 42,
//     "message": "Happy Birthday Bhai! Enjoy your coffee."
//   }



export const purchaseGiftCard = async (payload) => {
    const response = await api.post("/api/v1/gift-cards/purchase", payload);
    return response.data;
};



export const historyGiftCard = async (id) => {
    const response = await api.get(`/api/v1/gift-cards/activity?gift_card_id=${id}`);
    return response.data;
}

// https://mickey.dawebsolutions.com/api/v1/gift-cards/activity?gift_card_id=6
//  gift card history fetch ki api


