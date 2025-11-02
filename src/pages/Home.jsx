import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaInstagram, FaCheckCircle, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Home = () => {
  const slides = [
    { src: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (3).jpg', alt: 'Handmade Mandala Art' },
    { src: '/images/lifestyle gifting/home and decore gifts/home decore (1).jpg', alt: 'Home Decor Gifts' },

    { src: '/images/corporate/diary and pens/diary & pens (1).jpg', alt: 'Corporate Gifts' },
    { src: '/images/corporate/diary and pens/diary & pens (6).jpg', alt: 'Diary and Pens' },
    { src: '/images/jewellery/neckpiece/neckpieces (7).jpg', alt: 'Jewelry Necklace' },
    
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="bg-white text-black">
      {/* HERO SECTION: Split, minimal glass on text */}
      <section className="relative h-[90vh] flex items-center px-12 bg-white">
        {/* Left: Barely-there glass under text */}
        <div
          className="max-w-xl w-1/2 flex flex-col justify-center"
          style={{
            background: "rgba(255,255,255,0.06)", // Very subtle glass, almost none
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            // No box, border, padding, or shadow!
          }}
        >
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-black text-5xl md:text-6xl font-serif font-extrabold mb-6 leading-tight"
            style={{ textShadow: "1px 1px 0 #C0C0C0" }}
          >
            Verified Gifts that Tell Real Stories <span role="img" aria-label="gift" className="ml-2">🎁</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-[#353535] text-lg md:text-xl mb-8 font-poppins"
            style={{ color: "#353535" }}
          >
            Each gift is connected to a real artisan and verified Instagram seller.
            Experience authenticity, love, and craftsmanship from real people.
          </motion.p>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <Link
              to="/categories"
              className="bg-black text-white px-8 py-3 rounded-full font-poppins font-semibold hover:bg-[#ECECEC] hover:text-black transition-all shadow-elegant border border-[#C0C0C0]"
              style={{ borderColor: "#C0C0C0" }}
            >
              Explore Categories
            </Link>
          </motion.div>
        </div>
        {/* Right: Slide product image, pop-in animation */}
        <div className="w-1/2 flex justify-center items-center relative h-full">
          <Link to="/categories">
            <motion.img
              key={slides[currentSlide].src}
              src={slides[currentSlide].src}
              alt={slides[currentSlide].alt}
              initial={{ opacity: 0, scale: 0.8, x: 60 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 60 }}
              transition={{ duration: 0.9 }}
              className="rounded-3xl shadow-lg h-[28rem] w-auto object-cover border-4 border-[#ECECEC] cursor-pointer"
              style={{ boxShadow: "0 12px 48px 0 rgba(31,38,135,0.18)" }}
            />
          </Link>
          {/* Slide navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition"
          >
            <FaChevronRight />
          </button>
          {/* Slide dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
            {slides.map((item, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full border border-[#232323] transition`}
                style={{
                  backgroundColor: currentSlide === idx ? '#232323' : '#ECECEC',
                  borderColor: '#232323'
                }}
                onClick={() => setCurrentSlide(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-20 px-6 md:px-12 bg-[#F2F2F2]">
        <h2 className="text-4xl font-serif font-bold text-center mb-12 text-[#232323]">
          🔥 Trending Verified Gifts
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: 'Elegant Gold Necklace', image: '/images/jewellery/neckpiece/neckpieces (1).jpg' },
            { name: 'Crystal Vase Collection', image: '/images/lifestyle gifting/home and decore gifts/home decore (2).jpg' },
            { name: 'Handcrafted Mandala Art', image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (6).jpg' },
            { name: 'Luxury Leather Diary', image: '/images/corporate/diary and pens/diary & pens (2).jpg' }
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="rounded-2xl overflow-hidden transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.08)", // Even lighter glass
                boxShadow: "0 4px 24px 0 rgba(31,38,135,0.11)",
                borderRadius: "24px",
                border: "1px solid rgba(255,255,255,0.05)",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)"
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="font-poppins font-semibold text-lg mb-2 text-black">{item.name}</h3>
                <p className="text-[#5A5A5A] mb-3 font-poppins">Verified Seller • Real Instagram Link</p>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-black font-poppins font-semibold hover:text-[#353535] transition-colors flex items-center gap-2"
                >
                  <FaInstagram style={{ color: "#232323" }} /> View on Instagram
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Verified Sellers Carousel */}
      <section className="py-20 bg-white text-center">
        <h2 className="text-4xl font-serif font-bold mb-12 text-black">💫 Verified Sellers</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {[
            { name: "Riya", image: '/images/WhatsApp Image 2025-11-01 at 7.15.17 PM (1).jpeg' },
            { name: "Kunal", image: '/images/WhatsApp Image 2025-11-01 at 7.15.18 PM.jpeg' },
            { name: "Meera", image: '/images/WhatsApp Image 2025-11-01 at 7.15.18 PM (2).jpeg' },
            { name: "Aarav", image: '/images/WhatsApp Image 2025-11-01 at 7.15.18 PM (1).jpeg' },
            { name: "Sanya", image: '/images/WhatsApp Image 2025-11-01 at 7.15.17 PM.jpeg' },
          ].map((seller, i) => (
            <motion.div
              key={seller.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white shadow-elegant rounded-xl p-6 w-64 hover:shadow-premium transition-all border border-[#464040]"
              style={{ borderColor: "#464040" }}
            >
              <img
                src={seller.image}
                alt={seller.name}
                className="rounded-full w-24 h-24 mx-auto mb-4 object-cover border-4 border-[#464040]"
                style={{ borderColor: "#464040" }}
              />
              <h3 className="font-poppins font-semibold text-lg text-black">{seller.name}</h3>
              <p className="text-[#5A5A5A] text-sm font-poppins">Verified Artisan</p>
              <div className="mt-3 flex justify-center gap-2" style={{ color: "#e8d70a" }}>
                {[1, 2, 3, 4, 5].map((s) => <FaStar key={s} />)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 px-6 md:px-16 bg-[#222]">
        <div className="max-w-6xl mx-auto text-left">
          <h2 className="text-4xl font-serif font-bold text-white mb-8">🌍 Our Mission</h2>
          <p className="text-[#ECECEC] text-lg leading-relaxed font-poppins">
            At Giftopia, our mission is to restore trust in online gifting by connecting buyers
             verified sellers products from Social medias. Each artisan's story adds emotion, value,
            and trust to every product. From handmade jewelry to eco-friendly crafts — we promote
            authenticity, sustainability, and love.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <h2 className="text-4xl font-serif font-bold text-center mb-12 text-black">💬 What Our Buyers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          {[
            { name: "Ananya", review: "I loved the necklace I bought! The seller was real, responsive and honest!" },
            { name: "Rahul", review: "Finally a gifting site I can trust. The Instagram links are 100% genuine!" },
            { name: "Tara", review: "So refreshing to see verified artisans get visibility and fair earnings." },
          ].map((t, i) => (
            <motion.div
              key={t.name}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl p-6 text-center border border-[#ECECEC]"
              style={{
                background: "rgba(255,255,255,0.07)",
                boxShadow: "0 4px 24px 0 rgba(31,38,135,0.10)",
                borderRadius: "24px",
                border: "1px solid rgba(255,255,255,0.04)",
                backdropFilter: "blur(2px)",
                WebkitBackdropFilter: "blur(2px)",
                borderColor: "#ECECEC"
              }}
            >
              <p className="text-[#353535] italic mb-4 font-poppins">"{t.review}"</p>
              <h4 className="font-poppins font-bold text-[#222]">{t.name}</h4>
              <FaCheckCircle className="text-[#232323] mx-auto mt-2" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 text-center bg-white text-black">
        <h2 className="text-3xl font-serif font-bold mb-4">Stay Updated 💌</h2>
        <p className="mb-6 text-[#353535] font-poppins">Join our newsletter for new arrivals, verified updates & festive offers!</p>
        <form className="flex justify-center gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-full bg-[#ECECEC] text-black w-64 focus:outline-none font-poppins"
            style={{ backgroundColor: "#ECECEC" }}
          />
          <button
            type="submit"
            className="bg-black text-white px-6 py-2 rounded-full font-poppins font-semibold hover:bg-[#2A2A2A] hover:text-[#ECECEC] transition-colors shadow-elegant"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
};

export default Home;
