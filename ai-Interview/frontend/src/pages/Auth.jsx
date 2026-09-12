import React from "react";
import { BsRobot } from "react-icons/bs";
import { IoSparklesOutline } from "react-icons/io5";
import { motion } from "motion/react"
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";
import axios from "axios";
import { ServerUrl } from "../App.jsx";
import { setUserData } from "../redux/userSlice.js";
import { useDispatch } from "react-redux";

function Auth(isModel=false) {
    const dispatch = useDispatch();
    const handleGoogleAuth= async()=> {
        try{
          const response=await signInWithPopup(auth,provider)
          let user=response.user;
          let name=user.displayName;
          let email=user.email;
          const result=await axios.post(ServerUrl + "/api/auth/google", {name, email}, {withCredentials: true})
        //   console.log(result.data)
        dispatch(setUserData(result.data));

        }catch(error){
            console.log(error)
            dispatch(setUserData(null))
        }
    }
    return (
        <div className={`
            w-full 
            ${isModel ? "py-4" : "min-h-screen bg-[#f3f3ff3] flex items-center justify-center px-6 py-20"}
        `}>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.05 }}
                className={`
                    w-full 
                    ${isModel ? "max-w-md p-8 rounded-3xl": "max-w-lg p-12 rounded-[32px]"} bg-white shadow-2xl border border-gray-200
            `}>
            <div className="flex items-center justify-center gap-3 mb-6">
                <div className='bg-black text-white p-2 rounded-xl'>
                    <BsRobot size={18} />

                </div>
                 <h2 className='font-semibold text-lg'>PrepWise-AI</h2>
            </div>
            <h1 className='text-2xl font-semibold text-center mb-4 leading-snug md:text-2xl'>
                Continue With
                <span className='text-blue-600 text-2xl bg-blue-100 px-3 py-1 rounded-full inline-flex items-center gap-2'>
                    <IoSparklesOutline size={16} />
                    AI Smart Interview
                </span>
            </h1>
            <p className='text-gray-500 text-center mb-8 text-sm md:text-base leading-relaxed'>
                Join thousands of users who are already using PrepWise-AI to prepare for their interviews.
            </p>

            <motion.button
            onClick={handleGoogleAuth}
                whileHover={{opacity: 0.8,scale: 1.05}}
                whileTap={{opacity:1, scale: 0.95 }}
                className='w-full bg-black text-white py-3 gap-3 rounded-full flex items-center justify-center shadow-md'
            >
                <FcGoogle size={20} />
                Continue with Google
            </motion.button>
            </motion.div>
        </div>
    );
}
export default Auth;