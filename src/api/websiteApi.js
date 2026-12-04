import api from "./axios"

export const getGallery = async () => {
    const response = await api.get("/api/v1/gallery-images");
    return response.data;
};

export const getGalleryCategory = async () => {
    const response = await api.get("/api/v1/gallery-categories");
    return response.data;
};

export const getEvents = async () => {
    const response = await api.get("/api/v1/events");
    return response.data;
}

export const SendCateringEnquiry = async (data) => {
    const response = await api.post("api/v1/catering-inquiries", data);
    return response.data;
}

export const getInsta = async () => {
    const response = await api.get("/api/v1/instagram-posts")
    return response.data;
}



export const getCareer = async () => {
    const response = await api.get("/api/v1/careers");
    return response.data;
}

export const SendJob = async (data) => {
    const response = await api.post("/api/v1/job-applications", data);
    return response.data;
}



export const getOpeningHours = async () => {
    const response = await api.get("/api/v1/opening-hours");
    return response.data;
}