import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
// import Shop from "./pages/Shop";
import OurStory from "./pages/OurStory";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
// import ProductDetails from "./pages/ProductDetails";
import SignIn from "./pages/Signin";
import SignUp from "./pages/Signup";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Categories from "./pages/Categories";
import Offers from "./pages/Offers";
// import VideoSlider from "./components/VideoSlider";
import CategoryTemplate from "./pages/CategoryTemplate";
import CustomHamper from "./pages/CustomHamper";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Main pages */}
            <Route path="/" element={<Home />} />
            {/* <Route path="/shop" element={<Shop />} /> */}
            <Route path="/ourstory" element={<OurStory />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />

            {/* Category flow */}
            <Route path="/categories" element={<Categories />} />
            <Route path="/category/:categorySlug" element={<CategoryTemplate />} />
            <Route path="/custom-hamper" element={<CustomHamper />} />
            {/* <Route path="/product/:id" element={<ProductDetails />} /> */}

            {/* Auth */}
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />

            {/* Misc */}
            <Route path="/offers" element={<Offers />} />
            {/* <Route path="/videoslider" element={<VideoSlider />} /> */}

            {/* Fallback */}
            {/* <Route path="*" element={<Categories />} /> */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
