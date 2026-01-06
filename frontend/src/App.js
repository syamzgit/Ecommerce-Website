import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
//import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import WomenCollectionPage from "./pages/WomenCollectionPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import WomenTop from "./pages/womensubpage/WomenTop";
import WomenBottoms from "./pages/womensubpage/WomenBottoms";
import WomenDress from "./pages/womensubpage/WomenDrees";
import JacketShrug from "./pages/womensubpage/JacketShrug";
import CoOrd from "./pages/womensubpage/CoOrd";
import MenCollection from "./pages/MenCollection";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* <Route path="/product/:id" element={<ProductPage />} /> */}
        <Route path="/product/:name" element={<ProductDetail />} />
        <Route path="/cart-page" element={<CartPage />} />
        <Route path="/women-collection" element={<WomenCollectionPage />} />
        <Route path="/account/login" element={<LoginPage />} />
        <Route path="/account/register" element={<RegisterPage />} />
        <Route path="/women-collection/tops" element={<WomenTop />} />
        <Route path="/women-collection/bottoms" element={<WomenBottoms />} />
        <Route path="/women-collection/dresses" element={<WomenDress />} />
        <Route
          path="/women-collection/jacket-shrug"
          element={<JacketShrug />}
        />
        <Route path="/women-collection/co-ord" element={<CoOrd />} />
        <Route path="/men-collection" element={<MenCollection />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
