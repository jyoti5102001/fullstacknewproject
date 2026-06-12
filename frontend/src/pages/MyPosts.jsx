import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";

const MyPosts = () => {

    const [posts, setPosts] = useState([]);

    const [editingPost, setEditingPost] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        description: ""
    });

    const fetchPosts = async () => {

        try {

            const response = await API.get("/auth/mypost");

            setPosts(response.data.posts);

        } catch (error) {

            console.log(error);
        }
    };

    useEffect(() => {

        fetchPosts();

    }, []);

    const deletePost = async (id) => {

        try {

            await API.delete(`/auth/delete/${id}`);

            alert("Post Deleted Successfully");

            fetchPosts();

        } catch (error) {

            console.log(error);
        }
    };

    const handleEdit = (post) => {

        setEditingPost(post._id);

        setFormData({
            title: post.title,
            description: post.description
        });
    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const updatePost = async (id) => {

        try {

            await API.put(
                `/auth/update/${id}`,
                formData
            );

            alert("Post Updated Successfully");

            setEditingPost(null);

            setFormData({
                title: "",
                description: ""
            });

            fetchPosts();

        } catch (error) {

            console.log(error);
            alert("Failed to update post");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            <Navbar />
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-4xl  font-bold text-center text-blue-500 mb-8">My Posts</h1>

            {editingPost && (

                <div className="bg-white rounded-xl shadow-md p-6 mb-8 max-w-2xl mx-auto ">

                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Edit Post</h2>

                    <div className="mb-4">
                    <label htmlFor="title" className="block text-lg font-medium text-gray-700 mb-2"
                    > Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter Title"
                        className="w-full px-4 py-2 border rounded-lg"
                    />
                    </div>
                   
                   <div className="mb-6">
                    <label htmlFor="description"
                    className="block text-lg font-medium text-gray-700 mb-2"
                    
                    >
                        Description
                    </label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter Description"
                        rows="5"
                        className="w-full px-4 py-2 border rounded-lg"

                    />

                   </div>

                   <div className="flex gap-3">

                    <button
                        onClick={() => updatePost(editingPost)}
                        className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition-duration-300"
                    >
                        Update Post
                    </button>

                    <button
                        onClick={() => {
                            setEditingPost(null);
                            setFormData({
                                title: "",
                                description: ""
                            });
                        }}
                        className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600 transition-duration-300 "
                    >
                        Cancel
                    </button>
                    </div>

                </div>
            )}

            {posts.map((post) => (

                <PostCard
                    key={post._id}
                    post={post}
                    showButtons={true}
                    onDelete={deletePost}
                    onEdit={handleEdit}
                />

            ))}
            </div>
        </div>
    );
};

export default MyPosts;