// import User from "../models/user.js";
// import { genToken } from "../config/token.js";

// export const googleAuth=async(req,res)=>{
//     try{
//         const {email,name}=req.body;
//         let user=await User.findOne({email});
//         if(!user){
//             user=await User.create({email,name});
//         }
//         const token=await genToken(user._id);
//         res.cookie("token",token,{
//             httpOnly:true,
//             secure:true,
//             sameSite:"none",
//             path: "/",
//             maxAge:7*24*60*60*1000
//         });
//         return res.status(200).json(user);

//     }catch(error){
//         console.error("Error in googleAuth:", error);
//         return res.status(500).json({message: "Internal server error"});
//     }
// }

// export const logout=async(req,res)=>{
//     try{
//          await res.clearCookie("token");
//             return res.status(200).json({message: "Logged out successfully"});
//     }catch(error){
//         console.error("Error in logout:", error);
//         return res.status(500).json({message: "Internal server error"});
//     }
// }

export const googleAuth = async (req, res) => {
    try {
        const { email, name } = req.body;

        let user = await User.findOne({ email });

        if (!user) {
            user = await User.create({ email, name });
        }

        const token = await genToken(user._id);

        console.log("TOKEN CREATED:", !!token);

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        console.log("COOKIE SET");

        return res.status(200).json(user);

    } catch (error) {
        console.error("Error in googleAuth:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
