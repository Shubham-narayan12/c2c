import axiosInstance from "./axiosInstance.js";

export const loginUser = (credentials) =>{
    return axiosInstance.post("/auth/login",credentials)
};

export const logoutUser = () =>{
    return axiosInstance.get("/auth/logout");
};