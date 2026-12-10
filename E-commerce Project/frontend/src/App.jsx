import Header from "./components/Header"
import Footer from "./components/Footer"
import { Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import Collection from "./Pages/Collection"
import Cardlayout from "./Pages/Cardlayout"
import Account from "./Pages/Account"
import Catalog from "./Pages/Catalog"
import ProductDetail from "./Pages/Productdetail"
import Sale from "./Pages/Sale"
import Blog from "./Pages/Blog"
import Addproduct from "./Admin/pages/Addproduct"
import { useState, useEffect } from "react"
import axios from "axios"

function App() {

// const products = {
//   "clothing-and-accessories": [
//     { id: 1, title: "Men Quarter Zip Fleece Jacket", price: 40, image: "/img/product/product1.png" },
//     { id: 2, title: "Cotton Casual Shirt", price: 25, image: "/img/product/product1.png" },
//     { id: 3, title: "Slim Fit Denim Jeans", price: 45, image: "/img/product/product1.png" },
//     { id: 4, title: "Leather Belt Classic", price: 18, image: "/img/product/product1.png" },
//     { id: 5, title: "Wool Winter Cap", price: 14, image: "/img/product/product1.png" },
//     { id: 6, title: "Sports Running Shoes", price: 75, image: "/img/product/product1.png" },
//     { id: 7, title: "Canvas Backpack", price: 32, image: "/img/product/product1.png" },
//     { id: 8, title: "Aviator Sunglasses", price: 22, image: "/img/product/product1.png" },
//     { id: 9, title: "Warm Scarf", price: 12, image: "/img/product/product1.png" },
//     { id: 10, title: "Leather Gloves", price: 20, image: "/img/product/product1.png" },
//   ],

//   "computers-and-printers": [
//     { id: 11, title: "Laser Printer X200", price: 199, image: "/img/product/product2.png" },
//     { id: 12, title: "Wireless Mouse", price: 15, image: "/img/product/product2.png" },
//     { id: 13, title: "Mechanical Keyboard", price: 59, image: "/img/product/product2.png" },
//     { id: 14, title: "27 Inch LED Monitor", price: 179, image: "/img/product/product2.png" },
//     { id: 15, title: "USB-C Docking Station", price: 85, image: "/img/product/product2.png" },
//     { id: 16, title: "Laptop Cooling Pad", price: 28, image: "/img/product/product2.png" },
//     { id: 17, title: "HD Webcam 1080p", price: 42, image: "/img/product/product2.png" },
//     { id: 18, title: "Ink Cartridge Pack", price: 36, image: "/img/product/product2.png" },
//     { id: 19, title: "External Hard Drive 1TB", price: 64, image: "/img/product/product2.png" },
//     { id: 20, title: "Wi-Fi Router AC1200", price: 49, image: "/img/product/product2.png" },
//   ],

//   "food-and-gift-baskets": [
//     { id: 21, title: "Golden State Fruit Gift Box", price: 59, image: "/img/product/product3.png" },
//     { id: 22, title: "Gourmet Chocolate Basket", price: 45, image: "/img/product/product3.png" },
//     { id: 23, title: "Douwe Egberts Excellent Coffee", price: 12, image: "/img/product/product3.png" },
//     { id: 24, title: "Assorted Nuts Gift Tin", price: 28, image: "/img/product/product3.png" },
//     { id: 25, title: "Cheese and Cracker Set", price: 38, image: "/img/product/product3.png" },
//     { id: 26, title: "Tea Lovers Sampler", price: 24, image: "/img/product/product3.png" },
//     { id: 27, title: "Dried Fruit Platter", price: 32, image: "/img/product/product3.png" },
//     { id: 28, title: "Gourmet Popcorn Tower", price: 27, image: "/img/product/product3.png" },
//     { id: 29, title: "Honey and Jam Duo", price: 19, image: "/img/product/product3.png" },
//   ],

//   "furniture": [
//     { id: 30, title: "Wooden Side Table", price: 89, image: "/img/product/product4.png" },
//     { id: 31, title: "Modern Armchair", price: 299, image: "/img/product/product4.png" },
//     { id: 32, title: "Oak Coffee Table", price: 149, image: "/img/product/product4.png" },
//     { id: 33, title: "Floating Wall Shelf", price: 35, image: "/img/product/product4.png" },
//     { id: 34, title: "Dining Chair Set of 2", price: 120, image: "/img/product/product4.png" },
//     { id: 35, title: "Bookcase 5 Tier", price: 110, image: "/img/product/product4.png" },
//     { id: 36, title: "TV Stand Cabinet", price: 175, image: "/img/product/product4.png" },
//     { id: 37, title: "Office Desk Compact", price: 135, image: "/img/product/product4.png" },
//     { id: 38, title: "Storage Ottoman", price: 55, image: "/img/product/product4.png" },
//     { id: 39, title: "Bar Stool Metal", price: 48, image: "/img/product/product4.png" },
//   ],

//   "gift-cards-and-tickets": [
//     { id: 40, title: "Gift Card $25", price: 25, image: "/img/product/product5.png" },
//     { id: 41, title: "Gift Card $50", price: 50, image: "/img/product/product5.png" },
//     { id: 42, title: "Gift Card $100", price: 100, image: "/img/product/product5.png" },
//     { id: 43, title: "Movie Ticket Voucher", price: 15, image: "/img/product/product5.png" },
//     { id: 44, title: "Concert Ticket Voucher", price: 80, image: "/img/product/product5.png" },
//     { id: 45, title: "Restaurant Dining Card", price: 60, image: "/img/product/product5.png" },
//     { id: 46, title: "Spa Day Voucher", price: 90, image: "/img/product/product5.png" },
//     { id: 47, title: "Bookstore Gift Card", price: 30, image: "/img/product/product5.png" },
//     { id: 48, title: "Theme Park Pass", price: 70, image: "/img/product/product5.png" },
//     { id: 49, title: "Streaming Subscription Card", price: 20, image: "/img/product/product5.png" },
//   ],

//   "goods-for-children": [
//     { id: 50, title: "Baby Bodysuit 3Pcs Set", price: 40, image: "/img/product/product6.png" },
//     { id: 51, title: "Wooden Building Blocks", price: 22, image: "/img/product/product6.png" },
//     { id: 52, title: "Kids Backpack", price: 26, image: "/img/product/product6.png" },
//     { id: 53, title: "Soft Plush Teddy Bear", price: 18, image: "/img/product/product6.png" },
//     { id: 54, title: "Toddler Sneakers", price: 30, image: "/img/product/product6.png" },
//     { id: 55, title: "Picture Book Set", price: 16, image: "/img/product/product6.png" },
//     { id: 56, title: "Kids Rain Jacket", price: 28, image: "/img/product/product6.png" },
//     { id: 57, title: "Puzzle 100 Pieces", price: 12, image: "/img/product/product6.png" },
//     { id: 58, title: "Baby Bottle Set", price: 20, image: "/img/product/product6.png" },
//     { id: 59, title: "Art and Craft Kit", price: 24, image: "/img/product/product6.png" },
//   ],

//   "health-and-beauty": [
//     { id: 60, title: "Baby Bee Starter Kit", price: 22, image: "/img/gift/gift1.png" },
//     { id: 61, title: "Makeup Brush Set", price: 29, image: "/img/gift/gift1.png" },
//     { id: 62, title: "Face Moisturizer", price: 18, image: "/img/gift/gift1.png" },
//     { id: 63, title: "Natural Shampoo", price: 14, image: "/img/gift/gift1.png" },
//     { id: 64, title: "Vitamin C Serum", price: 26, image: "/img/gift/gift1.png" },
//     { id: 65, title: "Electric Toothbrush", price: 45, image: "/img/gift/gift1.png" },
//     { id: 66, title: "Lip Balm Trio", price: 9, image: "/img/gift/gift1.png" },
//     { id: 67, title: "Body Lotion 500ml", price: 16, image: "/img/gift/gift1.png" },
//     { id: 68, title: "Hair Dryer Pro", price: 54, image: "/img/gift/gift1.png" },
//   ],

//   "home-and-decor": [
//     { id: 69, title: "Nesting Mixing Bowl Set", price: 14, image: "/img/gift/gift2.png" },
//     { id: 70, title: "Ceramic Table Vase", price: 24, image: "/img/gift/gift2.png" },
//     { id: 71, title: "Scented Candle Trio", price: 21, image: "/img/gift/gift2.png" },
//     { id: 72, title: "Wall Clock Minimal", price: 33, image: "/img/gift/gift2.png" },
//     { id: 73, title: "Cotton Throw Blanket", price: 38, image: "/img/gift/gift2.png" },
//     { id: 74, title: "Decorative Cushion Cover", price: 13, image: "/img/gift/gift2.png" },
//     { id: 75, title: "Framed Wall Art", price: 46, image: "/img/gift/gift2.png" },
//     { id: 76, title: "LED Table Lamp", price: 31, image: "/img/gift/gift2.png" },
//     { id: 77, title: "Woven Storage Basket", price: 27, image: "/img/gift/gift2.png" },
//     { id: 78, title: "Round Wall Mirror", price: 52, image: "/img/gift/gift2.png" },
//   ],
// };



// const allProducts = Object.values(products).flat();
const allProducts = Object.entries(products).flatMap(([slug, list]) =>
  list.map((p) => ({
    ...p,
    collection: slug,
    oldPrice: p.oldPrice ?? (p.id % 3 === 0 ? Math.round(p.price * 1.5) : undefined),
  }))
);



  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/collections" element={<Collection/>}/>
        <Route path="/collections/clothing-and-accessories" element={<Cardlayout title="CLOTHING AND ACCESSORIES" data={products["clothing-and-accessories"]}/>}/>
        <Route path="/collections/computers-and-printers" element={<Cardlayout title="COMPUTER AND PRINTERS" data={products["computers-and-printers"]}/>}/>
        <Route path="/collections/food-and-gift-baskets" element={<Cardlayout title="FOOD AND GIF BASKETS" data={products["food-and-gift-baskets"]}/>}/>
        <Route path="/collections/furniture" element={<Cardlayout title="FURNITURE" data={products["furniture"]}/>}/>
        <Route path="/collections/gift-cards-and-tickets" element={<Cardlayout title="GIFT CARDS AND TICKETS" data={products["gift-cards-and-tickets"]}/>}/>
        <Route path="/collections/goods-for-children" element={<Cardlayout title="GOODS FOR CHILDREN" data={products["goods-for-children"]}/>}/>
        <Route path="/collections/health-and-beauty" element={<Cardlayout title="HEALTH AND BEAUTY" data={products["health-and-beauty"]}/>}/>
        <Route path="/collections/home-and-decor" element={<Cardlayout title="HOME AND DECOR" data={products["home-and-decor"]}/>}/>
        <Route path="/account" element={<Account/>}/>
        <Route path="/catalog" element={<Catalog data={allProducts}/>}/>
        <Route path="/products/:id" element={<ProductDetail data={allProducts} />} />
        <Route path="/sale" element={<Sale data={allProducts} />} />
        <Route path="/blog" element={<Blog data={allProducts}/>} />
        <Route path="/admin/addproduct" element={<Addproduct/>}/>
      </Routes>
      <Footer />
    </>
  )
}

export default App
