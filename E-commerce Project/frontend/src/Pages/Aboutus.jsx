
import {
    FaSearch,
    FaTruck,
    FaRegThumbsUp
} from "react-icons/fa";

import "../components/ui/AboutUs.css";

const EVENTS = [
    {
        id: 1,
        icon: <FaSearch />,
        title: "Icon block with text",
        text: "We think about the convenience of your choice. Our products are supplied with star rating that should help hesitant buyers to take a decision. What's more, you can search our site if you want exactly what you are looking for or use a bunch of different filters that will considerably save your time and efforts.",
    },
    {
        id: 2,
        icon: <FaTruck />,
        title: "Delivery to all regions",
        text: "We deliver our goods worldwide. No matter where you live, your order will be shipped in time and delivered right to your door or to any other location you have stated. The packages are handled with utmost care, so the ordered products will be handed to you safe and sound.",
    },
    {
        id: 3,
        icon: <FaRegThumbsUp />,
        title: "The highest quality of products",
        text: "We guarantee the highest quality of the products we sell. Several decades of successful operation and millions of happy customers let us feel certain about that. Besides, all items we sell pass thorough quality control.",
    },
];

const TEAM = [
    {
        name: "John Doe",
        image: "/img/aboutus/about1.png",
    },
    {
        name: "Jessica Priston",
        image: "/img/aboutus/about2.png",
    },
    {
        name: "Sam Kromstain",
        image: "/img/aboutus/about3.png",
    },
    {
        name: "Edna Barton",
        image: "/img/aboutus/about4.png",
    },
];

const TESTIMONIALS = [
    {
        id: 1,
        text: "Guys, you rock! Made a purchase at your store recently. The order has been shipped and delivered on time. The quality is superb! The price is quite reasonable. Told all my friends about your excellent service and the variety of choice. I think I'll be your loyal customer in future as well.",
        author: "Mary Taba",
    },
    {
        id: 2,
        text: "Thank you again and again! I have experienced the fastest support ever. My order arrived on my door step the following day. Your team is always friendly and very helpful. You managed to exceed my expectations!",
        author: "Virginia Ubert",
    },
];

export default function AboutUs() {
    return (
        <section className="about-page">
            <div className="about-wrap">

                <h1 className="about-title">ABOUT US</h1>

                <h2 className="about-heading">
                    Catering to your requirements, handling your needs with care
                </h2>

                <p className="about-text about-intro">
                    Our store is more than just another average online retailer.
                    We sell not only top quality products, but give our customers
                    a positive online shopping experience. Purchase the goods you
                    need every day or just like in a few clicks or taps.
                    We work to make your life more enjoyable.
                </p>

                <h2 className="about-heading">Store events</h2>

                <div className="row g-4 about-events">
                    {EVENTS.map((element, index) => (
                        <div
                            key={index}
                            className="col-12 col-md-4 text-center"
                        >
                            <div className="about-icon">{element.icon}</div>

                            <h3 className="about-event-title">
                                {element.title}
                            </h3>

                            <p className="about-text">
                                {element.text}
                            </p>
                        </div>
                    ))}
                </div>

                <h2 className="about-heading">Our team</h2>

                <div className="row g-4">
                    {TEAM.map((element, index) => (
                        <div
                            key={index}
                            className="col-6 col-lg-3"
                        >
                            <img
                                src={element.image}
                                alt={element.name}
                                className="about-photo"
                                loading="lazy"
                            />

                            <h3 className="about-member">{element.name}</h3>
                            <p className="about-text">{element.text}</p>
                        </div>
                    ))}
                </div>

                <h2 className="about-heading">Testimonials</h2>

                <div className="about-testimonials">
                    {TESTIMONIALS.map((element, index) => (
                        <blockquote
                            className="about-quote"
                            key={index}
                        >
                            <p className="about-text">{element.text}</p>
                            <cite>— {element.author}</cite>
                        </blockquote>
                    ))}
                </div>

            </div>
        </section>
    );
}
