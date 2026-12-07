import "./ui/Category.css";

const categories = [
  {
    id: 1,
    image:  "/img/product1.png",
    links: [
      "Clothing And Accessories",
      "Computers And Printers",
      "Food And Gift Baskets",
      "Furniture",
      "Gift Cards And Tickets",
      "Goods For Children",
      "Health And Beauty",
    ],
  },
  {
    id: 2,
    image: "/img/product2.png",
    links: [
      "Home And Decor",
      "Jewelry",
      "Office Products",
      "Pet Supplies",
      "Sale",
      "Sport And Fitness",
      "Clothing And Accessories",
    ],
  },
  {
    id: 3,
    image: "/img/product3.png",
    links: [
      "Computers And Printers",
      "Furniture",
      "Goods For Children",
      "Home And Decor",
      "Office Products",
      "Sale",
      "Sport And Fitness",
    ],
  },
  {
    id: 4,
    image: "/img/product4.png",
    links: [
      "Food And Gift Baskets",
      "Furniture",
      "Gift Cards And Tickets",
      "Goods For Children",
      "Health And Beauty",
      "Home And Decor",
      "Jewelry",
    ],
  },
  {
    id: 5,
    image: "/img/product5.png",
    links: [
      "Jewelry",
      "Office Products",
      "Pet Supplies",
      "Sale",
      "Sport And Fitness",
      "Clothing And Accessories",
      "Computers And Printers",
    ],
  },
  {
    id: 6,
    image: "/img/product6.png",
    links: [
      "Sport And Fitness",
      "Pet Supplies",
      "Jewelry",
      "Health And Beauty",
      "Gift Cards And Tickets",
      "Food And Gift Baskets",
      "Clothing And Accessories",
    ],
  },
];

export default function Category() {
  return (
    <section className="categories container-fluid px-3 px-lg-4 py-4">
      <div className="row gy-4">
        
        {categories.map((cat) => (
          <div key={cat.id} className="col-12 col-md-6 col-xl-4">
            <div className="cat-card d-flex">
              <img src={cat.image} alt="" className="cat-img" />

              <div className="cat-content">
                <ul className="list-unstyled mb-0">
                  {cat.links.map((link) => (
                    <li key={link}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
                <a href="#" className="cat-see-all">See All</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <a href="/collections" className="btn cat-btn">
          SEE ALL CATEGORIES
        </a>
      </div>
    </section>
  );
}