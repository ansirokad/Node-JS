
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Collection from "./Pages/Collection";
import Cardlayout from "./Pages/Cardlayout";
import Account from "./Pages/Account";
import Catalog from "./Pages/Catalog";
import ProductDetail from "./Pages/Productdetail";
import Aboutus from "./Pages/Aboutus";
import Sale from "./Pages/Sale";
import Blog from "./Pages/Blog";
import Addproduct from "./Admin/pages/Addproduct";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/collections" element={<Collection />} />
        <Route path="/collections/:slug" element={<Cardlayout />} />

        <Route path="/catalog" element={<Catalog />} />
        <Route path="/catalog/:slug" element={<Catalog />} />

        <Route path="/sale" element={<Sale />} />
        <Route path="/sale/:slug" element={<Sale />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Blog />} />

        <Route path="/aboutUs" element={<Aboutus />} />
        <Route path="/account" element={<Account />} />

        <Route path="/admin" element={<Addproduct />} />
        <Route path="/admin/addproduct" element={<Addproduct />} />

        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
