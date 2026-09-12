import React from "react";
import { useSelector } from "react-redux";
import { motion } from "motion/react"
import { BsRobot,BsCoin } from "react-icons/bs";
import { HiOutlineLogout } from "react-icons/hi";
import { FaUserAstronaut } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { ServerUrl } from "../App.jsx";
import { setUserData } from "../redux/userSlice.js";
import AuthModel from "./AuthModel.jsx";


function Navbar() {
    const {userData}=useSelector((state)=>state.user)
    const [showCreditPopup,setShowCreditPopup] = useState(false)
    const [showUserPopup,setShowUserPopup] = useState(false)
    const navigate=useNavigate();
    const dispatch=useDispatch();
    const [showAuth,setShowAuth]=useState(false)

    const handleLogout=async()=>{
        try{
            await axios.get(ServerUrl + "/api/auth/logout",
            {withCredentials:true})
            dispatch(setUserData(null))
            setShowCreditPopup(false)
            setShowUserPopup(false)
            navigate("/");
        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    return (
        <div className='bg-[#f3f3f3] flex justify-center pt-6 px-4'>
            <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className='w-full max-w-6xl bg-[#f3f3f3] shadow-sm border border-gray-200 px-8 py-4 flex items-center relative justify-between'>
                <div className="flex items-center gap-3 cursor-pointer">
                    <div className='bg-black text-white p-2 rounded-lg'>
                        <BsRobot size={18}/>
                    </div>
                    <h1 className="text-lg font-semibold hidden md:block">PrepWise-AI</h1>
                </div>

                <div className="flex items-center gap-6 relative"> 
                    <div className='relative'>
                        <button onClick={() => {
                            if(!userData){
                                setShowAuth(true)
                                return
                            }
                            setShowCreditPopup(!showCreditPopup);
                            setShowUserPopup(false)
                        }} className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-md hover:bg-gray-200 transition cursor-pointer">
                            <BsCoin size={20} />
                            {userData?.credits || 0}
                        </button>
                        {showCreditPopup && (
                            <div className='absolute right-[-50px] mt-3 w-64 bg-white shadow-xl border border-gray-200 rounded  p-5 z-50'>
                                <p className='text-gray-600 text-sm mb-4'>Need more credits to continue?</p>
                                <button onClick={() => navigate('/pricing')} className="w-full bg-black text-white py-2 rounded-lg text-sm">Buy more credits</button>
                            </div>
                            )}
                    </div>
                    <div className='relative'>
                        <button onClick={() => {
                            if(!userData){
                                setShowAuth(true)
                                return
                            }
                            setShowUserPopup(!showUserPopup);
                            setShowCreditPopup(false)
                        }} className="w-9 h-9 bg-black text-white flex items-center justify-center rounded-full font-semibold cursor-pointer">
                            {userData? userData?.name.slice(0,1).toUpperCase() : <FaUserAstronaut size={16}/>}
                        </button>
                        {showUserPopup && (
                            <div className='absolute right-0 mt-3 w-48 bg-white shadow-xl border border-gray-200 rounded  p-4 z-50'>
                                <p className='text-blue-500 text-md mb-1'> {userData?.name}</p>

                                <button onClick={()=>navigate("/history")} className="w-full text-left py-2 text-sm text-gray-600 hover:text-black">Interview History</button>

                                <button onClick={handleLogout} className="w-full text-left py-2 text-sm text-red-500 flex items-center gap-2">
                                    <HiOutlineLogout size={16}/>Logout</button>
                            </div>
                        )}
                    </div>

                </div>

            </motion.div>
            {showAuth && <AuthModel onClose={()=>setShowAuth(false)}/>}

        </div>
    );
}
export default Navbar;