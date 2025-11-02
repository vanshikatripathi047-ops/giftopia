import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaStar, FaPlus, FaMinus, FaTrash, FaEdit } from "react-icons/fa";

// Import all products from Categories and additional products
const allProducts = [
  // Products from Categories.jsx
  {
    id: 1,
    name: 'Elegant Gold Earrings',
    price: 2500,
    originalPrice: 3000,
    rating: '4.5',
    reviews: 25,
    isBestseller: true,
    isOnSale: false,
    image: "images/jewellery/earnings/Earrings  (1).jpg",
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 2,
    name: 'Diamond Stud Earrings',
    price: 4500,
    originalPrice: 5000,
    rating: '4.8',
    reviews: 40,
    isBestseller: false,
    isOnSale: true,
    image:"/images/undefined (24).jpg",
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 3,
    name: 'Silver Hoop Earrings',
    price: 1500,
    originalPrice: 2000,
    rating: '4.2',
    reviews: 15,
    isBestseller: false,
    isOnSale: false,
    image: "/images/undefined (25).jpg",
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 4,
    name: 'Pearl Drop Earrings',
    price: 3000,
    originalPrice: 3500,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (26).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 5,
    name: 'pearl Chandelier Earrings',
    price: 4000,
    originalPrice: 4500,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Buds Earrings.jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 7,
    name: 'Minimalist Silver Earrings',
    price: 1200,
    originalPrice: 1500,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/✦ Note_ All images are sourced from various creators and are shared for inspiration only_✦.jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 8,
    name: 'Gold Vintage Earrings',
    price: 1800,
    originalPrice: 2200,
    rating: '4.5',
    reviews: 22,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/earnings/Earrings  (3).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 9,
    name: 'Rose Gold Hoops',
    price: 2800,
    originalPrice: 3200,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Shop ANITA KO Zoe 18-karat rose gold hoop….jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 10,
    name: 'Gold Chain Necklace',
    price: 5000,
    originalPrice: 6000,
    rating: '4.8',
    reviews: 45,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (1).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 11,
    name: 'Silver Pendant Necklace',
    price: 2500,
    originalPrice: 3000,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/neckpiece/neckpieces (2).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 12,
    name: 'Crystal Beaded Necklace',
    price: 2000,
    originalPrice: 2500,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (3).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 13,
    name: 'Layered Chain Necklace',
    price: 3500,
    originalPrice: 4000,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/neckpiece/neckpieces (4).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 14,
    name: 'Pearl Strand Necklace',
    price: 4000,
    originalPrice: 4500,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (5).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 15,
    name: 'Gold Bangle Set',
    price: 4000,
    originalPrice: 4500,
    rating: '4.6',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (1).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 16,
    name: 'Silver Cuff Bracelet',
    price: 1800,
    originalPrice: 2200,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (2).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 17,
    name: 'Diamond Engagement Ring',
    price: 15000,
    originalPrice: 18000,
    rating: '4.9',
    reviews: 50,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/ring/rings (1).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 18,
    name: 'Gold Wedding Band',
    price: 8000,
    originalPrice: 9000,
    rating: '4.7',
    reviews: 40,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/ring/rings (2).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 19,
    name: 'Elegant Home Decor',
    price: 3500,
    originalPrice: 4000,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (1).jpg',
    category: 'home-decor',
    subcategory: 'decor-items'
  },
  {
    id: 20,
    name: 'Modern Decor Piece',
    price: 2800,
    originalPrice: 3200,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (2).jpg',
    category: 'home-decor',
    subcategory: 'decor-items'
  },
  {
    id: 21,
    name: 'Classic Decor Item',
    price: 2200,
    originalPrice: 2600,
    rating: '4.2',
    reviews: 15,
    isBestseller: false,
    isOnSale: false,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (3).jpg',
    category: 'home-decor',
    subcategory: 'decor-items'
  },
  {
    id: 22,
    name: 'Contemporary Decor',
    price: 3100,
    originalPrice: 3500,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (4).jpg',
    category: 'home-decor',
    subcategory: 'decor-items'
  },
  {
    id: 23,
    name: 'Handmade Mandala Art',
    price: 1800,
    originalPrice: 2200,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (3).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 24,
    name: 'Spiritual Mandala Painting',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (5).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 25,
    name: 'Resin Mini Ganesha Decor',
    price: 1500,
    originalPrice: 1800,
    rating: '4.5',
    reviews: 25,
    isBestseller: true,
    isOnSale: false,
    image: '/images/_Resin mini Ganesha decor_ Add a splash of….jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 26,
    name: ' Krishna beautiful mandala',
    price: 1200,
    originalPrice: 1500,
    rating: '4.7',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/🌺Fusion of two art forms🌺 And those KRISHNA….jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 27,
    name: 'Jai Shri Krishna Return Gift',
    price: 1200,
    originalPrice: 1500,
    rating: '4.7',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/“A return gift wrapped in devotion – Jai Shri… (1).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 28,
    name: 'Resin Pooja Plate',
    price: 1800,
    originalPrice: 2100,
    rating: '4.8',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Resin pooja plate.jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 29,
    name: 'Krishna Ji Resin Frames',
    price: 2200,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 28,
    isBestseller: false,
    isOnSale: true,
    image: '/images/Resin Frames✨💕 Krishna ji frames💐Radhe Radhe….jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 30,
    name: 'Resin Car Dashboard Stand',
    price: 1000,
    originalPrice: 1200,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: false,
    image: '/images/resin car dashboard stand__.jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 31,
    name: 'Custom Order via WhatsApp',
    price: 0,
    originalPrice: 0,
    rating: '5.0',
    reviews: 50,
    isBestseller: false,
    isOnSale: false,
    image: '/images/To Order Dm us on WhatsApp (+91 9137138558) ~ can….jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 32,
    name: ' Resin Spiritual plate',
    price: 1300,
    originalPrice: 1600,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (12).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 33,
    name: 'Resin Spiritual gift',
    price: 1300,
    originalPrice: 1600,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (14).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 34,
    name: 'Resin Pooja Plate',
    price: 1300,
    originalPrice: 1600,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (16).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 35,
    name: 'Spiritual Decor Item 17',
    price: 1300,
    originalPrice: 1600,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (17).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 36,
    name: 'Spiritual Decor Item 18',
    price: 1300,
    originalPrice: 1600,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (18).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 37,
    name: 'Executive Leather Diary',
    price: 2500,
    originalPrice: 2800,
    rating: '4.6',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/corporate/diary and pens/diary & pens (1).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 38,
    name: 'Business Card Holder',
    price: 800,
    originalPrice: 1000,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/corporate/diary and pens/diary & pens (2).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 39,
    name: 'Luxury Pen Set',
    price: 1500,
    originalPrice: 1700,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: false,
    image: '/images/corporate/diary and pens/diary & pens (3).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 40,
    name: 'Desk Organizer',
    price: 1200,
    originalPrice: 1400,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: true,
    image: '/images/corporate/diary and pens/diary & pens (4).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 41,
    name: 'Diwali Decor Set',
    price: 3000,
    originalPrice: 3500,
    rating: '4.8',
    reviews: 40,
    isBestseller: true,
    isOnSale: false,
    image: '/images/occasions/diwali specials/hampers (1).jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  {
    id: 42,
    name: 'Festival Gift Hamper',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/occasions/diwali specials/hampers (2).jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  {
    id: 43,
    name: 'Boys Gift Set',
    price: 2000,
    originalPrice: 2300,
    rating: '4.5',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/gucci hamper.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 44,
    name: 'Kids Hamper',
    price: 1800,
    originalPrice: 2100,
    rating: '4.4',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/gifting for your loved ones/boys/Messi bouquet.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 45,
    name: 'Perfume Watch Set',
    price: 2200,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/perfume watch.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 46,
    name: 'Girls Gift mandal earrings',
    price: 2200,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Handmade Mandala earrings ✨ These are Lightweight….jpg',
    category: 'loved-ones',
    subcategory: 'for-girls'
  },
  {
    id: 47,
    name: 'Princess Gift Set',
    price: 1900,
    originalPrice: 2200,
    rating: '4.5',
    reviews: 27,
    isBestseller: false,
    isOnSale: true,
    image: '/images/A little throwback to this beauty 🤗 Still….jpg',
    category: 'loved-ones',
    subcategory: 'for-girls'
  },
  {
    id: 48,
    name: 'Aries Zodiac Gift',
    price: 1500,
    originalPrice: 1800,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/zodic gifts/zodic sign gifts (1).jpg',
    category: 'zodiac',
    subcategory: 'zodiac-signs'
  },
  {
    id: 49,
    name: 'Leo Zodiac Decor',
    price: 1800,
    originalPrice: 2100,
    rating: '4.5',
    reviews: 25,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/zodic gifts/zodic sign gifts (2).jpg',
    category: 'zodiac',
    subcategory: 'zodiac-signs'
  },
  {
    id: 50,
    name: 'Doctor Customized Gift set',
    price: 2500,
    originalPrice: 2800,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Doctor combo 🩺🥼 Includes 1 Turbo bottle 1 Doctor….jpg',
    category: 'unique',
    subcategory: 'customized-gifts'
  },
  {
    id: 51,
    name: 'Personalized Item',
    price: 2000,
    originalPrice: 2300,
    rating: '4.5',
    reviews: 28,
    isBestseller: false,
    isOnSale: true,
    image: '/images/Clique no link e personalize esse presente….jpg',
    category: 'unique',
    subcategory: 'customized-gifts'
  },
  {
    id: 52,
    name: 'Women\'s clip with name customized',
    price: 3500,
    originalPrice: 4000,
    rating: '4.6',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/_Custom Personalised Hair Claw Clips_ - A….jpg',
    category: 'loved-ones',
    subcategory: 'for-her'
  },
  {
    id: 53,
    name: 'Men\'s Sports gift',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/Messi bouquet.jpg',
    category: 'loved-ones',
    subcategory: 'for-him'
  },
  {
    id: 54,
    name: 'Wallet & Belt Set',
    price: 2200,
    originalPrice: 2500,
    rating: '4.5',
    reviews: 25,
    isBestseller: true,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/perfume watch.jpg',
    category: 'loved-ones',
    subcategory: 'for-him'
  },
  {
    id: 55,
    name: 'krishna Mandala Painting',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (4).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 56,
    name: 'Ganesha Mandala Painting',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (7).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 57,
    name: 'Om Mandala Painting',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (8).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 58,
    name: 'Spiritual Painting',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (6).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  // Additional products from CustomHamper.jsx
  {
    id: 'jewelry-earrings-1',
    name: 'Elegant Gold Earrings',
    price: 2500,
    originalPrice: 3000,
    rating: '4.5',
    reviews: 25,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/earnings/Earrings (1).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 'jewelry-earrings-2',
    name: 'Diamond Stud Earrings',
    price: 4500,
    originalPrice: 5000,
    rating: '4.8',
    reviews: 40,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/earnings/Earrings (2).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 'jewelry-earrings-3',
    name: 'Silver Hoop Earrings',
    price: 1500,
    originalPrice: 2000,
    rating: '4.2',
    reviews: 15,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/earnings/Earrings (3).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 'jewelry-earrings-4',
    name: 'Pearl Drop Earrings',
    price: 3000,
    originalPrice: 3500,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/earnings/Earrings (4).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 'jewelry-earrings-5',
    name: 'Crystal Chandelier Earrings',
    price: 4000,
    originalPrice: 4500,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/earnings/Earrings (5).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 'jewelry-earrings-6',
    name: 'Vintage Style Earrings',
    price: 3500,
    originalPrice: 4000,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/earnings/Earrings (6).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 'jewelry-earrings-7',
    name: 'Minimalist Silver Earrings',
    price: 1200,
    originalPrice: 1500,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/earnings/Earrings (7).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 'jewelry-earrings-8',
    name: 'Bohemian Beaded Earrings',
    price: 1800,
    originalPrice: 2200,
    rating: '4.5',
    reviews: 22,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/earnings/Earrings (8).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 'jewelry-earrings-9',
    name: 'Rose Gold Hoops',
    price: 2800,
    originalPrice: 3200,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/earnings/Earrings (9).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  {
    id: 'jewelry-earrings-10',
    name: 'Emerald Cut Earrings',
    price: 5000,
    originalPrice: 5500,
    rating: '4.8',
    reviews: 35,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/earnings/Earrings (10).jpg',
    category: 'jewelry',
    subcategory: 'earrings'
  },
  // Jewelry - Necklaces
  {
    id: 'jewelry-necklaces-1',
    name: 'Gold Chain Necklace',
    price: 5000,
    originalPrice: 6000,
    rating: '4.8',
    reviews: 45,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (1).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-2',
    name: 'Silver Pendant Necklace',
    price: 2500,
    originalPrice: 3000,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/neckpiece/neckpieces (2).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-3',
    name: 'Crystal Beaded Necklace',
    price: 2000,
    originalPrice: 2500,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (3).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-4',
    name: 'Layered Chain Necklace',
    price: 3500,
    originalPrice: 4000,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/neckpiece/neckpieces (4).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-5',
    name: 'Pearl Strand Necklace',
    price: 4000,
    originalPrice: 4500,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (5).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-6',
    name: 'Gemstone Necklace',
    price: 3000,
    originalPrice: 3500,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (6).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-7',
    name: 'Minimalist Bar Necklace',
    price: 1800,
    originalPrice: 2200,
    rating: '4.2',
    reviews: 15,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/neckpiece/neckpieces (7).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-8',
    name: 'Choker Style Necklace',
    price: 2200,
    originalPrice: 2600,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (8).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-9',
    name: 'Statement Collar Necklace',
    price: 4500,
    originalPrice: 5000,
    rating: '4.7',
    reviews: 32,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (9).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-10',
    name: 'Delicate Lariat Necklace',
    price: 2800,
    originalPrice: 3200,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/neckpiece/neckpieces (10).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-11',
    name: 'Bohemian Feather Necklace',
    price: 2400,
    originalPrice: 2800,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/neckpiece/neckpieces (11).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  {
    id: 'jewelry-necklaces-12',
    name: 'Classic Locket',
    price: 3200,
    originalPrice: 3600,
    rating: '4.6',
    reviews: 28,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/neckpiece/neckpieces (12).jpg',
    category: 'jewelry',
    subcategory: 'necklaces'
  },
  // Jewelry - Bracelets
  {
    id: 'jewelry-bracelets-1',
    name: 'Gold Bangle Set',
    price: 4000,
    originalPrice: 4500,
    rating: '4.6',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (1).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 'jewelry-bracelets-2',
    name: 'Silver Cuff Bracelet',
    price: 1800,
    originalPrice: 2200,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (2).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 'jewelry-bracelets-3',
    name: 'Leather Wrap Bracelet',
    price: 1200,
    originalPrice: 1500,
    rating: '4.1',
    reviews: 12,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (3).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 'jewelry-bracelets-4',
    name: 'Charm Bracelet',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (4).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 'jewelry-bracelets-5',
    name: 'Tennis Bracelet',
    price: 6000,
    originalPrice: 6500,
    rating: '4.8',
    reviews: 40,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (5).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 'jewelry-bracelets-6',
    name: 'Beaded Bracelet',
    price: 800,
    originalPrice: 1000,
    rating: '4.0',
    reviews: 10,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (6).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 'jewelry-bracelets-7',
    name: 'Link Bracelet',
    price: 3000,
    originalPrice: 3400,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (7).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 'jewelry-bracelets-8',
    name: 'Bar Bracelet',
    price: 2200,
    originalPrice: 2500,
    rating: '4.2',
    reviews: 15,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (8).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  {
    id: 'jewelry-bracelets-9',
    name: 'Stackable Rings Bracelet',
    price: 1500,
    originalPrice: 1800,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/cuff bracelets/cuff bracelet (9).jpg',
    category: 'jewelry',
    subcategory: 'bracelets'
  },
  // Jewelry - Rings
  {
    id: 'jewelry-rings-1',
    name: 'Diamond Engagement Ring',
    price: 15000,
    originalPrice: 18000,
    rating: '4.9',
    reviews: 50,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/ring/rings (1).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-2',
    name: 'Gold Wedding Band',
    price: 8000,
    originalPrice: 9000,
    rating: '4.7',
    reviews: 40,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/ring/rings (2).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-3',
    name: 'Silver Promise Ring',
    price: 3000,
    originalPrice: 3500,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/ring/rings (3).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-4',
    name: 'Gemstone Cocktail Ring',
    price: 4500,
    originalPrice: 5000,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/ring/rings (4).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-5',
    name: 'Stackable Rings Set',
    price: 2500,
    originalPrice: 2800,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/ring/rings (5).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-6',
    name: 'Vintage Style Ring',
    price: 3500,
    originalPrice: 4000,
    rating: '4.5',
    reviews: 25,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/ring/rings (6).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-7',
    name: 'Minimalist Band',
    price: 2000,
    originalPrice: 2300,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/ring/rings (7).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-8',
    name: 'Statement Signet Ring',
    price: 4000,
    originalPrice: 4500,
    rating: '4.6',
    reviews: 28,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/ring/rings (8).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-9',
    name: 'Birthstone Ring',
    price: 2800,
    originalPrice: 3200,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/ring/rings (9).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-10',
    name: 'Crystal Accent Ring',
    price: 1800,
    originalPrice: 2100,
    rating: '4.2',
    reviews: 15,
    isBestseller: false,
    isOnSale: false,
    image: '/images/jewellery/ring/rings (10).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-11',
    name: 'Titanium Band',
    price: 3200,
    originalPrice: 3600,
    rating: '4.5',
    reviews: 24,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/ring/rings (11).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  {
    id: 'jewelry-rings-12',
    name: 'Rose Gold Eternity Ring',
    price: 5500,
    originalPrice: 6000,
    rating: '4.7',
    reviews: 32,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/ring/rings (12).jpg',
    category: 'jewelry',
    subcategory: 'rings'
  },
  // Home Decor - Decor Items
  {
    id: 'home-decor-decor-items-1',
    name: 'Elegant Home Decor',
    price: 3500,
    originalPrice: 4000,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (1).jpg',
    category: 'home-decor',
    subcategory: 'decor-items'
  },
  {
    id: 'home-decor-decor-items-2',
    name: 'Modern Decor Piece',
    price: 2800,
    originalPrice: 3200,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (2).jpg',
    category: 'home-decor',
    subcategory: 'decor-items'
  },
  {
    id: 'home-decor-decor-items-3',
    name: 'Classic Decor Item',
    price: 2200,
    originalPrice: 2600,
    rating: '4.2',
    reviews: 15,
    isBestseller: false,
    isOnSale: false,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (3).jpg',
    category: 'home-decor',
    subcategory: 'decor-items'
  },
  {
    id: 'home-decor-decor-items-4',
    name: 'Contemporary Decor',
    price: 3100,
    originalPrice: 3500,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/home and decore gifts/home decore (4).jpg',
    category: 'home-decor',
    subcategory: 'decor-items'
  },
  // Corporate - Diary & Pens
  {
    id: 'corporate-diary-pens-1',
    name: 'Executive Leather Diary',
    price: 2500,
    originalPrice: 2800,
    rating: '4.6',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/corporate/diary and pens/diary & pens (1).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-2',
    name: 'Business Card Holder',
    price: 800,
    originalPrice: 1000,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/corporate/diary and pens/diary & pens (2).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-3',
    name: 'Luxury Pen Set',
    price: 1500,
    originalPrice: 1700,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: false,
    image: '/images/corporate/diary and pens/diary & pens (3).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-4',
    name: 'Desk Organizer',
    price: 1200,
    originalPrice: 1400,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: true,
    image: '/images/corporate/diary and pens/diary & pens (4).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-5',
    name: 'Branded Notebook',
    price: 600,
    originalPrice: 800,
    rating: '4.2',
    reviews: 15,
    isBestseller: false,
    isOnSale: false,
    image: '/images/corporate/diary and pens/diary & pens (5).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-6',
    name: 'Leather Portfolio',
    price: 2000,
    originalPrice: 2300,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/corporate/diary and pens/diary & pens (6).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-7',
    name: 'Executive Gift Set',
    price: 3500,
    originalPrice: 4000,
    rating: '4.7',
    reviews: 35,
    isBestseller: false,
    isOnSale: true,
    image: '/images/corporate/diary and pens/diary & pens (7).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-8',
    name: 'Corporate Writing Set',
    price: 1800,
    originalPrice: 2100,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: false,
    image: '/images/corporate/diary and pens/diary & pens (8).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-9',
    name: 'Premium Journal',
    price: 1200,
    originalPrice: 1400,
    rating: '4.3',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/corporate/diary and pens/diary & pens (9).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-10',
    name: 'Desk Pen Holder',
    price: 500,
    originalPrice: 700,
    rating: '4.1',
    reviews: 12,
    isBestseller: false,
    isOnSale: false,
    image: '/images/corporate/diary and pens/diary & pens (10).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-11',
    name: 'Business Card Case',
    price: 900,
    originalPrice: 1100,
    rating: '4.2',
    reviews: 16,
    isBestseller: false,
    isOnSale: true,
    image: '/images/corporate/diary and pens/diary &pens (1).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-12',
    name: 'Leather Bound Notebook',
    price: 1600,
    originalPrice: 1900,
    rating: '4.5',
    reviews: 24,
    isBestseller: true,
    isOnSale: false,
    image: '/images/corporate/diary and pens/diary &pens (2).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-13',
    name: 'Executive Planner',
    price: 2200,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/corporate/diary and pens/diary &pens (3).jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-15',
    name: 'Corporate gift for new year',
    price: 2300,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/Corporate Gifts For new year.jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-16',
    name: 'Corporate gift set ',
    price: 2300,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/dd.jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  {
    id: 'corporate-diary-pens-16',
    name: 'Corporate gift set ',
    price: 2300,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/cc.jpg',
    category: 'corporate',
    subcategory: 'diary-pens'
  },
  // Spiritual - Mandala Arts
  {
    id: 'spiritual-mandala-arts-1',
    name: 'Handmade Mandala Art',
    price: 1800,
    originalPrice: 2200,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/mandala (1).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-2',
    name: 'Spiritual Mandala Painting',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/mandala (2).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-3',
    name: 'Meditation Mandala',
    price: 1500,
    originalPrice: 1800,
    rating: '4.3',
    reviews: 20,
    isBestseller: false,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/mandala (3).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  // Spiritual - Spiritual Decor
  {
    id: 'spiritual-spiritual-decor-1',
    name: 'Spiritual Decor Item',
    price: 1200,
    originalPrice: 1500,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/spiritual decor (1).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-2',
    name: 'Divine Decor Piece',
    price: 2000,
    originalPrice: 2300,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/spiritual decor (2).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  // Occasions - Diwali Specials
  {
    id: 'occasions-diwali-specials-1',
    name: 'Diwali Decor Set',
    price: 3000,
    originalPrice: 3500,
    rating: '4.8',
    reviews: 40,
    isBestseller: true,
    isOnSale: false,
    image: '/images/occasions/diwali specials/diwali (1).jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  {
    id: 'occasions-diwali-specials-2',
    name: 'Festival Gift Hamper',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/occasions/diwali specials/diwali (2).jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  // Occasions - Relatives Gifts
  {
    id: 'occasions-relatives-gifts-1',
    name: 'Family Gift Set',
    price: 1800,
    originalPrice: 2100,
    rating: '4.4',
    reviews: 25,
    isBestseller: false,
    isOnSale: false,
    image: '/images/occasions/gifts for your reletives and near ones/relatives (1).jpg',
    category: 'occasions',
    subcategory: 'relatives-gifts'
  },
  {
    id: 'occasions-relatives-gifts-2',
    name: 'Loved Ones Gift',
    price: 2200,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 32,
    isBestseller: true,
    isOnSale: true,
    image: '/images/occasions/gifts for your reletives and near ones/relatives (2).jpg',
    category: 'occasions',
    subcategory: 'relatives-gifts'
  },
  // Occasions - Idols
  {
    id: 'occasions-idols-1',
    name: 'Small Ganesha Idol',
    price: 1500,
    originalPrice: 1800,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/occasions/idols small murtis/idol (1).jpg',
    category: 'occasions',
    subcategory: 'occasions-idols'
  },
  {
    id: 'occasions-idols-2',
    name: 'Decorative Idol',
    price: 1200,
    originalPrice: 1400,
    rating: '4.3',
    reviews: 20,
    isBestseller: false,
    isOnSale: true,
    image: '/images/occasions/idols small murtis/idol (2).jpg',
    category: 'occasions',
    subcategory: 'occasions-idols'
  },
  // Loved Ones - For Boys
  {
    id: 'loved-ones-for-boys-1',
    name: 'Boys Gift Set',
    price: 2000,
    originalPrice: 2300,
    rating: '4.5',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/boys gift (1).jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-2',
    name: 'Kids Hamper',
    price: 1800,
    originalPrice: 2100,
    rating: '4.4',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/gifting for your loved ones/boys/boys gift (2).jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  // Loved Ones - For Girls
  {
    id: 'loved-ones-for-girls-1',
    name: 'Girls Gift Collection',
    price: 2200,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/gifting for your loved ones/girls/girls gift (1).jpg',
    category: 'loved-ones',
    subcategory: 'for-girls'
  },
  {
    id: 'loved-ones-for-girls-2',
    name: 'Princess Gift Set',
    price: 1900,
    originalPrice: 2200,
    rating: '4.5',
    reviews: 27,
    isBestseller: false,
    isOnSale: true,
    image: '/images/gifting for your loved ones/girls/girls gift (2).jpg',
    category: 'loved-ones',
    subcategory: 'for-girls'
  },
  // Zodiac - Zodiac Signs
  {
    id: 'zodiac-zodiac-signs-1',
    name: 'Aries Zodiac Gift',
    price: 1500,
    originalPrice: 1800,
    rating: '4.4',
    reviews: 20,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/zodic gifts/zodic sign gifts (1).jpg',
    category: 'zodiac',
    subcategory: 'zodiac-signs'
  },
  {
    id: 'zodiac-zodiac-signs-2',
    name: 'Leo Zodiac Decor',
    price: 1800,
    originalPrice: 2100,
    rating: '4.5',
    reviews: 25,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/zodic gifts/zodic sign gifts (2).jpg',
    category: 'zodiac',
    subcategory: 'zodiac-signs'
  },
  // Unique - Customized Gifts
  {
    id: 'unique-customized-gifts-1',
    name: 'Surprise your love ones',
    price: 2500,
    originalPrice: 2800,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Surprise your love ones, make every moment special….jpg',
    category: 'unique',
    subcategory: 'customized-gifts'
  },
  {
    id: 'unique-customized-gifts-2',
    name: 'Resin Frames',
    price: 2200,
    originalPrice: 2500,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/Resin Frames✨💕 Krishna ji frames💐Radhe Radhe….jpg',
    category: 'unique',
    subcategory: 'customized-gifts'
  },
  {
    id: 'unique-customized-gifts-3',
    name: 'Perfect for Car Dashboard',
    price: 1000,
    originalPrice: 1200,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: false,
    image: '/images/Perfect for Car Dashboard, Kids\' Room, Home Decor….jpg',
    category: 'unique',
    subcategory: 'customized-gifts'
  },
  {
    id: 'unique-customized-gifts-4',
    name: 'Freshwater pearl Stud Earrings',
    price: 1800,
    originalPrice: 2100,
    rating: '4.5',
    reviews: 28,
    isBestseller: true,
    isOnSale: true,
    image: '/images/Freshwater pearl Stud Earrings with Hand Wired….jpg',
    category: 'unique',
    subcategory: 'customized-gifts'
  }
];

const CustomHamper = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'jewelry', label: 'Jewelry' },
    { value: 'home-decor', label: 'Home Decor' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'spiritual', label: 'Spiritual' },
    { value: 'occasions', label: 'Occasions' },
    { value: 'loved-ones', label: 'Loved Ones' },
    { value: 'zodiac', label: 'Zodiac' },
    { value: 'unique', label: 'Unique' }
  ];

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToHamper = (product) => {
    if (!selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts([...selectedProducts, { ...product, quantity: 1, personalization: '' }]);
    }
  };

  const removeFromHamper = (productId) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setSelectedProducts(selectedProducts.map(p =>
      p.id === productId ? { ...p, quantity: Math.max(1, quantity) } : p
    ));
  };

  const updatePersonalization = (productId, personalization) => {
    setSelectedProducts(selectedProducts.map(p =>
      p.id === productId ? { ...p, personalization } : p
    ));
  };

  const totalPrice = selectedProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);

  const handleCheckout = () => {
    // Handle checkout logic here
    alert(`Total: ₹${totalPrice}\nProducts: ${selectedProducts.length}\nPersonalization: ${selectedProducts.some(p => p.personalization)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Create Your Custom Hamper</h1>
          <p className="text-lg text-gray-600">Select products from all categories and personalize them for the perfect gift</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Selection */}
          <div className="lg:col-span-2">
            {/* Filters */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>{category.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.isBestseller && (
                      <div className="absolute top-2 left-2 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs font-bold">
                        Bestseller
                      </div>
                    )}
                    {product.isOnSale && (
                      <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        Sale
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400 mr-2">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className={i < Math.floor(parseFloat(product.rating)) ? 'text-yellow-400' : 'text-gray-300'} />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">({product.rating})</span>
                    </div>
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                        {product.isOnSale && (
                          <span className="text-sm text-gray-500 line-through ml-2">₹{product.originalPrice}</span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => addToHamper(product)}
                      disabled={selectedProducts.some(p => p.id === product.id)}
                      className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
                        selectedProducts.some(p => p.id === product.id)
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {selectedProducts.some(p => p.id === product.id) ? 'Added to Hamper' : 'Add to Hamper'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hamper Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Custom Hamper</h2>

              {selectedProducts.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No products selected yet</p>
              ) : (
                <>
                  <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                    {selectedProducts.map((product) => (
                      <div key={product.id} className="border border-gray-200 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-gray-900 text-sm">{product.name}</h4>
                          <button
                            onClick={() => removeFromHamper(product.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <FaTrash size={14} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center">
                            <button
                              onClick={() => updateQuantity(product.id, product.quantity - 1)}
                              className="text-gray-500 hover:text-gray-700"
                            >
                              <FaMinus size={12} />
                            </button>
                            <span className="mx-2 text-sm">{product.quantity}</span>
                            <button
                              onClick={() => updateQuantity(product.id, product.quantity + 1)}
                              className="text-gray-500 hover:text-gray-700"
                            >
                              <FaPlus size={12} />
                            </button>
                          </div>
                          <span className="font-semibold text-gray-900">₹{product.price * product.quantity}</span>
                        </div>
                        <div className="flex items-center">
                          <FaEdit size={12} className="text-gray-400 mr-2" />
                          <input
                            type="text"
                            placeholder="Personalize (optional)"
                            value={product.personalization}
                            onChange={(e) => updatePersonalization(product.id, e.target.value)}
                            className="flex-1 text-xs px-2 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-bold text-gray-900">Total:</span>
                      <span className="text-lg font-bold text-gray-900">₹{totalPrice}</span>
                    </div>
                    <button
                      onClick={handleCheckout}
                      className="w-full bg-green-600 text-white py-3 px-4 rounded-md font-medium hover:bg-green-700 transition-colors"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomHamper;
