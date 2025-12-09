import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function HeroSlider() {
  const settings = {
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    dots: true,
    infinite: true,
    pauseOnHover: true,
  };

  const slides = [
    {
      title: "Experience the Best Live Concerts",
      subtitle: "Music shows, festivals & unforgettable nights.",
    },
    {
      title: "Drama, Theatre & Live Performances",
      subtitle: "Watch top artists perform on iconic stages.",
    },
    {
      title: "Unlimited Entertainment",
      subtitle: "Comedy, movies, stand-up & fun evenings.",
    },
    {
      title: "Kids Activities & Family Fun",
      subtitle: "Workshops, games & joyful experiences.",
    },
    {
      title: "Sports & Adventure Events",
      subtitle: "Thrilling experiences await you!",
    },
  ];

  return (
    <section className="hero-section">
      <Slider {...settings}>
        {slides.map((slide, i) => (
          <div
            key={i}
            className="hero-slide"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.25)), url(${slide.img})`,
            }}
          >
            <div className="hero-content">
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
