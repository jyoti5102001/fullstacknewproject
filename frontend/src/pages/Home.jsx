import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

const Home = () => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPosts = async () => {

        try {

            const response = await API.get("/auth/allpost");

            console.log("API Response:", response.data);

            setPosts(response.data.posts);

        } catch (error) {

            console.log(
                "Error:",
                error.response?.data || error.message
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">

        <Navbar />
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-4xl  font-bold text-center text-blue-400 mb-8"> All Posts</h1>

            {loading && <p className="text-center text-gray-500 text-lg">Loading...</p>}

            {!loading && posts.length === 0 && (
                <p className="text-center text-gray-500 text-lg">No posts found</p>
            )}

            < div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {posts.map((post) => (
                <div
                    key={post._id}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
                >
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{post.title}</h3>

                    <p className="text-gray-500 mb-4">{post.description}</p>
                    <div className="border-t pt-5 pb-3">
                    <p className="text-sm text-gray-500">
                       Posted By
                    </p>

                    <p className="font-semibold text-blue-600">
                      {post.user?.name}
                    </p>
                    </div>
                </div>
            ))}
            </div>
            </div>
        </div>
    );
};

export default Home;