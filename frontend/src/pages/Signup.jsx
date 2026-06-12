import { useState } from "react";
import {useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { signupUser } from "../services/auth";

const Signup = () => {

    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        dob: "",
        gender: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
           const response =  await signupUser(formData);
           console.log(response.data);
            alert("Signup Successful");
            navigate('/login');
        } catch (error){
            console.log(error);
            alert(error.response?.data?.message);
        }
        
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-blue-100 px-4">
            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
            <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Signup</h1>

            <form  onSubmit= {handleSubmit} className="space-y-4">

               <label htmlFor="name" className="block text-sm font-medium text-gray-900">
                     Name
                </label>
                <input
                type="text"
                name="name"
                placeholder="Enter your name"
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg "
                />
                <br/><br/>

                 <label htmlFor="email" className="block text-sm font-medium text-gray-900">
                     Email
                </label>

                <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
                />
                <br/><br/>

               <label htmlFor="password" className="block text-sm font-medium text-gray-900">
                    Password
                </label>
                <input
                type="password"
                name="password"
                placeholder="Enter your password"
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
                />
                <br/><br/>

                  <label htmlFor="dob" className="block text-sm font-medium text-gray-900">
                    DOB
                </label>
                <input
                type="date"
                name="dob"
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
                />
                <br/><br/>

                <select name="gender" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg">
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>

                </select>
                <br/><br/>
                <button 
                type="submit"
                className="w-full bg-blue-400 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300"
                >Signup

                </button>

            </form>

            <p className="text-center mt-4 text-md text-gray-800">
                Already have an account? {" "}
            <Link to="/login" className="text-blue-700  underline ">login</Link>
             </p>
            </div>
        </div>
    );
};

export default Signup;
