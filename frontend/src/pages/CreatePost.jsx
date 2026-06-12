import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const CreatePost = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: ""
    });

    const handleChange = (e) =>  {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post('/auth/create', formData);
            alert("Post Created");

            navigate('/');
        } catch(error){
            console.log(error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div className="w-full max-w-md  bg-white shadow-lg rounded-2xl p-8">
            <h1 className="text-3xl font-bold text-center mb-6">Create Post</h1>

            <form onSubmit={handleSubmit} className="space-y-5">


            <label htmlFor="title" className="block text-lg font-medium text-gray-900">
                    Title
                </label>
             <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    onChange={handleChange}
                     className="w-full px-4 py-3 border rounded-lg "
                />

              
            <label htmlFor="description" className="block text-lg font-medium text-gray-900">
                   Decription
                </label>

                <textarea
                    name="description"
                    placeholder="Description"
                    onChange={handleChange}
                    rows="6"
                     className="w-full px-4 py-3 border rounded-lg "
                />

              

                <button 
                type="submit"
                 className="w-full bg-blue-400 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300"
                >
                    Create Post
                </button>


            </form>
            </div>
        </div>
    );
};

export default CreatePost;