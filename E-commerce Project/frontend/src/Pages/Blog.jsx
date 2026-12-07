import { Link, useSearchParams } from "react-router-dom";
import { FaTag } from "react-icons/fa";
import "../components/ui/Blog.css";

const categories = [
  { slug: "food-and-gift-baskets", title: "Food and Gift Baskets" },
  { slug: "furniture", title: "Furniture" },
  { slug: "gift-cards-and-tickets", title: "Gift Cards and Tickets" },
  { slug: "goods-for-children", title: "Goods for Children" },
  { slug: "health-and-beauty", title: "Health and Beauty" },
  { slug: "home-and-decor", title: "Home and Decor" },
  { slug: "jewelry", title: "Jewelry" },
  { slug: "computers-and-printers", title: "Computers and Printers" },
  { slug: "office-products", title: "Office Products" },
];

// Sidebar na Blog Tags
const allTags = [
  "Accessories", "Clothing", "Computers", "Food", "Furniture", "Gift Baskets",
  "Health and Beauty", "Home and Decor", "Jewelry", "Office Products",
  "Pet Supplies", "Sport and Fitness",
];

// Blog ane BlogDetail banne ma vaprai chhe
export function BlogSidebar() {
  return (
    <aside className="col-12 col-lg-3 bl-sidebar">
      <div className="bl-widget">
        <h3 className="bl-widget-title">Categories</h3>
        <ul className="list-unstyled bl-links">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link to={`/collections/${c.slug}`}>{c.title}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="bl-widget">
        <h3 className="bl-widget-title">Blog Comments</h3>
      </div>

      <div className="bl-widget">
        <h3 className="bl-widget-title">Blog Tags</h3>
        <ul className="list-unstyled bl-tags">
          {allTags.map((t) => (
            <li key={t}>
              <Link to={`/blog?tag=${encodeURIComponent(t)}`}>
                <FaTag /> {t}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

// data = App.jsx mathi aavelo posts no array
export default function Blog({ data = [] }) {
  const [params] = useSearchParams();
  const tag = params.get("tag");

  const posts = Array.isArray(data) ? data : [];
  const shown = tag ? posts.filter((p) => (p.tags || []).includes(tag)) : posts;

  return (
    <main className="bl-page container-fluid px-3 px-lg-5 pb-5">
      <div className="row">
        <BlogSidebar />

        <section className="col-12 col-lg-9">
          {tag && (
            <p className="bl-filter">
              Tag: <strong>{tag}</strong> · <Link to="/blog">Badha posts</Link>
            </p>
          )}

          {shown.length === 0 ? (
            <p className="text-center py-5">Koi post malyo nahi.</p>
          ) : (
            shown.map((post) => (
              <article key={post.slug} className="bl-post">
                <Link to={`/blog/${post.slug}`} className="bl-post-img">
                  <img src={post.image} alt={post.title} />
                </Link>

                <div className="bl-post-body">
                  <h2 className="bl-post-title">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="bl-post-excerpt">{post.excerpt}</p>

                  <p className="bl-post-meta">
                    <span className="bl-date">{post.date}</span>
                    <Link to={`/blog/${post.slug}`} className="bl-comments">
                      {(post.comments || []).length} comments
                    </Link>
                  </p>

                  <Link to={`/blog/${post.slug}`} className="bl-btn">
                    READ MORE
                  </Link>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}