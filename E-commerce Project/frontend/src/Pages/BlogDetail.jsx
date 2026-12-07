import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaTag } from "react-icons/fa";
import { BlogSidebar } from "./Blog";
import "../components/ui/Blog.css";

// data = App.jsx mathi aavelo posts no array
export default function BlogDetail({ data = [] }) {
  const { slug } = useParams();
  const posts = Array.isArray(data) ? data : [];
  const index = posts.findIndex((p) => p.slug === slug);
  const post = posts[index];

  const [comments, setComments] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Bijo post khule to comments reset ane upar scroll
  useEffect(() => {
    setComments(post?.comments || []);
    setForm({ name: "", email: "", message: "" });
    window.scrollTo(0, 0);
  }, [slug]); // eslint-disable-line

  if (!post) {
    return (
      <main className="bl-page container py-5 text-center">
        <p>Post malyo nahi.</p>
        <Link to="/blog" className="bl-back">← Back to Blog</Link>
      </main>
    );
  }

  const older = posts[index + 1]; // Previous post
  const newer = posts[index - 1]; // Next post

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setComments([...comments, { ...form, date: new Date().toDateString() }]);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <main className="bl-page container-fluid px-3 px-lg-5 pb-5">
      <div className="row">
        <BlogSidebar />

        <article className="col-12 col-lg-9">
          <div className="bl-hero">
            <img src={post.image} alt={post.title} />
          </div>

          <h1 className="bl-detail-title">{post.title}</h1>

          <div className="bl-content">
            {(post.content || []).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Tags */}
          <ul className="list-unstyled bl-post-tags">
            {(post.tags || []).map((t) => (
              <li key={t}>
                <Link to={`/blog?tag=${encodeURIComponent(t)}`}>
                  <FaTag /> {t}
                </Link>
              </li>
            ))}
          </ul>

          {/* Previous / Next */}
          <div className="bl-nav">
            {older && (
              <Link to={`/blog/${older.slug}`} className="bl-btn">PREVIOUS POST</Link>
            )}
            {newer && (
              <Link to={`/blog/${newer.slug}`} className="bl-btn">NEXT POST</Link>
            )}
          </div>

          {/* Comments */}
          <p className="bl-count">{comments.length} comments</p>

          {comments.map((c, i) => (
            <div key={i} className="bl-comment">
              <strong>{c.name}</strong>
              <span className="bl-comment-date">{c.date}</span>
              <p>{c.message}</p>
            </div>
          ))}

          <p className="bl-leave">Leave a comment</p>

          <form onSubmit={handleSubmit} className="bl-form">
            <div className="bl-form-row">
              <div>
                <label htmlFor="name">Name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
              </div>
            </div>

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="6" value={form.message} onChange={handleChange} required />

            <button type="submit" className="bl-btn">POST COMMENT</button>
          </form>
        </article>
      </div>
    </main>
  );
}