import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import authService from "../appwrite/auth";
import { useNavigate } from "react-router-dom";
import { logout as dispatchLogout } from "../redux/authSlice";
import { useDispatch } from "react-redux";
import {toast} from 'react-toastify'

export default function Navbar({ isAuthenticated, user, onLogout }) {

  const [isOpen, setIsOpen] = useState(false);
  let navigate=useNavigate()
  let dispatch=useDispatch()
    let auth=useSelector((state)=>state.auth)

    let handleLogout=async()=>{
        try {
            await authService.logout()
            dispatch(dispatchLogout())
            toast.success("logged out successfully")
            navigate("/login")
        } catch (error) {
            console.log("react::logout::error",error)
        }
    }
  return (
    <nav className="bg-white shadow-md border-b">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-emerald-600 tracking-wide"
          >
            ExpenseTracker
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {auth.status && (
              <>
                <Link
                  to="/dashboard"
                  className="text-gray-700 hover:text-emerald-600 transition"
                >
                  Dashboard
                </Link>

                <Link
                  to="/transactions"
                  className="text-gray-700 hover:text-emerald-600 transition"
                >
                  Transactions
                </Link>

                <Link
                  to="/reports"
                  className="text-gray-700 hover:text-emerald-600 transition"
                >
                  Reports
                </Link>
              </>
            )}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            {auth.status ? (
              <>
                <span className="text-gray-600 font-medium">
                  Hi, {auth.userData?.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-emerald-600"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="flex flex-col px-5 py-4 space-y-4">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-emerald-600"
                >
                  Dashboard
                </Link>

                <Link
                  to="/transactions"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-emerald-600"
                >
                  Transactions
                </Link>

                <Link
                  to="/reports"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-emerald-600"
                >
                  Reports
                </Link>

                <div className="border-t pt-3">
                  <p className="mb-2 text-gray-600">
                    Hi, {auth.userData?.name}
                  </p>

                  <button
                    onClick={onLogout}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-emerald-600"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="bg-emerald-600 text-white py-2 rounded-lg text-center"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
