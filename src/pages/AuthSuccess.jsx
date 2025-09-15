import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getData } from "../context/userContext";
const AuthSuccess = () => {
  
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuth = async () => {
      const params = new URLSearchParams(window.location.search);
      console.log(params);
      const accessToken = params.get("token");
      console.log("Token", accessToken);

      if (accessToken) {
        localStorage.setItem("token", accessToken);
        try {
          const res = await axios.get("http://localhost:5000/api/v1/auth/me", {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });
          if (res.data.success) {
            //save user in context api store
            navigate("/");
          }
        } catch (error) {
          console.error("Error fetching user:", error);
          navigate("/login");
        }
      }
    };
    handleAuth();
  }, [navigate]);
  return(
    <div>
         <h2>Logging in...</h2>
    </div>
 
  )
};

export default AuthSuccess;
