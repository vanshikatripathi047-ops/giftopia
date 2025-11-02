import React from "react";
import { motion } from "framer-motion";
import { Gift, Star, Sparkles, Users } from "lucide-react";

export default function Offers() {
  const offers = [
    {
      id: 1,
      title: "✨ Diwali Special: Flat 30% Off",
      desc: "Celebrate this festive season with handmade gifts. Offer valid till Nov 15.",
      code: "DIWALI30",
    },
    {
      id: 2,
      title: "🎁 Buy 2 Get 1 Free",
      desc: "Add 3 verified products to your cart — pay only for 2!",
      code: "CRAFTBONUS",
    },
    {
      id: 3,
      title: "🪔 Free Shipping Above ₹999",
      desc: "We deliver handcrafted happiness — shipping's on us!",
      code: "FREESHIP",
    },
  ];

  const rewards = [
    {
      icon: <Star className="text-yellow-600 w-8 h-8" />,
      title: "Earn Reward Points",
      desc: "Get 10 points for every ₹100 spent. Redeem points on your next purchase!",
    },
    {
      icon: <Gift className="text-gray-400 w-8 h-8" />,
      title: "Birthday Surprises",
      desc: "Exclusive birthday gifts for our loyal customers — auto-applied to your account.",
    },
    {
      icon: <Users className="text-yellow-600 w-8 h-8" />,
      title: "Refer & Earn",
      desc: "Invite your friends! They get ₹100 off, and you earn 200 points.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      {/* Title Section */}
      <motion.h1
        className="text-5xl font-serif font-extrabold text-center text-black mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        🎉 Offers & Rewards
      </motion.h1>

      {/* Offers Section */}
      <motion.div
        className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
      >
        {offers.map((offer) => (
          <motion.div
            key={offer.id}
            className="bg-white/90 backdrop-blur-md border border-gray-200/50 shadow-2xl rounded-3xl p-8 text-center hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] hover:-translate-y-2 transition-all"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Sparkles className="w-10 h-10 text-yellow-600 mx-auto mb-3" />
            <h3 className="text-2xl font-serif font-semibold text-black mb-2">
              {offer.title}
            </h3>
            <p className="text-gray-600 mb-4 font-poppins">{offer.desc}</p>
            <div className="text-sm bg-gradient-to-r from-yellow-600 to-yellow-500 inline-block px-3 py-1 rounded-full text-white font-poppins font-medium shadow-md">
              Coupon: {offer.code}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Rewards Section */}
      <motion.div
        className="max-w-6xl mx-auto mt-24"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-4xl font-serif font-bold text-center text-black mb-10">
          🌟 Loyalty Rewards
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {rewards.map((reward, index) => (
            <motion.div
              key={index}
              className="bg-white/90 backdrop-blur-md border border-gray-200/50 rounded-3xl shadow-2xl p-8 text-center hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] transition-all hover:-translate-y-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4 flex justify-center">{reward.icon}</div>
              <h4 className="text-xl font-serif font-semibold text-black mb-2">
                {reward.title}
              </h4>
              <p className="text-gray-600 font-poppins">{reward.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Refer & Earn CTA */}
      <motion.div
        className="max-w-3xl mx-auto text-center mt-24 bg-gradient-to-br from-gray-900 to-black text-white py-14 px-6 rounded-3xl shadow-2xl border border-gray-700"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-4xl font-serif font-bold mb-3">💌 Refer & Earn</h2>
        <p className="mb-5 text-lg font-poppins text-gray-300">
          Share *The India Craft House* with your friends.
          They get ₹100 off on their first order — you earn 200 reward points!
        </p>
        <button className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white font-poppins font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all">
          Invite Now
        </button>
      </motion.div>

      {/* Final Note */}
      <p className="text-center mt-16 text-gray-500 text-sm font-poppins">
        *All offers and rewards are valid for verified customers only.
      </p>
    </div>
  );
}
