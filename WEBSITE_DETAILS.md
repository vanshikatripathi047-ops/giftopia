# Giftopia Website Details

This document outlines all the pages/routes in the Giftopia website, their purposes, and connection details for backend integration.

## Frontend Setup
- **Framework**: React with React Router
- **Styling**: Tailwind CSS
- **Development Server**: Runs on http://localhost:3000
- **Build Command**: `npm run build`

## Website Routes and Pages

### Main Pages
1. **Home Page**
   - **Route**: `/`
   - **Component**: `Home.jsx`
   - **Description**: Landing page with featured products and navigation
   - **Backend Requirements**: None (static content)

2. **Categories Page**
   - **Route**: `/categories`
   - **Component**: `Categories.jsx`
   - **Description**: Displays all product categories (Jewelry, Home Decor, Spiritual, etc.)
   - **Backend Requirements**: Category data API endpoint

3. **Category Template Page**
   - **Route**: `/category/:categorySlug`
   - **Component**: `CategoryTemplate.jsx`
   - **Description**: Shows products within a specific category
   - **Backend Requirements**: Products API with category filtering

4. **Custom Hamper Page**
   - **Route**: `/custom-hamper`
   - **Component**: `CustomHamper.jsx`
   - **Description**: Allows users to create custom gift hampers by selecting products
   - **Backend Requirements**: Product data API, cart/session management

5. **Offers Page**
   - **Route**: `/offers`
   - **Component**: `Offers.jsx`
   - **Description**: Displays current promotions and discounts
   - **Backend Requirements**: Offers/promotions API

6. **Our Story Page**
   - **Route**: `/ourstory`
   - **Component**: `OurStory.jsx`
   - **Description**: About page with company information
   - **Backend Requirements**: None (static content)

7. **Contact Page**
   - **Route**: `/contact`
   - **Component**: `Contact.jsx`
   - **Description**: Contact form and information
   - **Backend Requirements**: Contact form submission API

### Authentication Pages
8. **Sign In Page**
   - **Route**: `/signin`
   - **Component**: `Signin.jsx`
   - **Description**: User login form
   - **Backend Requirements**: Authentication API (login endpoint)

9. **Sign Up Page**
   - **Route**: `/signup`
   - **Component**: `Signup.jsx`
   - **Description**: User registration form
   - **Backend Requirements**: Authentication API (register endpoint)

### Commented Out Routes (Not Active)
10. **Shop Page**
    - **Route**: `/shop` (commented out)
    - **Component**: `Shop.jsx` (not implemented)
    - **Description**: General shop page
    - **Backend Requirements**: Products API

11. **Cart Page**
    - **Route**: `/cart` (commented out)
    - **Component**: `Cart.jsx`
    - **Description**: Shopping cart page
    - **Backend Requirements**: Cart API, session management

12. **Product Details Page**
    - **Route**: `/product/:id` (commented out)
    - **Component**: `ProductDetails.jsx` (not implemented)
    - **Description**: Individual product details
    - **Backend Requirements**: Product details API

13. **Video Slider Page**
    - **Route**: `/videoslider` (commented out)
    - **Component**: `VideoSlider.jsx` (not implemented)
    - **Description**: Video content page
    - **Backend Requirements**: Video content API

## Backend API Endpoints Needed

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Products
- `GET /api/products` - Get all products (with pagination, filtering)
- `GET /api/products/:id` - Get product details
- `GET /api/categories` - Get all categories
- `GET /api/categories/:slug/products` - Get products by category

### Cart/Orders
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/:id` - Remove item from cart
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders

### Other
- `GET /api/offers` - Get current offers
- `POST /api/contact` - Submit contact form

## Data Structure Examples

### Product Object
```json
{
  "id": "jewelry-earrings-1",
  "name": "Elegant Gold Earrings",
  "price": 2500,
  "originalPrice": 3000,
  "rating": "4.5",
  "reviews": 25,
  "isBestseller": true,
  "isOnSale": false,
  "image": "/images/jewellery/earnings/Earrings (1).jpg",
  "category": "jewelry",
  "subcategory": "earrings"
}
```

### Category Object
```json
{
  "id": 1,
  "name": "Jewelry",
  "slug": "jewelry",
  "image": "/images/categories/jewelry.jpg",
  "description": "Beautiful jewelry pieces for all occasions"
}
```

## Image Assets
- All product images are stored in `public/images/`
- Categories: jewelry, lifestyle gifting, occasions, corporate, etc.
- Image naming convention: descriptive names with spaces and special characters

## Components Used
- **Navbar**: Navigation with search, currency selector, cart, user icons
- **Footer**: Site footer with links
- **CurrencySelector**: Currency switching component
- **Animation.css**: Custom animations

## Development Notes
- The app uses Framer Motion for animations
- Tailwind CSS for styling with custom color palette
- Lucide React for icons
- Responsive design for mobile and desktop

## Next Steps for Backend Integration
1. Set up backend server (Node.js/Express, Python/Django, etc.)
2. Implement authentication system
3. Create product and category APIs
4. Add cart and order management
5. Implement image upload/storage
6. Add payment gateway integration
7. Set up database (MongoDB, PostgreSQL, etc.)


