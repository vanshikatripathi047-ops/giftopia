import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaStar, FaHeart, FaShoppingCart, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Hero slides data
const heroSlides = [
  { src: '/images/lifestyle gifting/home and decore gifts/home decore (1).jpg', alt: 'Home Decor Gifts' },
  { src: '/images/corporate/diary and pens/diary & pens (1).jpg', alt: 'Corporate Gifts' }
];

// Main categories data with multiple images for each
const mainCategories = [
  {
    name: 'Jewellery',
    images: [
      '/images/jewellery/ring/rings (12).jpg',
      '/images/jewellery/cuff bracelets/cuff bracelet (2).jpg',
      '/images/jewellery/earnings/Earrings  (2).jpg',
      '/images/jewellery/neckpiece/neckpieces (4).jpg',

    ],
    slug: 'jewelry'
  },
  {
    name: 'Home Decor',
    images: [
      '/images/lifestyle gifting/home and decore gifts/home decore (1).jpg',
      '/images/lifestyle gifting/home and decore gifts/home decore (2).jpg',
      '/images/lifestyle gifting/home and decore gifts/home decore (3).jpg',
      '/images/lifestyle gifting/home and decore gifts/home decore (4).jpg'
    ],
    slug: 'home-decor'
  },
  {
    name: 'Spiritual Gifts',
    images: [
      '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (1).jpg',
      '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (2).jpg',
      '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (3).jpg',
      '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (4).jpg',
      '/images/_Resin mini Ganesha decor_ Add a splash of….jpg',
      '/images/“A return gift wrapped in devotion – Jai Shri… (1).jpg',
      '/images/“A return gift wrapped in devotion – Jai Shri….jpg',
      '/images/Resin pooja plate.jpg',
      '/images/Resin Frames✨💕 Krishna ji frames💐Radhe Radhe….jpg',
      '/images/resin car dashboard stand__.jpg',
      '/images/To Order Dm us on WhatsApp (+91 9137138558) ~ can….jpg',
      '/images/undefined (12).jpg',
      '/images/undefined (14).jpg',
      '/images/undefined (16).jpg',
      '/images/undefined (17).jpg',
      '/images/undefined (18).jpg',
    ],
    slug: 'spiritual'
  },
  {
    name: 'Corporate Gifts',
    images: [
      '/images/corporate/diary and pens/diary & pens (1).jpg',
      '/images/corporate/diary and pens/diary & pens (2).jpg',
      '/images/corporate/diary and pens/diary & pens (3).jpg',
      '/images/corporate/diary and pens/diary & pens (4).jpg'
    ],
    slug: 'corporate'
  },
  {
    name: 'Occasions',
    images: [
      '/images/occasions/diwali specials/hampers (1).jpg',
      '/images/occasions/diwali specials/hampers (2).jpg',
      '/images/occasions/diwali specials/hampers (3).jpg',
      '/images/occasions/diwali specials/hampers (4).jpg'
    ],
    slug: 'occasions'
  },
  {
    name: 'Gifting for Loved Ones',
    images: [
      '/images/gifting for your loved ones/boys/gucci hamper.jpg',
      '/images/gifting for your loved ones/boys/Messi bouquet.jpg',
      '/images/gifting for your loved ones/boys/nivea hamper.jpg',
      '/images/gifting for your loved ones/boys/perfume watch.jpg'
    ],
    slug: 'loved-ones'
  },
  {
    name: 'Zodiac Gifts',
    images: [
      '/images/lifestyle gifting/zodic gifts/zodic sign gifts (1).jpg',
      '/images/lifestyle gifting/zodic gifts/zodic sign gifts (2).jpg',
      '/images/lifestyle gifting/zodic gifts/zodic sign gifts (3).jpg',
      '/images/lifestyle gifting/zodic gifts/zodic sign gifts (4).jpg'
    ],
    slug: 'zodiac'
  },

  {
    name: 'Customized gifts',
    images: [
      '/images/Surprise your love ones, make every moment special….jpg',
      '/images/Resin Frames✨💕 Krishna ji frames💐Radhe Radhe….jpg',
      '/images/resin car dashboard stand__.jpg',
      '/images/jewellery/earnings/Earrings  (1).jpg'
    ],
    slug: 'custom-hamper'
  }
];

