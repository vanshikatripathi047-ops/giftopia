// src/pages/Contact.jsx
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Heart, Star, Truck, Headphones } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white py-20 px-6 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-black opacity-5 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-black opacity-5 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-black opacity-3 rounded-full blur-2xl"></div>

      <motion.h1
        className="text-5xl font-serif font-bold text-center text-black mb-12 relative z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Get In Touch 📞
      </motion.h1>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 relative z-10">
        {/* Contact Form */}
        <motion.div
          className="bg-white shadow-2xl rounded-3xl p-8 border border-gray-200 relative overflow-hidden"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-black opacity-10 rounded-bl-full"></div>

          <div className="flex items-center mb-6">
            <Send className="w-8 h-8 text-black mr-3" />
            <h2 className="text-3xl font-serif font-semibold text-black">Send us a message</h2>
          </div>
          <form className="space-y-6">
            <div>
              <label className="block text-black mb-2 font-poppins font-medium">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent font-poppins transition-all duration-300 bg-gray-50 hover:bg-white"
              />
            </div>
            <div>
              <label className="block text-black mb-2 font-poppins font-medium">Email</label>
              <input
                type="email"
                placeholder="Your email"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent font-poppins transition-all duration-300 bg-gray-50 hover:bg-white"
              />
            </div>
            <div>
              <label className="block text-black mb-2 font-poppins font-medium">Message</label>
              <textarea
                rows="5"
                placeholder="Your message"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent font-poppins transition-all duration-300 bg-gray-50 hover:bg-white resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 font-poppins font-semibold transition-all duration-300 shadow-2xl hover:shadow-black/25 transform hover:scale-105"
            >
              Send Message ✨
            </button>
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-white shadow-2xl rounded-3xl p-8 border border-gray-200">
            <div className="flex items-center mb-6">
              <Heart className="w-8 h-8 text-black mr-3" />
              <h2 className="text-3xl font-serif font-semibold text-black">Contact Information</h2>
            </div>
            <div className="space-y-6">
              <motion.div
                className="flex items-center space-x-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <Mail className="w-8 h-8 text-black flex-shrink-0" />
                <div>
                  <p className="font-poppins font-semibold text-black">Email</p>
                  <p className="text-gray-600 font-poppins">support@giftinghub.com</p>
                </div>
              </motion.div>
              <motion.div
                className="flex items-center space-x-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <Phone className="w-8 h-8 text-black flex-shrink-0" />
                <div>
                  <p className="font-poppins font-semibold text-black">Phone</p>
                  <p className="text-gray-600 font-poppins">+91 98765 43210</p>
                </div>
              </motion.div>
              <motion.div
                className="flex items-center space-x-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <MapPin className="w-8 h-8 text-black flex-shrink-0" />
                <div>
                  <p className="font-poppins font-semibold text-black">Address</p>
                  <p className="text-gray-600 font-poppins">123 Artisan Street, Craft City, India</p>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            className="bg-black text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {/* Decorative elements */}
            <div className="absolute top-4 right-4 opacity-20">
              <Star className="w-6 h-6" />
            </div>
            <div className="absolute bottom-4 left-4 opacity-20">
              <Heart className="w-6 h-6" />
            </div>

            <div className="flex items-center mb-4">
              <Headphones className="w-8 h-8 mr-3" />
              <h3 className="text-2xl font-serif font-semibold">Why Choose Us?</h3>
            </div>
            <ul className="space-y-3 font-poppins">
              <motion.li
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <Truck className="w-5 h-5 mr-3 flex-shrink-0" />
                ✓ Verified artisans and sellers
              </motion.li>
              <motion.li
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0 }}
              >
                <Heart className="w-5 h-5 mr-3 flex-shrink-0" />
                ✓ Authentic handcrafted products
              </motion.li>
              <motion.li
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
              >
                <Truck className="w-5 h-5 mr-3 flex-shrink-0" />
                ✓ Fast and secure delivery
              </motion.li>
              <motion.li
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 }}
              >
                <Headphones className="w-5 h-5 mr-3 flex-shrink-0" />
                ✓ 24/7 customer support
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
