import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";

export default function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light p-6">
      <motion.div
        className="bg-white shadow-elegant rounded-3xl px-10 py-12 max-w-md w-full"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-serif font-bold text-center text-black mb-8">
          Create Your Account ✨
        </h2>

        <form className="space-y-6">
          <div>
            <label className="block text-black mb-2 font-poppins">Full Name</label>
            <div className="flex items-center border border-pastelPurple rounded-xl px-3">
              <User className="w-5 h-5 text-black" />
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full py-3 px-3 focus:outline-none focus:ring-2 focus:ring-pastelPurple font-poppins"
              />
            </div>
          </div>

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
                placeholder="Create a password"
                className="w-full py-3 px-3 focus:outline-none focus:ring-2 focus:ring-pastelPurple font-poppins"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-6 py-3 bg-pastelwhite text-black rounded-xl hover:bg-pastelPurple font-poppins font-semibold transition-all shadow-elegant"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-8 text-center text-black font-poppins">
          Already have an account?{" "}
          <Link to="/signin" className="text-pastelPurple hover:underline font-semibold">
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