// For Her and For Him data
const genderCategories = [
  {
    name: 'For Her',
    images: [
      '/images/_Custom Personalised Hair Claw Clips_ - A….jpg',
    ],
    slug: 'loved-ones'
  },
  {
    name: 'For Him',
    images: [
      '/images/gifting for your loved ones/boys/Messi bouquet.jpg',
      '/images/gifting for your loved ones/boys/perfume watch.jpg',
      '/images/_Resin mini Ganesha decor_ Add a splash of….jpg',
      '/images/resin car dashboard stand__.jpg',
      '/images/To Order Dm us on WhatsApp (+91 9137138558) ~ can….jpg'
    ],
    slug: 'loved-ones'
  }
];

// Static products array with actual products from images - easy to add/remove with comments
const products = [
  // Jewelry - Earrings
  {
    id: 1,
    name: 'Elegant Gold Earrings',
    price: 2500,
    rating: '4.5',
    isBestseller: true,
    image: "images/jewellery/earnings/Earrings  (1).jpg"
  },
  {
    id: 2,
    name: 'Diamond Stud Earrings',
    price: 4500,
    rating: '4.8',
    isBestseller: false,
    image:"/images/undefined (24).jpg"
  },
  {
    id: 3,
    name: 'Silver Hoop Earrings',
    price: 1500,
    rating: '4.2',
    isBestseller: false,
    image: "/images/undefined (25).jpg"
  },
  {
    id: 4,
    name: 'Pearl Drop Earrings',
    price: 3000,
    rating: '4.6',
    isBestseller: false,
    image: '/images/undefined (26).jpg'
  },
  {
    id: 5,
    name: 'pearl Chandelier Earrings',
    price: 4000,
    rating: '4.7',
    isBestseller: true,
    image: '/images/Buds Earrings.jpg'
  },
  {
    id: 7,
    name: 'Minimalist Silver Earrings',
    price: 1200,
    rating: '4.3',
    isBestseller: false,
    image: '/images/✦ Note_ All images are sourced from various creators and are shared for inspiration only_✦.jpg'
  },
  {
    id: 8,
    name: 'Gold Vintage Earrings',
    price: 1800,
    rating: '4.5',
    isBestseller: false,
    image: '/images/jewellery/earnings/Earrings  (3).jpg'
  },
  {
    id: 9,
    name: 'Rose Gold Hoops',
    price: 2800,
    rating: '4.6',
    isBestseller: true,
    image: '/images/Shop ANITA KO Zoe 18-karat rose gold hoop….jpg'
  },
  // Jewelry - Necklaces
  {
    id: 10,
    name: 'Gold Chain Necklace',
    price: 5000,
    rating: '4.8',
    isBestseller: true,
    image: '/images/jewellery/neckpiece/neckpieces (1).jpg'
  },
  {
    id: 11,
    name: 'Silver Pendant Necklace',
    price: 2500,
    rating: '4.5',
    isBestseller: false,
    image: '/images/jewellery/neckpiece/neckpieces (2).jpg'
  },
  {
    id: 12,
    name: 'Crystal Beaded Necklace',
    price: 2000,
    rating: '4.3',
    isBestseller: false,
    image: '/images/jewellery/neckpiece/neckpieces (3).jpg'
  },
  {
    id: 13,
    name: 'Layered Chain Necklace',
    price: 3500,
    rating: '4.6',
    isBestseller: false,
    image: '/images/jewellery/neckpiece/neckpieces (4).jpg'
  },
  {
    id: 14,
    name: 'Pearl Strand Necklace',
    price: 4000,
    rating: '4.7',
    isBestseller: true,
    image: '/images/jewellery/neckpiece/neckpieces (5).jpg'
  },
  // Jewelry - Bracelets
  {
    id: 15,
    name: 'Gold Bangle Set',
    price: 4000,
    rating: '4.6',
    isBestseller: true,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (1).jpg'
  },
  {
    id: 16,
    name: 'Silver Cuff Bracelet',
    price: 1800,
    rating: '4.4',
    isBestseller: false,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (2).jpg'
  },
  // Jewelry - Rings
  {
    id: 17,
    name: 'Diamond Engagement Ring',
    price: 15000,
    rating: '4.9',
    isBestseller: true,
    image: '/images/jewellery/ring/rings (1).jpg'
  },
  {
    id: 18,
    name: 'Gold Wedding Band',
    price: 8000,
    rating: '4.7',
    isBestseller: false,
    image: '/images/jewellery/ring/rings (2).jpg'
  },
  // Home Decor
  {
    id: 19,
    name: 'Elegant Home Decor',
    price: 3500,
    rating: '4.6',
    isBestseller: true,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (1).jpg'
  },
  {
    id: 20,
    name: 'Modern Decor Piece',
    price: 2800,
    rating: '4.4',
    isBestseller: false,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (2).jpg'
  },
  {
    id: 21,
    name: 'Classic Decor Item',
    price: 2200,
    rating: '4.2',
    isBestseller: false,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (3).jpg'
  },
  {
    id: 22,
    name: 'Contemporary Decor',
    price: 3100,
    rating: '4.5',
    isBestseller: false,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (4).jpg'
  },
  // Spiritual Gifts
  {
    id: 23,
    name: 'Handmade Mandala Art',
    price: 1800,
    rating: '4.7',
    isBestseller: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (3).jpg'
  },
  {
    id: 24,
    name: 'Spiritual Mandala Painting',
    price: 2500,
    rating: '4.5',
    isBestseller: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (5).jpg'
  },
  
  {
    id: 25,
    name: 'Resin Mini Ganesha Decor',
    price: 1500,
    rating: '4.5',
    isBestseller: true,
    image: '/images/_Resin mini Ganesha decor_ Add a splash of….jpg'
  },
  {
    id: 26,
    name: ' Krishna beautiful mandala',
    price: 1200,
    rating: '4.7',
    isBestseller: false,
    image: '/images/🌺Fusion of two art forms🌺 And those KRISHNA….jpg'
  },
  {
    id: 27,
    name: 'Jai Shri Krishna Return Gift',
    price: 1200,
    rating: '4.7',
    isBestseller: false,
    image: '/images/“A return gift wrapped in devotion – Jai Shri….jpg'
  },
  {
    id: 28,
    name: 'Resin Pooja Plate',
    price: 1800,
    rating: '4.8',
    isBestseller: true,
    image: '/images/Resin pooja plate.jpg'
  },
  {
    id: 29,
    name: 'Krishna Ji Resin Frames',
    price: 2200,
    rating: '4.6',
    isBestseller: false,
    image: '/images/Resin Frames✨💕 Krishna ji frames💐Radhe Radhe….jpg'
  },
  {
    id: 30,
    name: 'Resin Car Dashboard Stand',
    price: 1000,
    rating: '4.4',
    isBestseller: false,
    image: '/images/resin car dashboard stand__.jpg'
  },
  {
    id: 31,
    name: 'Custom Order via WhatsApp',
    price: 0, // Contact for price
    rating: '5.0',
    isBestseller: false,
    image: '/images/To Order Dm us on WhatsApp (+91 9137138558) ~ can….jpg'
  },
  {
    id: 32,
    name: ' Resin Spiritual plate',
    price: 1300,
    rating: '4.3',
    isBestseller: false,
    image: '/images/undefined (12).jpg'
  },
  {
    id: 33,
    name: 'Resin Spiritual gift',
    price: 1300,
    rating: '4.3',
    isBestseller: false,
    image: '/images/undefined (14).jpg'
  },
  {
    id: 34,
    name: 'Resin Pooja Plate',
    price: 1300,
    rating: '4.3',
    isBestseller: false,
    image: '/images/undefined (16).jpg'
  },
  {
    id: 35,
    name: 'Spiritual Decor Item 17',
    price: 1300,
    rating: '4.3',
    isBestseller: false,
    image: '/images/undefined (17).jpg'
  },
  {
    id: 36,
    name: 'Spiritual Decor Item 18',
    price: 1300,
    rating: '4.3',
    isBestseller: false,
    image: '/images/undefined (18).jpg'
  },
  // Corporate Gifts
  {
    id: 37,
    name: 'Executive Leather Diary',
    price: 2500,
    rating: '4.6',
    isBestseller: true,
    image: '/images/corporate/diary and pens/diary & pens (1).jpg'
  },
  {
    id: 38,
    name: 'Business Card Holder',
    price: 800,
    rating: '4.3',
    isBestseller: false,
    image: '/images/corporate/diary and pens/diary & pens (2).jpg'
  },
  {
    id: 39,
    name: 'Luxury Pen Set',
    price: 1500,
    rating: '4.5',
    isBestseller: false,
    image: '/images/corporate/diary and pens/diary & pens (3).jpg'
  },
  {
    id: 40,
    name: 'Desk Organizer',
    price: 1200,
    rating: '4.4',
    isBestseller: false,
    image: '/images/corporate/diary and pens/diary & pens (4).jpg'
  },
  // Occasions
  {
    id: 41,
    name: 'Diwali Decor Set',
    price: 3000,
    rating: '4.8',
    isBestseller: true,
    image: '/images/occasions/diwali specials/hampers (1).jpg'
  },
  {
    id: 42,
    name: 'Festival Gift Hamper',
    price: 2500,
    rating: '4.5',
    isBestseller: false,
    image: '/images/occasions/diwali specials/hampers (2).jpg'
  },
  // Gifting for Loved Ones - Boys
  {
    id: 43,
    name: 'Boys Gift Set',
    price: 2000,
    rating: '4.5',
    isBestseller: true,
    image: '/images/gifting for your loved ones/boys/gucci hamper.jpg'
  },
  {
    id: 44,
    name: 'Kids Hamper',
    price: 1800,
    rating: '4.4',
    isBestseller: false,
    image: '/images/gifting for your loved ones/boys/Messi bouquet.jpg'
  },
  {
    id: 45,
    name: 'Perfume Watch Set',
    price: 2200,
    rating: '4.6',
    isBestseller: false,
    image: '/images/gifting for your loved ones/boys/perfume watch.jpg'
  },
  // Gifting for Loved Ones - Girls
  {
    id: 46,
    name: 'Girls Gift mandal earrings',
    price: 2200,
    rating: '4.6',
    isBestseller: true,
    image: '/images/Handmade Mandala earrings ✨ These are Lightweight….jpg'
  },
  {
    id: 47,
    name: 'Princess Gift Set',
    price: 1900,
    rating: '4.5',
    isBestseller: false,
    image: '/images/A little throwback to this beauty 🤗 Still….jpg'
  },
  // Zodiac Gifts
  {
    id: 48,
    name: 'Aries Zodiac Gift',
    price: 1500,
    rating: '4.4',
    isBestseller: false,
    image: '/images/lifestyle gifting/zodic gifts/zodic sign gifts (1).jpg'
  },
  {
    id: 49,
    name: 'Leo Zodiac Decor',
    price: 1800,
    rating: '4.5',
    isBestseller: true,
    image: '/images/lifestyle gifting/zodic gifts/zodic sign gifts (2).jpg'
  },
  // Unique Gifts
  {
    id: 50,
    name: 'Doctor Customized Gift set',
    price: 2500,
    rating: '4.7',
    isBestseller: true,
    image: '/images/Doctor combo 🩺🥼 Includes 1 Turbo bottle 1 Doctor….jpg'
  },
  {
    id: 51,
    name: 'Personalized Item',
    price: 2000,
    rating: '4.5',
    isBestseller: false,
    image: '/images/Clique no link e personalize esse presente….jpg'
  },
  // For Her
  {
    id: 52,
    name: 'Women\'s clip with name customized',
    price: 3500,
    rating: '4.6',
    isBestseller: true,
    image: '/images/_Custom Personalised Hair Claw Clips_ - A….jpg'
  },
  // For Him
  {
    id: 53,
    name: 'Men\'s Sports gift',
    price: 2500,
    rating: '4.5',
    isBestseller: true,
    image: '/images/gifting for your loved ones/boys/Messi bouquet.jpg'
  },
  {
    id: 54,
    name: 'Wallet & Belt Set',
    price: 2200,
    rating: '4.5',
    isBestseller: true,
    image: '/images/gifting for your loved ones/boys/perfume watch.jpg'
  },
  {
    id: 55,
    name: 'krishna Mandala Painting',
    price: 2500,
    rating: '4.5',
    isBestseller: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (4).jpg'
  },
  {
    id: 56,
    name: 'Ganesha Mandala Painting',
    price: 2500,
    rating: '4.5',
    isBestseller: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (7).jpg'
  },
  {
    id: 57,
    name: 'Om Mandala Painting',
    price: 2500,
    rating: '4.5',
    isBestseller: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (8).jpg'
  },
  {
    id: 58,
    name: 'Spiritual Painting',
    price: 2500,
    rating: '4.5',
    isBestseller: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (6).jpg'
  },
  
];

