import { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../services/auth";
import { useNavigate } from "react-router-dom";


const Login = () => {

    const [loginInfo, setLoginInfo] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setLoginInfo({
            ...loginInfo,
            [name]: value
        });
    };

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {

        const response = await loginUser(loginInfo);

        localStorage.setItem(
            "token",
            response.data.token
        );

        alert("Login Successful");

        navigate("/");

    } catch (error) {

        console.log(error.response?.data);

        alert(
            error.response?.data?.message ||
            "Login Failed"
        );
    }
};

    return (
        <div className="min-h-screen flex items-center justify-center bg-blue-100 px-4">
            <div className="w-full max-w-md  bg-white shadow-lg rounded-2xl p-8">
            <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Login</h1>

            <form onSubmit={handleSubmit} className="space-y-4" >

                 <label htmlFor="email" className="block text-sm font-medium text-gray-900">
                     Email
                </label>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg "
                />

                <label htmlFor="password" className="block text-sm font-medium text-gray-900">
                     Password
                </label>

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg "
                />

            
                <button 
                type="submit"
                className="w-full bg-blue-400 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300"
                >
                Login
                </button>

            </form>

           <p className="text-center mt-4 text-md text-gray-800">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-700  underline ">
                 Signup
            </Link>
            </p>
            </div>
        </div>
    );
};

export default Login;