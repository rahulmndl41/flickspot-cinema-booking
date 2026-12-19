import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Everest: The Other Side",
    status: "NOW SHOWING",
    genre: "Adventure / Documentary",
    image:
      "https://lumiere-a.akamaihd.net/v1/images/everestposter_b6bb4a6d.png?region=0%2C0%2C560%2C800",
    description:
      "Discover the story behind the mountains in this cinematic experience.",
  },
  {
    id: 8,
    title: "Godzilla Minus Zero",
    status: "NOW SHOWING",
    genre: "Action / Adventure",
    image: "https://showghar.com/img/godzilla-minus-zero-banner-4kx1k7cb.jpg",
    description: "A new chapter in the legendary Godzilla story.",
  },
  {
    id: 10,
    title: "Ramayana",
    status: "NOW SHOWING",
    genre: "Action / Adventure",
    image: "https://showghar.com/img/ramayana-banner-95ycxm8k.webp",
    description: "Experience the legendary epic on the big screen.",
  },
  {
    id: 9,
    title: "Batulo Jun",
    status: "NOW SHOWING",
    genre: "Drama / Romance",
    image: "https://showghar.com/img/batulo-jun-banner-66hexnqc.jpg",
    description: "Discover a new Nepali cinematic experience.",
  },
  {
    id: 13,
    title: "Dune: Part Three",
    status: "COMING SOON",
    genre: "Sci-Fi / Adventure",
    image: "https://showghar.com/img/dune-part-three-banner-decxhbk9.jpg",
    description: "Return to the world of Arrakis in the next chapter of Dune.",
  },
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((previous) => (previous + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrent(
      (previous) => (previous - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, []);

  const movie = slides[current];

  return (
    <section className="hero-slider">
      <div
        className="hero-slide"
        key={movie.id}
        style={{
          backgroundImage: `url("${movie.image}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="hero-overlay">
          <div className="hero-slide-content">
            <span className="section-label">{movie.status}</span>

            <h1>{movie.title}</h1>

            <div className="hero-movie-meta">
              <span>{movie.genre}</span>
              <span>FlickSpot Featured</span>
            </div>

            <p>{movie.description}</p>

            <div className="hero-buttons">
              <Link to={`/movies/${movie.id}`} className="primary-btn">
                {movie.status === "NOW SHOWING"
                  ? "Explore Movie"
                  : "View Details"}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>

        <button
          className="slider-arrow slider-prev"
          onClick={previousSlide}
          aria-label="Previous movie"
        >
          <ChevronLeft size={25} />
        </button>

        <button
          className="slider-arrow slider-next"
          onClick={nextSlide}
          aria-label="Next movie"
        >
          <ChevronRight size={25} />
        </button>

        <div className="slider-indicators">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={current === index ? "indicator active" : "indicator"}
              onClick={() => setCurrent(index)}
              aria-label={`Show ${slide.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSlider;