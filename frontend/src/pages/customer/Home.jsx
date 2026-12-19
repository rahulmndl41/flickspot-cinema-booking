import BookingBar from "../../components/BookingBar";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, CalendarDays } from "lucide-react";
import HeroSlider from "../../components/HeroSlider";

const movies = [
  {
    id: 1,
    title: "Everest: The Other Side",
    genre: "Adventure / Documentary",
    poster:
      "https://lumiere-a.akamaihd.net/v1/images/everestposter_b6bb4a6d.png?region=0%2C0%2C560%2C800",
  },
  {
    id: 2,
    title: "Tunnel 26",
    genre: "Horror / Thriller",
    poster: "https://showghar.com/img/tunnel-26-backdrop-f12ffaf1.jpg",
  },
  {
    id: 3,
    title: "Maatrubhumi",
    genre: "Action / Drama",
    poster: "https://showghar.com/img/maatrubhumi-banner-srf31pgx.jpg",
  },
  {
    id: 4,
    title: "Sindure Jatra",
    genre: "Drama",
    poster: "https://showghar.com/img/sindure-jatra-banner-eq5jgdyq.jpg",
  },
];

const upcomingMovies = [
  {
    id: 13,
    title: "Dune: Part Three",
    genre: "Sci-Fi / Adventure",
    poster: "https://showghar.com/img/dune-part-three-banner-decxhbk9.jpg",
  },
  {
    id: 14,
    title: "Avengers: Doomsday",
    genre: "Action / Sci-Fi",
    poster: "https://showghar.com/img/avengers-doomsday-poster-0gdwjefv.jpg",
  },
];

const locations = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Pokhara",
  "Biratnagar",
  "Janakpur",
];

function Home() {
  return (
    <main>
        <BookingBar />

      <HeroSlider />

      <section className="movie-section">
        <div className="section-heading">
          <div>
            <span className="section-label">ON THE BIG SCREEN</span>
            <h2>Now Showing</h2>
          </div>

          <Link to="/movies?status=now-showing" className="view-all">
            View All <ArrowRight size={17} />
          </Link>
        </div>

        <div className="movie-grid">
          {movies.map((movie) => (
            <Link
              to={`/movies/${movie.id}`}
              className="movie-card"
              key={movie.id}
            >
              <div className="movie-poster">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/500x750/151515/ffffff?text=FlickSpot";
                  }}
                />
                <span className="movie-status">Now Showing</span>
              </div>

              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.genre}</p>
                <span className="book-link">
                  View Details <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="upcoming-section">
        <div className="section-heading">
          <div>
            <span className="section-label">COMING TO CINEMAS</span>
            <h2>Coming Soon</h2>
          </div>

          <Link to="/movies?status=coming-soon" className="view-all">
            View All <ArrowRight size={17} />
          </Link>
        </div>

        <div className="upcoming-grid">
          {upcomingMovies.map((movie) => (
            <Link
              to={`/movies/${movie.id}`}
              className="upcoming-card"
              key={movie.id}
            >
              <div className="upcoming-poster">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/500x750/151515/ffffff?text=Coming+Soon";
                  }}
                />
                <span>COMING SOON</span>
              </div>

              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.genre}</p>
                <span className="book-link">View Details</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="location-section">
        <div className="location-heading">
          <span className="section-label">FIND YOUR CINEMA</span>
          <h2>Explore Locations</h2>
          <p>Find cinemas across Nepal.</p>
        </div>

        <div className="location-grid">
          {locations.map((location) => (
            <Link to="/cinemas" className="location-card" key={location}>
              <MapPin size={20} />
              <span>{location}</span>
              <ArrowRight size={17} />
            </Link>
          ))}
        </div>
      </section>

      <section className="booking-banner">
        <div>
          <span className="section-label">YOUR NEXT MOVIE NIGHT</span>
          <h2>Ready for the big screen?</h2>
          <p>Find a movie and reserve your favourite seats.</p>
        </div>

        <Link to="/movies" className="primary-btn">
          Explore Movies <CalendarDays size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Home;