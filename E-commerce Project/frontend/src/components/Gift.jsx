import "./ui/Gift.css";

const gifts = [
  {
    id: 1,
    title: "Beauty Must-Haves",
    image: "/img/gift/gift1.png",
    area: "beauty",
    labelWidth: "80%",
  },
  {
    id: 2,
    title: "Trendy Summer",
    image: "/img/gift/gift2.png",
    area: "trendy",
    labelWidth: "70%",
  },
  {
    id: 3,
    title: "Top Electronics Deals Picks",
    image: "/img/gift/gift3.png",
    area: "electronics",
    labelWidth: "88%",
  },
  {
    id: 4,
    title: "50% Off Select Baby Clothing",
    image: "/img/gift/gift4.png",
    area: "baby",
    dark: true, // black full-width label
  },
];

export default function FindGift() {
  return (
    <section className="gift">
      {/* Title with blue dots */}
      <div className="gift-heading">
        <span className="gift-dot" />
        <h2 className="gift-title">FIND THE PERFECT GIFT</h2>
        <span className="gift-dot" />
      </div>

      <div className="gift-grid">
        {gifts.map((g) => (
          <a
            key={g.id}
            href="#"
            className={`gift-card gift-${g.area}`}
          >
            <img src={g.image} alt={g.title} />

            <span
              className={`gift-label ${g.dark ? "dark" : ""}`}
              style={!g.dark ? { width: g.labelWidth } : undefined}
            >
              {g.title}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}