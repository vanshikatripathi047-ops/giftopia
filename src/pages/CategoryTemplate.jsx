import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaStar, FaHeart, FaShoppingCart, FaFilter, FaTimes, FaArrowLeft } from "react-icons/fa";

// Subcategories data for each main category (used for sidebar filtering)
const subcategoriesData = {
  'jewelry': [
    { name: 'Earrings', slug: 'earrings' },
    { name: 'Necklaces', slug: 'necklaces' },
    { name: 'Bracelets', slug: 'bracelets' },
    { name: 'Rings', slug: 'rings' }
  ],
  'home-decor': [
    { name: 'Decor Items', slug: 'decor-items' }
  ],
  'spiritual': [
    { name: 'Mandala Arts', slug: 'mandala-arts' },
    { name: 'Spiritual Decor', slug: 'spiritual-decor' }
  ],
  'corporate': [
    { name: 'Diary & Pens', slug: 'diary-pens' }
  ],
  'occasions': [
    { name: 'Diwali Specials', slug: 'diwali-specials' },
    { name: 'Relatives Gifts', slug: 'relatives-gifts' },
    { name: 'Idols', slug: 'occasions-idols' }
  ],
  'loved-ones': [
    { name: 'For Boys', slug: 'for-boys' },
    { name: 'For Girls', slug: 'for-girls' }
  ],
  
  'unique': [
    { name: 'Customized', slug: 'customized' }
  ],
  'for-her': [
    { name: 'Jewelry', slug: 'her-jewelry' },
    { name: 'Beauty', slug: 'her-beauty' }
  ],
  'for-him': [
    { name: 'Grooming', slug: 'him-grooming' },
    { name: 'Accessories', slug: 'him-accessories' }
  ]
};

