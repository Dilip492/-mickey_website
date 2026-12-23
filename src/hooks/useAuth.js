import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { loginApi, LoginOtpApi, RegisterApi, RegisterSendOtp, SendOtpApi, UpdateProfileApi } from "../api/authapi";
import { useAuthContext } from "../context/AuthContext";



const useAuth = () => {



    const { setUser } = useAuthContext();
    const loginMutation = useMutation({
        mutationFn: loginApi,
        onSuccess: (data) => {



            if (data?.success && data?.user) {
                localStorage.setItem("token", data.token);
                setUser(data.user);
            }

        },
        onError: (error) => {
            // console.log("Login Error", error.response?.data);
        }
    });

    const RegisterMutation = useMutation({
        mutationFn: RegisterApi,
        onSuccess: (data) => {
            if (data?.success && data?.user) {
                setUser(data.user);
            }

        },
        onError: (error) => {
            console.log("register Error", error.response?.data);
        }
    });





    return {
        login: loginMutation.mutateAsync,
        loginError: loginMutation.onError,
        loginLoading: loginMutation.isPending,

        register: RegisterMutation.mutateAsync,
        registerLoading: RegisterMutation.isPending,
        registerError: RegisterMutation.error,


    }


}



export const useRegisterSendOtp = () => {
    return useMutation({
        mutationFn: RegisterSendOtp,
    });
};


export const useSendOtp = () => {
    return useMutation({
        mutationFn: SendOtpApi,
    });
};

export const useLoginOtp = () => {
    const { setUser } = useAuthContext();
    return useMutation({
        mutationFn: LoginOtpApi,
        onSuccess: (data) => {

            if (data?.success && data?.user) {
                localStorage.setItem("token", data.token);
                setUser(data.user);
            }

        },
        onError: (error) => {
            // console.log("Login Error", error.response?.data);
        }
    });
};


// export const 

export const useUpdateProfile = () => {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: UpdateProfileApi,
        onSuccess: (response) => {
            if (response.success) {
                queryClient.invalidateQueries({
                    queryKey: ["user-profile"]
                })
            }
        }
    })
}




export default useAuth;