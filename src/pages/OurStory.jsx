import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaHeart, FaUsers, FaAward, FaLeaf } from "react-icons/fa";

const OurStory = () => {
  const values = [
    {
      icon: <FaHeart className="text-red-500 text-3xl" />,
      title: "Passion for Craftsmanship",
      desc: "Every product tells a story of dedication and skill passed down through generations."
    },
    {
      icon: <FaUsers className="text-blue-500 text-3xl" />,
      title: "Empowering Artisans",
      desc: "We connect talented artisans with customers worldwide, ensuring fair compensation and recognition."
    },
    {
      icon: <FaAward className="text-yellow-500 text-3xl" />,
      title: "Quality Assurance",
      desc: "Each item undergoes rigorous quality checks to meet our standards of excellence."
    },
    {
      icon: <FaLeaf className="text-green-500 text-3xl" />,
      title: "Sustainable Practices",
      desc: "We promote eco-friendly materials and ethical sourcing for a better tomorrow."
    }
  ];

  const milestones = [
    { year: "2020", event: "Founded with 50 artisans" },
    { year: "2021", event: "Expanded to 200+ verified sellers" },
    { year: "2022", event: "Launched mobile app" },
    { year: "2023", event: "Reached 100,000+ happy customers" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastelPink via-white to-pastelBlue">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-20 px-6"
      >
        <h1 className="text-5xl font-serif font-bold text-dark mb-6">
          Our Story ✨
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto font-poppins">
          From humble beginnings to India's premier handcrafted gifting platform,
          discover the journey that brought artisans and customers together.
        </p>
      </motion.div>

      {/* Story Section */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-20"
        >
          <div>
            <h2 className="text-4xl font-serif font-bold text-dark mb-6">
              The Beginning
            </h2>
            <p className="text-gray-600 mb-4 font-poppins">
              It all started in a small workshop in Jaipur, where a group of passionate artisans
              were struggling to reach customers beyond their local markets. We saw an opportunity
              to bridge this gap and create a platform that celebrates India's rich craft heritage.
            </p>
            <p className="text-gray-600 font-poppins">
              Today, we connect over 500 verified artisans with customers across India and globally,
              ensuring that every purchase supports sustainable livelihoods and preserves traditional crafts.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-elegant p-8"
            style={{
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)"
            }}
          >
            <h3 className="text-2xl font-serif font-bold text-dark mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 font-poppins">
              To empower artisans, preserve India's craft heritage, and make handcrafted gifts
              accessible to everyone while promoting sustainable and ethical practices.
            </p>
          </motion.div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-serif font-bold text-center text-dark mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-elegant p-6 text-center hover:shadow-premium transition-all group"
                style={{
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.2)"
                }}
              >
                <div className="mb-4 flex justify-center group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-xl font-serif font-semibold text-dark mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 font-poppins text-sm">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Milestones Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-serif font-bold text-center text-dark mb-12">
            Our Journey
          </h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-elegant p-6 text-center min-w-[200px]"
                style={{
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.2)"
                }}
              >
                <div className="text-3xl font-serif font-bold text-accent mb-2">
                  {milestone.year}
                </div>
                <p className="text-gray-600 font-poppins">
                  {milestone.event}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center bg-gradient-to-r from-accent to-pastelPurple text-light rounded-3xl p-12 shadow-premium"
        >
          <h2 className="text-4xl font-serif font-bold mb-6">
            Join Our Community
          </h2>
          <p className="text-xl mb-8 font-poppins">
            Be part of the movement to support Indian artisans and discover unique handcrafted gifts.
          </p>
          <Link to="/categories" className="bg-light text-dark px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all shadow-lg hover:scale-105 inline-block">
            Explore Categories
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default OurStory;
