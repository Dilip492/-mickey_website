import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCareer, getEvents, getGallery, getGalleryCategory, getInsta, getOpeningHours, SendCateringEnquiry, SendJob } from "../api/websiteApi";


export const useEvents = () => {

    return useQuery({
        queryKey: ["events"],
        queryFn: getEvents
    })
}

export const useGallery = () => {
    return useQuery({
        queryKey: ["gallery"],
        queryFn: getGallery
    })
}

export const useGalleryCategory = () => {
    return useQuery({
        queryKey: ['gallerycategory'],
        queryFn: getGalleryCategory,
    })
}


//  send catering enquiry 
export const useCateringEnquiry = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: SendCateringEnquiry,

        onSuccess: (data) => {
            // console.log("Catering enquiry submitted successfully:", data)

            // Refresh admin catering enquiries
            queryClient.invalidateQueries({
                queryKey: ['catering-enquiries'],
            })
        },

        onError: (error) => {
            console.error("Failed to submit catering enquiry:", error)
        },
    })
}

export const useInsta = () => {
    return useQuery({
        queryKey: ["instagram"],
        queryFn: getInsta
    })
}

export const useCareer = () => {
    return useQuery({
        queryKey: ["careers"],
        queryFn: getCareer
    })
}

export const useCareerSend = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: SendJob,

        onSuccess: (data) => {
            console.log("job enquiry submitted successfully:", data)

            // Refresh admin catering enquiries
            queryClient.invalidateQueries({
                queryKey: ['career'],
            })
        },

        onError: (error) => {
            console.error("Failed to submit job enquiry:", error)
        },
    })
}


export const useOpeningHours = () => {
    return useQuery({
        queryKey: ["opening-hours"],
        queryFn: getOpeningHours
    })
}