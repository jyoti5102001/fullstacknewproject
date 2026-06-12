import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="bg-white shadow-md border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between" >

        <Link to="/" className="text-gray-700 font-semibold hover:text-blue-600 transition">Home</Link>
        {
            token && (
                <>

                <Link to ="/create" className="text-gray-700  font-semibold hover:text-blue-600 transition">Create Post</Link>

                <Link to ="/myposts" className="text-gray-700 font-semibold hover:text-blue-600 transition">My Posts</Link>

                <button onClick={logout}
                className="text-white bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300"
                >
                Logout
                </button>
                </>
            )
        }
        {
            !token && (
                <>
                <Link to="/login"
                className="text-gray-700 hover:text-blue-600 transition"
                >Login</Link>

                <Link to="/signup"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
                >Signup</Link>
                </>
            )
        }


        </div>
        </nav>
    );
};

export default Navbar;