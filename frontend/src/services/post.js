import API from "./api";

//CREATE POST

export const createPost = async (postData) => {
    return await API.post("/auth/create", postData);
};

export const getAllPosts = async () => {
    return await API.get("/auth/allpost");
};

export const getMyPosts = async () => {
    return await API.get("/auth/mypost");
};

export const updatePost = async (id, data) =>{
    return await API.put(`/auth/update/${id}`, data);
};

export const deletePost = async (id) => {
    return await API.delete(`/auth/delete/${id}`);
};