const Categories = () => {
  const [heroSlide, setHeroSlide] = useState(0);
  const [categorySlides, setCategorySlides] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const categoryIntervals = mainCategories.map((_, index) => {
      return setInterval(() => {
        setCategorySlides(prev => ({
          ...prev,
          [index]: ((prev[index] || 0) + 1) % mainCategories[index].images.length
        }));
      }, 3000 + index * 500); // Stagger the intervals
    });

    return () => {
      categoryIntervals.forEach(clearInterval);
    };
  }, []);

  const nextHeroSlide = () => setHeroSlide((prev) => (prev + 1) % heroSlides.length);
  const prevHeroSlide = () => setHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const nextCategorySlide = (categoryIndex) => {
    setCategorySlides(prev => ({
      ...prev,
      [categoryIndex]: ((prev[categoryIndex] || 0) + 1) % mainCategories[categoryIndex].images.length
    }));
  };

  const prevCategorySlide = (categoryIndex) => {
    setCategorySlides(prev => ({
      ...prev,
      [categoryIndex]: ((prev[categoryIndex] || 0) - 1 + mainCategories[categoryIndex].images.length) % mainCategories[categoryIndex].images.length
    }));
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Slider */}
      <section className="relative h-96 overflow-hidden">
        <motion.div
          key={heroSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="h-full"
        >
          <img
            src={heroSlides[heroSlide].src}
            alt={heroSlides[heroSlide].alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
            <h1 className="text-white text-4xl md:text-6xl font-serif font-bold text-center">
              Discover Amazing Categories
            </h1>
          </div>
        </motion.div>
        <button
          onClick={prevHeroSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition"
        >
          <FaChevronLeft />
        </button>
        <button
          onClick={nextHeroSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition"
        >
          <FaChevronRight />
        </button>
      </section>

      {/* Main Categories */}
      <section className="py-16 px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12 text-dark">
          Explore Our Categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {mainCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-2xl shadow-premium bg-white"
              style={{
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)"
              }}
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  key={categorySlides[index] || 0}
                  src={category.images[categorySlides[index] || 0]}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                  <button
                    onClick={() => prevCategorySlide(index)}
                    className="bg-white bg-opacity-80 p-1 rounded-full hover:bg-opacity-100 transition"
                  >
                    <FaChevronLeft className="text-dark" />
                  </button>
                  <button
                    onClick={() => nextCategorySlide(index)}
                    className="bg-white bg-opacity-80 p-1 rounded-full hover:bg-opacity-100 transition"
                  >
                    <FaChevronRight className="text-dark" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-dark mb-4">{category.name}</h3>
                <Link
                  to={`/category/${category.slug}`}
                  className="inline-block bg-accent text-dark px-6 py-2 rounded-full font-semibold hover:bg-dark hover:text-light transition-all shadow-elegant"
                >
                  Explore
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* For Her and For Him */}
      <section className="py-16 px-6 md:px-12 bg-pastelPink">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12 text-dark">
          Gift by Gender
        </h2>
        <div className="flex flex-col md:flex-row gap-8 max-w-4xl mx-auto">
          {genderCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex-1 relative group overflow-hidden rounded-2xl shadow-premium bg-white"
              style={{
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)"
              }}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={category.images[0]}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white mb-4">{category.name}</h3>
                  <Link
                    to={`/category/${category.slug}`}
                    className="inline-block bg-light text-dark px-6 py-2 rounded-full font-semibold hover:bg-dark hover:text-light transition-all shadow-elegant"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* All Products */}
      <section className="py-16 px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12 text-dark">
          All Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl shadow-elegant overflow-hidden hover:shadow-premium transition-all group"
              style={{
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)"
              }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.isBestseller && (
                  <div className="absolute top-2 left-2 bg-accent text-dark px-2 py-1 rounded-full text-xs font-bold">
                    Bestseller
                  </div>
                )}
                <button className="absolute top-2 right-2 bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition">
                  <FaHeart className="text-red-500" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-dark mb-2 truncate">{product.name}</h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.rating})</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-dark">₹{product.price}</span>
                  <button className="bg-accent text-dark p-2 rounded-full hover:bg-dark hover:text-light transition">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


    </div>
  );
};

export default Categories;
