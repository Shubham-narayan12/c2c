import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getData } from "../context/userContext";

const AuthSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuth = async () => {
      try {
        // ✅ direct /me hit karo, token cookie me aayega
        const res = await axios.get("http://localhost:5000/api/v1/auth/me", {
          withCredentials: true, // cookie bhejega + receive karega
          headers: { "Cache-Control": "no-cache" },
        });

        if (res.data.success) {
          // save user in context api store
          // getData(res.data.data); // uncomment agar context update karna ho
          navigate("/");
        }
      } catch (error) {
        console.error("Error fetching user:", error);
        navigate("/login");
      }
    };

    handleAuth();
  }, [navigate]);

  return (
    <div>
      <h2>Logging in...</h2>
    </div>
  );
};

export default AuthSuccess;
