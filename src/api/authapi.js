import api from "./axios";


export const loginApi = async (data) => {
    // await api.get("/sanctum/csrf-cookie");
    const response = await api.post("/api/user/login", data);
    return response.data;
}

export const RegisterApi = async (data) => {

    const response = await api.post("/api/user/register", data);

    return response.data;
}

export const RegisterSendOtp = async (data) => {

    const response = await api.post("/api/user/register-verify", data);

    return response.data;

}

export const SendOtpApi = async (data) => {
    const response = await api.post("/api/user/send-otp", data);
    return response.data;
}

export const LoginOtpApi = async (data) => {
    const response = await api.post("/api/user/login-otp", data);
    return response.data;
}


export const ProfileApi = async () => {
    const response = await api.get("/api/user/profile");
    return response.data;
}


export const UpdateProfileApi = async (data) => {
    const response = await api.put("/api/user/profile", data);
    return response.data;
}

// export const /api/user/logout
export const LogoutApi = async () => {
    const response = await api.post("/api/user/logout");
    return response.data;
}