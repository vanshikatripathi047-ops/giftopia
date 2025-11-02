import React from "react";
import { FaInstagram, FaFacebookF, FaTwitter, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 py-16 mt-24 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* About Section */}
        <div className="p-4">
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Giftopia</h2>
          <p className="text-sm font-poppins font-medium leading-relaxed text-gray-700">
            A verified gifting platform where every product tells a real story.
            Explore authentic handmade products and verified sellers connected
            directly through Instagram.
          </p>
        </div>

        {/* Quick Links */}
        <div className="p-4">
          <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">Quick Links</h2>
          <ul className="space-y-3 font-poppins font-medium">
            <li><a href="/" className="hover:text-purple-600 transition-colors">Home</a></li>
            <li><a href="/categories" className="hover:text-purple-600 transition-colors">Categories</a></li>
            <li><a href="/story" className="hover:text-purple-600 transition-colors">Our Story</a></li>
            <li><a href="/contact" className="hover:text-purple-600 transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="p-4">
          <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">Contact Us</h2>
          <p className="font-poppins font-medium">Email: <a href="mailto:support@giftopia.in" className="hover:text-pink-600 transition-colors">support@giftopia.in</a></p>
          <p className="font-poppins font-medium">Phone: +91 98765 43210</p>
          <p className="font-poppins font-medium">Location: Delhi, India 🇮🇳</p>
        </div>

        {/* Socials */}
        <div className="p-4">
          <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">Follow Us</h2>
          <div className="flex gap-6 text-xl">
            <a href="https://instagram.com" className="hover:text-pink-600 transition-all transform hover:scale-110"><FaInstagram /></a>
            <a href="https://facebook.com" className="hover:text-pink-600 transition-all transform hover:scale-110"><FaFacebookF /></a>
            <a href="https://twitter.com" className="hover:text-pink-600 transition-all transform hover:scale-110"><FaTwitter /></a>
            <a href="mailto:support@giftopia.in" className="hover:text-pink-600 transition-all transform hover:scale-110"><FaEnvelope /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 text-center text-sm font-poppins font-medium border-t border-gray-300 pt-8 text-gray-600">
        © {new Date().getFullYear()} Giftopia. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
