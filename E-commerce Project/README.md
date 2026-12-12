`
# 🛍️ E-Commerce Website

A modern and responsive **E-Commerce Website** built using React.js, Node.js, Express.js, and MongoDB. This project provides an attractive shopping interface where users can explore products, browse collections, view product details, and discover special offers.

---

## 🌟 Project Overview

The E-Commerce Website is a full-stack web application designed to provide a smooth and user-friendly online shopping experience.

It includes a responsive homepage, dynamic product catalog, product collections, sale section, product details, blog, about us page, and admin panel for adding products.

---


## 📁 Project Structure

```text
Final-Project(E-commerce)/
│
├── Frontend/
│   ├── node_modules/
│   ├── public/
│   │   └── images/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── BestSellers.jsx
│   │   │   ├── Brand.jsx
│   │   │   ├── Category.jsx
│   │   │   ├── Gift.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── MostViewed.jsx
│   │   │   ├── TotalDeal.jsx
│   │   │   └── ui/
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Collection.jsx
│   │   │   ├── Cardlayout.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Catalog.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── Sale.jsx
│   │   │   ├── AboutUs.jsx
│   │   │   └── Account.jsx
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
├── Backend/
│   ├── node_modules/
│   ├── .env
│   ├── .gitignore
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── Screenshots/
│   ├── about1.png
│   ├── about2.png
│   ├── admin.png
│   ├── atlas1.png
│   ├── atlas2.png
│   ├── atlas3.png
│   ├── blog1.png
│   ├── brand.png
│   ├── clothing-and-accessories.png
│   ├── food-and-gift.png
│   ├── giftcard-and-tickets.png
│   ├── footer.png
│   ├── furniture.png
│   ├── Hero1.png
│   ├── home-and-decore.png
│   ├── hero2.png
│   ├── hero3.png
│   └── hero4.png
│
└── README.md
```

- - -

### 🏠 Home Page
- Attractive Hero Banner and Slider
- Product Categories
- Today's Deals
- Gift Collections
- Best Seller Products
- Most Viewed Products
- Featured Brands

### 🛍️ Product Catalog
- Dynamic Product Listing
- Grid and List View
- Product Sorting (Name and Price)
- Size and Color Filters
- Product Pagination
- Product Availability

### 📂 Collections
- Dynamic Category Listing
- Category Images
- Collection-wise Product Display

### 📦 Product Details
- Multiple Product Images
- Product Availability and Stock
- Product Price and Discount
- Quantity Selection
- Add to Cart Interface
- Wishlist Option
- Social Media Sharing Links

### 🔥 Sale Page
- Discounted Products
- Old Price and Current Price
- Sale Product Listing

### 📄 Other Pages
- About Us
- Blog
- Account
- Admin Panel

### ⚙️ Admin Panel
- Add New Products
- Product Management Interface

---

## 💻 Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap 5
- React Router DOM
- React Icons
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/getproducts` | Get All Products |
| POST | `/addproduct` | Add New Product |
| GET | `/allcategory` | Get All Categories |

---

## 🗄️ Database

**MongoDB** is used to store product and category information.

Mongoose is used for database connectivity and schema management.

---

## 🌐 React Router Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/collections` | Collections |
| `/collections/:slug` | Collection Products |
| `/catalog` | Product Catalog |
| `/sale` | Sale |
| `/blog` | Blog |
| `/aboutUs` | About Us |
| `/account` | Account |
| `/admin` | Admin Panel |
| `/products/:id` | Product Details |

---

## 🎯 Project Purpose

The main purpose of this project is to develop a full-stack E-Commerce application and gain practical experience in frontend development, backend development, database management, API integration, and responsive web design.

---
## 📸 Project Screenshots

### 🏠 Home Page
![Home Page](./screenshots/Hero1.png)
![Home Page](./screenshots/hero2.png)
![Home Page](./screenshots/hero3.png)
![Home Page](./screenshots/hero4.png)

### Footer
![Footer Page](./screenshots/footer.png)

### 📂 Collections Page
![Collections Page](./screenshots/colection1.png)
![Collections Page](./screenshots/collection2.png)
![Collections Page](./screenshots/clothing-and-accessories.png)
![Collections Page](./screenshots/computer-and-printers.png)
![Collections Page](./screenshots/food-and-gift.png)
![Collections Page](./screenshots/furniture.png)
![Collections Page](./screenshots/home-and-decore.png)

### 🛍️ Product Catalog
![Product Catalog](./screenshots/catalog.png)

### 🔥 Sale Page
![Sale Page](./screenshots/sale1.png)

### 📰 Blog Page
![Blog Page](./screenshots/blog1.png)

### ℹ️ About Us Page
![About Us](./screenshots/about1.png)

### ⚙️ Admin Panel
![Admin Panel](./screenshots/admin.png)

### ☁️ MongoDB Atlas

**Database Overview**

![MongoDB Atlas](./Screenshots/atlas1.png)

**Categories Collection**

![Categories](./Screenshots/atlas2.png)

**Products Collection**

![Products](./Screenshots/atlas3.png)

---

## 🎥 Project Demo Video

Watch the complete project demonstration:

[▶️ Click Here to Watch Project Demo](https://drive.google.com/file/d/1Auzxl5wUTcmzJGApuXuoZ4VhW-QMztcx/view?usp=sharing)

---
`