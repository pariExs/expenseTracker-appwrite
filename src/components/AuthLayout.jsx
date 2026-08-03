import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../redux/authSlice";
import authService from "../appwrite/auth";

const AuthLayout = ({ children, authentication = true }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const user = await authService.getCurrentUser();

      if (user) {
        dispatch(login(user));

        // User is logged in but trying to access login/register
        if (!authentication) {
          navigate("/dashboard", { replace: true });
        }
      } else {
        dispatch(logout());

        // User is not logged in but trying to access protected page
        if (authentication) {
          navigate("/login", { replace: true });
        }
      }

      setLoading(false);
    };

    checkAuth();
  }, []);

  if (loading) return <h1>Loading...</h1>;

  return <>{children}</>;
};

export default AuthLayout;
