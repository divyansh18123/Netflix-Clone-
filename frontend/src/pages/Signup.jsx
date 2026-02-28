import React, { useState } from "react"
import {useNavigate} from "react-router"

const Signup = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();

    


    return (
        <div style = {{
            backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/background_banner.jpg) "
        }} 
        className="min-h-screen bg-cover bg-center bg-no-repeat px-4 md:px-8 py-5 brightness-150">
            <div className="max-w-[450px] w-full bg-black rounded-2xl px-8 py-14 mt-8 mx-auto">
                <h1 className="text-3xl font-medium text-white mb-7">Sign Up</h1>

                <form className="flex flex-col space-y-4">
                    <input type="text" onChange={(i) => setUsername(i.target.value)} placeholder = "Username" className="w-full h-12.5 bg-gray-900 text-white rounded-2xl px-5 text-base"/>

                    <input type="email" onChange = {(i) => setEmail(i.target.value)} placeholder="E mail" className="w-full h-12.5 bg-gray-900 text-white rounded-2xl px-5 text-base"/>

                    <input type="password" onChange = {(i) => setPassword(i.target.value)} placeholder="Password" className="w-full h-12.5 bg-gray-900 text-white rounded-2xl px-5 text-base"/>

                    <button type="submit" className="text-white bg-red-600 w-full py-2 rounded-2xl text-base hover:bg-red-800 cursor-pointer">
                        Sign Up
                    </button>

                </form>

                <div className="text-white mt-2 ml-1 text-sm">
                    <p>Already have an account?

                        <span onClick = {() => navigate("/signin")} className="text-red-700 underline font-medium cursor-pointer ml-2 hover:no-underline">Sign In</span>

                        </p>
                </div>
            </div>
        </div>
    )
}

export default Signup