// Products data - ADD YOUR PRODUCTS HERE MANUALLY
// Each product should have: id, name, price, originalPrice, rating, reviews, isBestseller, isOnSale, image, category, subcategory
const productsData = [
  // Jewelry - Earrings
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
    id: 'corporate-diary-pens-17',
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
  
  
  // Occasions - Diwali Specials
  // Occasions - Diwali Specials (Additional Hampers)
  {
    id: 'occasions-diwali-specials-3',
    name: 'Diwali Hamper Set 3',
    price: 2800,
    originalPrice: 3200,
    rating: '4.6',
    reviews: 28,
    isBestseller: false,
    isOnSale: true,
    image: '/images/occasions/diwali specials/hampers (6).jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  {
    id: 'occasions-diwali-specials-4',
    name: 'Diwali Hamper Set 4',
    price: 3200,
    originalPrice: 3600,
    rating: '4.7',
    reviews: 32,
    isBestseller: true,
    isOnSale: false,
    image: '/images/occasions/diwali specials/hampers (7).jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  {
    id: 'occasions-diwali-specials-5',
    name: 'Brighten Your Home Diwali Decor',
    price: 2400,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 26,
    isBestseller: false,
    isOnSale: true,
    image: '/images/Brighten up your home this Diwali with our….jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  // Additional Diwali Hampers to reach 8 total
  {
    id: 'occasions-diwali-specials-6',
    name: 'Festival Celebration Hamper',
    price: 3500,
    originalPrice: 4000,
    rating: '4.8',
    reviews: 38,
    isBestseller: true,
    isOnSale: false,
    image: '/images/occasions/diwali specials/hampers (1).jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  {
    id: 'occasions-diwali-specials-7',
    name: 'Traditional Diwali Gift Set',
    price: 2600,
    originalPrice: 3000,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/occasions/diwali specials/hampers (2).jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  {
    id: 'occasions-diwali-specials-8',
    name: 'Diwali Decor Bundle',
    price: 2900,
    originalPrice: 3300,
    rating: '4.7',
    reviews: 34,
    isBestseller: true,
    isOnSale: false,
    image: '/images/occasions/diwali specials/hampers (3).jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
  },
  {
    id: 'occasions-diwali-specials-9',
    name: 'Candles occasion',
    price: 1500,
    originalPrice: 1800,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Celebrate the festival of lights with our premium….jpg',
    category: 'occasions',
    subcategory: 'diwali-specials'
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
  {
    id: 'loved-ones-for-boys-3',
    name: 'All Categories Gift Set',
    price: 2500,
    originalPrice: 2800,
    rating: '4.6',
    reviews: 32,
    isBestseller: false,
    isOnSale: true,
    image: '/images/gifting for your loved ones/boys/all categories.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-4',
    name: 'Hot Wheels Car Bouquet',
    price: 2200,
    originalPrice: 2500,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/Bouquet de carros hot wheels.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-5',
    name: 'Hot Wheels Dulcero Box',
    price: 1900,
    originalPrice: 2200,
    rating: '4.4',
    reviews: 28,
    isBestseller: false,
    isOnSale: true,
    image: '/images/gifting for your loved ones/boys/Box Hotwheels dulcero.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-6',
    name: 'Gift Hamper with Purse',
    price: 2400,
    originalPrice: 2700,
    rating: '4.5',
    reviews: 30,
    isBestseller: false,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/gift happer _purse etc.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-7',
    name: 'Messi Bouquet',
    price: 2600,
    originalPrice: 2900,
    rating: '4.8',
    reviews: 40,
    isBestseller: true,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/Messi bouquet.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-8',
    name: 'Nivea Hamper',
    price: 2100,
    originalPrice: 2400,
    rating: '4.6',
    reviews: 33,
    isBestseller: false,
    isOnSale: true,
    image: '/images/gifting for your loved ones/boys/nivea hamper.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-9',
    name: 'Perfume Shaving Kit',
    price: 2300,
    originalPrice: 2600,
    rating: '4.5',
    reviews: 29,
    isBestseller: false,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/perfume shaving kit.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-10',
    name: 'Perfume Watch Set',
    price: 2800,
    originalPrice: 3200,
    rating: '4.7',
    reviews: 38,
    isBestseller: true,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/perfume watch.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-11',
    name: 'Perfume Gift',
    price: 1800,
    originalPrice: 2100,
    rating: '4.3',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/gifting for your loved ones/boys/perfume.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-12',
    name: 'Shirts Hamper',
    price: 2200,
    originalPrice: 2500,
    rating: '4.4',
    reviews: 27,
    isBestseller: false,
    isOnSale: false,
    image: '/images/gifting for your loved ones/boys/shirts happer.jpg',
    category: 'loved-ones',
    subcategory: 'for-boys'
  },
  {
    id: 'loved-ones-for-boys-13',
    name: 'T-Shirt and Bottle Set',
    price: 2000,
    originalPrice: 2300,
    rating: '4.5',
    reviews: 31,
    isBestseller: false,
    isOnSale: true,
    image: '/images/gifting for your loved ones/boys/tshirt bottle.jpg',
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
    reviews: 22,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/zodic gifts/zodiac (1).jpg',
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
    image: '/images/lifestyle gifting/zodic gifts/zodiac (2).jpg',
    category: 'zodiac',
    subcategory: 'zodiac-signs'
  },
  // Unique - Customized
  {
    id: 'unique-customized-1',
    name: 'Customized Gift',
    price: 2500,
    originalPrice: 2800,
    rating: '4.7',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/custmoized/all images that can we custmoized/custom (1).jpg',
    category: 'unique',
    subcategory: 'customized'
  },
  {
    id: 'unique-customized-2',
    name: 'Personalized Item',
    price: 2000,
    originalPrice: 2300,
    rating: '4.5',
    reviews: 28,
    isBestseller: false,
    isOnSale: true,
    image: '/images/custmoized/all images that can we custmoized/custom (2).jpg',
    category: 'unique',
    subcategory: 'customized'
  },
  // For Her - Jewelry
  {
    id: 'for-her-her-jewelry-1',
    name: 'Women\'s Jewelry Set',
    price: 3500,
    originalPrice: 4000,
    rating: '4.6',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/jewellery/earnings/Earrings (1).jpg',
    category: 'for-her',
    subcategory: 'her-jewelry'
  },
  {
    id: 'for-her-her-jewelry-2',
    name: 'Elegant Necklace',
    price: 2800,
    originalPrice: 3200,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: true,
    image: '/images/jewellery/neckpiece/neckpieces (1).jpg',
    category: 'for-her',
    subcategory: 'her-jewelry'
  },
  // For Her - Beauty
  {
    id: 'for-her-her-beauty-1',
    name: 'Beauty Gift Set',
    price: 2200,
    originalPrice: 2500,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: false,
    image: '/images/lifestyle gifting/unique gifts/beauty (1).jpg',
    category: 'for-her',
    subcategory: 'her-beauty'
  },
  {
    id: 'for-her-her-beauty-2',
    name: 'Skincare Hamper',
    price: 1800,
    originalPrice: 2100,
    rating: '4.3',
    reviews: 20,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/unique gifts/beauty (2).jpg',
    category: 'for-her',
    subcategory: 'her-beauty'
  },
  // For Him - Grooming
  {
    id: 'for-him-him-grooming-1',
    name: 'Men\'s Grooming Kit',
    price: 2500,
    originalPrice: 2800,
    rating: '4.5',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/unique gifts/grooming (1).jpg',
    category: 'for-him',
    subcategory: 'him-grooming'
  },
  {
    id: 'for-him-him-grooming-2',
    name: 'Shaving Set',
    price: 1800,
    originalPrice: 2100,
    rating: '4.4',
    reviews: 24,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/unique gifts/grooming (2).jpg',
    category: 'for-him',
    subcategory: 'him-grooming'
  },
  // For Him - Accessories
  {
    id: 'for-him-him-accessories-1',
    name: 'Men\'s Accessories',
    price: 2000,
    originalPrice: 2300,
    rating: '4.3',
    reviews: 20,
    isBestseller: false,
    isOnSale: false,
    image: '/images/lifestyle gifting/unique gifts/accessories (1).jpg',
    category: 'for-him',
    subcategory: 'him-accessories'
  },
  {
    id: 'for-him-him-accessories-2',
    name: 'Wallet & Belt Set',
    price: 2200,
    originalPrice: 2500,
    rating: '4.5',
    reviews: 26,
    isBestseller: true,
    isOnSale: true,
    image: '/images/lifestyle gifting/unique gifts/accessories (2).jpg',
    category: 'for-him',
    subcategory: 'him-accessories'
  },
  // Additional Spiritual - Mandala Arts
  {
    id: 'spiritual-mandala-arts-4',
    name: 'Handmade Mandala Art Piece',
    price: 2200,
    originalPrice: 2600,
    rating: '4.6',
    reviews: 28,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (15).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-5',
    name: 'Spiritual Mandala Design',
    price: 1900,
    originalPrice: 2200,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: false,
    image: '/images/undefined (16).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-6',
    name: 'Meditation Mandala Art',
    price: 2400,
    originalPrice: 2800,
    rating: '4.7',
    reviews: 32,
    isBestseller: true,
    isOnSale: false,
    image: '/images/undefined (13).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-7',
    name: 'Sacred Mandala Painting',
    price: 2100,
    originalPrice: 2500,
    rating: '4.5',
    reviews: 26,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (12).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-8',
    name: 'Divine Mandala Art',
    price: 2300,
    originalPrice: 2700,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: false,
    image: '/images/undefined (9).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-9',
    name: 'Custom Mandala Creation',
    price: 2500,
    originalPrice: 2900,
    rating: '4.8',
    reviews: 35,
    isBestseller: true,
    isOnSale: false,
    image: '/images/To Order Dm us on WhatsApp (+91 9137138558) ~ can….jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-10',
    name: 'Silver Feather Mandala',
    price: 1800,
    originalPrice: 2100,
    rating: '4.3',
    reviews: 20,
    isBestseller: false,
    isOnSale: true,
    image: '/images/Silver Feather Bracelet.jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-11',
    name: 'Resin Car Dashboard Mandala',
    price: 2000,
    originalPrice: 2300,
    rating: '4.4',
    reviews: 24,
    isBestseller: false,
    isOnSale: false,
    image: '/images/resin car dashboard stand__.jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-12',
    name: 'Religious Occasion Mandala',
    price: 2200,
    originalPrice: 2600,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Makes a meaningful gift for religious occasions….jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-13',
    name: 'Ganesh Lippan Art Mandala',
    price: 2400,
    originalPrice: 2800,
    rating: '4.7',
    reviews: 32,
    isBestseller: false,
    isOnSale: true,
    image: '/images/Ganesh lippan art.jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-14',
    name: 'Seven Chakra Mandala',
    price: 2600,
    originalPrice: 3000,
    rating: '4.8',
    reviews: 36,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Elevate your spiritual practices with this Seven….jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-15',
    name: 'Functional Beauty Mandala',
    price: 1900,
    originalPrice: 2200,
    rating: '4.4',
    reviews: 22,
    isBestseller: false,
    isOnSale: false,
    image: '/images/Dive into the beauty of functionality with our….jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-16',
    name: 'Original Handmade Mandala',
    price: 2300,
    originalPrice: 2700,
    rating: '4.6',
    reviews: 30,
    isBestseller: false,
    isOnSale: true,
    image: '/images/A beautiful original hand made and painted mandala….jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-17',
    name: 'Resin Mini Ganesha Mandala',
    price: 2100,
    originalPrice: 2500,
    rating: '4.5',
    reviews: 26,
    isBestseller: true,
    isOnSale: false,
    image: '/images/_Resin mini Ganesha decor_ Add a splash of….jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-18',
    name: 'Handmade Mandala Arts 1',
    price: 2000,
    originalPrice: 2300,
    rating: '4.4',
    reviews: 24,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (1).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-19',
    name: 'Handmade Mandala Arts 2',
    price: 2050,
    originalPrice: 2350,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (2).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-20',
    name: 'Handmade Mandala Arts 3',
    price: 2100,
    originalPrice: 2400,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (3).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-21',
    name: 'Handmade Mandala Arts 7',
    price: 2150,
    originalPrice: 2450,
    rating: '4.5',
    reviews: 27,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (7).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  {
    id: 'spiritual-mandala-arts-22',
    name: 'Handmade Mandala Arts 9',
    price: 2200,
    originalPrice: 2500,
    rating: '4.7',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (9).jpg',
    category: 'spiritual',
    subcategory: 'mandala-arts'
  },
  // Additional Spiritual - Spiritual Decor
  {
    id: 'spiritual-spiritual-decor-3',
    name: 'Spiritual Decor Piece 3',
    price: 1700,
    originalPrice: 2000,
    rating: '4.4',
    reviews: 24,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (15).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-4',
    name: 'Divine Spiritual Item',
    price: 1900,
    originalPrice: 2200,
    rating: '4.5',
    reviews: 26,
    isBestseller: false,
    isOnSale: false,
    image: '/images/undefined (16).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-5',
    name: 'Sacred Decor Art',
    price: 2100,
    originalPrice: 2400,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/undefined (13).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-6',
    name: 'Spiritual Home Decor',
    price: 1800,
    originalPrice: 2100,
    rating: '4.3',
    reviews: 22,
    isBestseller: false,
    isOnSale: true,
    image: '/images/undefined (12).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-7',
    name: 'Religious Decor Gift',
    price: 2000,
    originalPrice: 2300,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: false,
    image: '/images/undefined (9).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-8',
    name: 'Custom Spiritual Decor',
    price: 2200,
    originalPrice: 2500,
    rating: '4.7',
    reviews: 32,
    isBestseller: true,
    isOnSale: false,
    image: '/images/To Order Dm us on WhatsApp (+91 9137138558) ~ can….jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-9',
    name: 'Silver Feather Spiritual Item',
    price: 1600,
    originalPrice: 1900,
    rating: '4.2',
    reviews: 18,
    isBestseller: false,
    isOnSale: true,
    image: '/images/Silver Feather Bracelet.jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-10',
    name: 'Resin Dashboard Spiritual Decor',
    price: 1850,
    originalPrice: 2150,
    rating: '4.4',
    reviews: 23,
    isBestseller: false,
    isOnSale: false,
    image: '/images/resin car dashboard stand__.jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-11',
    name: 'Meaningful Religious Gift',
    price: 1950,
    originalPrice: 2250,
    rating: '4.5',
    reviews: 27,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Makes a meaningful gift for religious occasions….jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-12',
    name: 'Ganesh Lippan Spiritual Decor',
    price: 2050,
    originalPrice: 2350,
    rating: '4.6',
    reviews: 29,
    isBestseller: false,
    isOnSale: true,
    image: '/images/Ganesh lippan art.jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-13',
    name: 'Seven Chakra Spiritual Decor',
    price: 2250,
    originalPrice: 2550,
    rating: '4.7',
    reviews: 33,
    isBestseller: true,
    isOnSale: false,
    image: '/images/Elevate your spiritual practices with this Seven….jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-14',
    name: 'Functional Spiritual Beauty',
    price: 1750,
    originalPrice: 2050,
    rating: '4.3',
    reviews: 21,
    isBestseller: false,
    isOnSale: false,
    image: '/images/Dive into the beauty of functionality with our….jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-15',
    name: 'Original Painted Spiritual Decor',
    price: 2150,
    originalPrice: 2450,
    rating: '4.6',
    reviews: 31,
    isBestseller: false,
    isOnSale: true,
    image: '/images/A beautiful original hand made and painted mandala….jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-16',
    name: 'Resin Ganesha Spiritual Decor',
    price: 2000,
    originalPrice: 2300,
    rating: '4.5',
    reviews: 26,
    isBestseller: true,
    isOnSale: false,
    image: '/images/_Resin mini Ganesha decor_ Add a splash of….jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-17',
    name: 'Handmade Spiritual Arts 1',
    price: 1900,
    originalPrice: 2200,
    rating: '4.4',
    reviews: 24,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (1).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-18',
    name: 'Handmade Spiritual Arts 2',
    price: 1950,
    originalPrice: 2250,
    rating: '4.5',
    reviews: 25,
    isBestseller: false,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (2).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-19',
    name: 'Handmade Spiritual Arts 3',
    price: 2000,
    originalPrice: 2300,
    rating: '4.6',
    reviews: 28,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (3).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-20',
    name: 'Handmade Spiritual Arts 7',
    price: 2050,
    originalPrice: 2350,
    rating: '4.5',
    reviews: 27,
    isBestseller: false,
    isOnSale: true,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (7).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  },
  {
    id: 'spiritual-spiritual-decor-21',
    name: 'Handmade Spiritual Arts 9',
    price: 2100,
    originalPrice: 2400,
    rating: '4.7',
    reviews: 30,
    isBestseller: true,
    isOnSale: false,
    image: '/images/lifestyle gifting/spirtual gifts/handmade mandala arts  (9).jpg',
    category: 'spiritual',
    subcategory: 'spiritual-decor'
  }
];

const CategoryTemplate = () => {
  const { categorySlug } = useParams();
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true); // Changed to true by default
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    minRating: 0,
    sortBy: 'featured',
    showOnSale: false,
    showBestseller: false
  });

  const subcategories = subcategoriesData[categorySlug] || [];
  const allProducts = productsData.filter(product =>
    product.category === categorySlug &&
    (!selectedSubcategory || product.subcategory === selectedSubcategory)
  );

  // Apply filters
  const filteredProducts = allProducts.filter(product => {
    const inPriceRange = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
    const meetsRating = parseFloat(product.rating) >= filters.minRating;
    const matchesSale = !filters.showOnSale || product.isOnSale;
    const matchesBestseller = !filters.showBestseller || product.isBestseller;

    return inPriceRange && meetsRating && matchesSale && matchesBestseller;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return parseFloat(b.rating) - parseFloat(a.rating);
      case 'newest':
        return b.id.localeCompare(a.id);
      default:
        return 0;
    }
  });

  const categoryName = categorySlug.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastelPink via-white to-pastelBlue">
      {/* Header */}
      <div className="bg-white shadow-elegant py-6 px-6 md:px-12">
        <div className="flex items-center justify-between">
          <div>
            <Link to="/categories" className="text-accent hover:text-dark transition">← Back to Categories</Link>
            {selectedSubcategory && (
              <button
                onClick={() => setSelectedSubcategory(null)}
                className="flex items-center gap-2 text-accent hover:text-dark transition mt-2"
              >
                <FaArrowLeft /> Back to {categoryName}
              </button>
            )}
            <h1 className="text-3xl font-serif font-bold text-dark mt-2">{categoryName}</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden bg-accent text-dark px-4 py-2 rounded-full font-semibold flex items-center gap-2"
          >
            <FaFilter /> Filters
          </button>
        </div>
      </div>



      <div className="flex">
        {/* Sidebar */}
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: sidebarOpen ? 0 : -300 }}
          transition={{ duration: 0.3 }}
          className={`fixed md:relative top-0 left-0 h-full w-80 bg-white shadow-premium z-40 overflow-y-auto`}
          style={{
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(15px)",
            borderRight: "1px solid rgba(255,255,255,0.2)"
          }}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-dark">Filters</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="md:hidden text-dark hover:text-accent"
              >
                <FaTimes />
              </button>
            </div>

            {/* Subcategories */}
            <div className="mb-6">
              <h3 className="font-semibold text-dark mb-3">Subcategories</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedSubcategory(null)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    !selectedSubcategory ? 'bg-accent text-dark font-semibold' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  All {categoryName}
                </button>
                {subcategories.map((subcat) => (
                  <button
                    key={subcat.slug}
                    onClick={() => setSelectedSubcategory(subcat.slug)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      selectedSubcategory === subcat.slug ? 'bg-accent text-dark font-semibold' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {subcat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h3 className="font-semibold text-dark mb-3">Price Range</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>₹{filters.priceRange[0]}</span>
                  <span>₹{filters.priceRange[1]}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={filters.priceRange[0]}
                  onChange={(e) => updateFilter('priceRange', [parseInt(e.target.value), filters.priceRange[1]])}
                  className="w-full"
                />
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={filters.priceRange[1]}
                  onChange={(e) => updateFilter('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                  className="w-full"
                />
              </div>
            </div>

            {/* Rating Filter */}
            <div className="mb-6">
              <h3 className="font-semibold text-dark mb-3">Minimum Rating</h3>
              <div className="space-y-2">
                {[0, 3, 4, 4.5].map(rating => (
                  <button
                    key={rating}
                    onClick={() => updateFilter('minRating', rating)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                      filters.minRating === rating ? 'bg-accent text-dark font-semibold' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {rating === 0 ? 'All Ratings' : `${rating}+ Stars`}
                  </button>
                ))}
              </div>
            </div>

            {/* Special Filters */}
            <div className="mb-6">
              <h3 className="font-semibold text-dark mb-3">Special Offers</h3>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.showOnSale}
                    onChange={(e) => updateFilter('showOnSale', e.target.checked)}
                    className="mr-2"
                  />
                  On Sale
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.showBestseller}
                    onChange={(e) => updateFilter('showBestseller', e.target.checked)}
                    className="mr-2"
                  />
                  Bestsellers
                </label>
              </div>
            </div>

            {/* Sort By */}
            <div>
              <h3 className="font-semibold text-dark mb-3">Sort By</h3>
              <select
                value={filters.sortBy}
                onChange={(e) => updateFilter('sortBy', e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Products Grid */}
        <div className="flex-1 p-8 md:p-16">
          <div className="mb-8">
            <p className="text-gray-600">
              Showing {filteredProducts.length} products
              {selectedSubcategory && ` in ${subcategories.find(s => s.slug === selectedSubcategory)?.name}`}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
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
                  {product.isOnSale && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      Sale
                    </div>
                  )}
                  <button className="absolute top-2 right-2 bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition">
                    <FaHeart className="text-red-500" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-dark mb-1 truncate">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{product.subcategory}</p>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.reviews})</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-dark">₹{product.price}</span>
                      {product.isOnSale && (
                        <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                      )}
                    </div>
                    <button className="bg-accent text-dark p-2 rounded-full hover:bg-dark hover:text-light transition">
                      <FaShoppingCart />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryTemplate;
