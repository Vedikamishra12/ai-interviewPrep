import React from "react";
import {Routes, Route, BrowserRouter} from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserData } from "./redux/userSlice.js";
import InterviewPage from "./pages/InterviewPage.jsx";
import InterviewHistory from "./pages/InterviewHistory.jsx";
import Pricing from "./pages/Pricing.jsx";
import InterviewReport from "./pages/InterviewReport.jsx";

// export const ServerUrl = "https://ai-interviewprep-1-8t2v.onrender.com";
export const ServerUrl = "";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    const getUser=async()=>{
      try{
        const result=await axios.get(ServerUrl + "/api/user/current-user", {withCredentials:true});
        // console.log("Current User:", result.data);
        dispatch(setUserData(result.data));
      }catch(error){
      //  console.error("Error fetching current user:", error);
      dispatch(setUserData(null));
      }
    }
    getUser();
  },[dispatch])
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/interview" element={<InterviewPage/>} />
      <Route path="/history" element={<InterviewHistory/>} />
      <Route path="/pricing" element={<Pricing/>}/>
      <Route path="/report/:id" element={<InterviewReport/>} />
    </Routes>
  );
}
export default App;
