import API from "./api";

//SIGNUP

export const signupUser = async (userData) => {
    return await API.post("/auth/signup", userData);
};

//login

export const loginUser = async (userData) => {
    return await API.post("/auth/login", userData);
}