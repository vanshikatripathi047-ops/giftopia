import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Lock, Mail } from "lucide-react";

export default function SignIn() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light p-6">
      <motion.div
        className="bg-white shadow-elegant rounded-3xl px-10 py-12 max-w-md w-full"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-serif font-bold text-center text-black mb-8">
          Welcome Back 👋
        </h2>

        <form className="space-y-6">
          <div>
            <label className="block text-black mb-2 font-poppins">Email</label>
            <div className="flex items-center border border-pastelPurple rounded-xl px-3">
              <Mail className="w-5 h-5 text-black" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full py-3 px-3 focus:outline-none focus:ring-2 focus:ring-pastelPurple font-poppins"
              />
            </div>
          </div>

          <div>
            <label className="block text-black mb-2 font-poppins">Password</label>
            <div className="flex items-center border border-pastelPurple rounded-xl px-3">
              <Lock className="w-5 h-5 text-black" />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full py-3 px-3 focus:outline-none focus:ring-2 focus:ring-pastelPurple font-poppins"
              />
            </div>
          </div>

          <div className="flex justify-between text-sm text-black mt-2 font-poppins">
            <Link to="#" className="hover:text-black">
              Forgot Password?
            </Link>
            <Link to="/signup" className="hover:text-black font-semibold">
              Create Account
            </Link>
          </div>

          <button
            type="submit"
            className="w-full mt-6 py-3 bg-offwhite text-black rounded-xl hover:bg-white font-poppins font-semibold transition-all shadow-elegant"
          >
            Sign In
          </button>
        </form>

        <p className="mt-8 text-center text-black font-poppins">
          By continuing, you agree to our{" "}
          <Link to="#" className="text-black hover:underline">
            Terms & Conditions
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
