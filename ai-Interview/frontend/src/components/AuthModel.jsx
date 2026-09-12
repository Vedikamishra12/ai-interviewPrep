import React from "react";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import Auth from "../pages/Auth.jsx";

function AuthModel({onClose}) {
    const {userData}=useSelector((state)=>state.user)

    useEffect(() => {
        if(userData){
            onClose();
        }
    }, [userData, onClose]);

    return (
        <div className="fixed inset-0 z-[999] bg-black/10 backdrop-blur-sm px-4 flex items-center justify-center">
            <div className="relative w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">Authenticate</h2>
                <p className="text-gray-600 mb-4">Please log in to continue.</p>
                <button onClick={onClose} className="absolute top-8 right-5 text-gray-800
                hover:text-black text-xl">
                    <FaTimes size={18}/>
                </button>
                <Auth isModel={true} />
            </div>
        </div>
    );
}

export default AuthModel;