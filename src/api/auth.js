import axiosInstance from "./axiosInstance.js";

export const loginUser = (credentials) =>{
    return axiosInstance.post("/auth/login",credentials)
};

export const logoutUser = () =>{
    return axiosInstance.get("/auth/logout");
};
export const registerUser= (formData) =>{
    return axiosInstance.post("/auth/register",formData)
}

export const sendEmailOtp = (data)=>{
    return axiosInstance.post("/auth/request-email-otp",data)
}
export const verifyEmailOtp = (data)=>{
    return axiosInstance.post("/auth/verify-email",data)
}

export const checkEmail = (data)=>{
    return axiosInstance.post("/auth/check-email",data)
}