import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  MapPin,
  ArrowRight,
  Film,
  CalendarDays,
  Clock,
  Armchair,
} from "lucide-react";
import { getCinemas } from "../../services/cinemaService";

const fallbackImages = {
  "Civil Mall":
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900",
  "Chhaya Center":
    "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=900",
  "Labim Mall":
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=900",
  Bhaktapur:
    "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=900",
};

const fallbackDescriptions = {
  "Civil Mall":
    "Enjoy the latest movie releases in the heart of Kathmandu.",
  "Chhaya Center":
    "Experience your favourite movies in a modern cinema setting.",
  "Labim Mall":
    "Discover the latest releases and enjoy movies in Lalitpur.",
  Bhaktapur:
    "Find your next movie and enjoy a great cinema experience.",
};

function Cinemas() {
  const [searchParams] = useSearchParams();

  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cinema = searchParams.get("cinema") || "";
  const movie = searchParams.get("movie") || "";
  const date = searchParams.get("date") || "";
  const time = searchParams.get("time") || "";

  const hasBooking = Boolean(cinema && movie && date && time);

  useEffect(() => {
    const fetchCinemas = async () => {
      try {
        setLoading(true);

        const data = await getCinemas();

        setCinemas(
          data.filter((item) => item.status !== "Inactive")
        );

        setError("");
      } catch (err) {
        console.error("Failed to fetch cinemas:", err);
        setError("Unable to load cinemas. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCinemas();
  }, []);

  const formattedDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const bookingParams = new URLSearchParams({
    cinema,
    movie,
    date,
    time,
  }).toString();

  return (
    <main className="cinemas-page">
      <section className="page-header">
        <span className="section-label">FLICKSPOT LOCATIONS</span>
        <h1>Find Your Cinema</h1>
        <p>Choose a cinema location for your movie experience.</p>
      </section>

      {hasBooking && (
        <section className="booking-summary">
          <span className="section-label">YOUR BOOKING</span>
          <h2>Booking Details</h2>

          <div className="booking-summary-grid">
            <div>
              <Film size={19} />
              <span>Movie</span>
              <strong>{movie}</strong>
            </div>

            <div>
              <MapPin size={19} />
              <span>Cinema</span>
              <strong>{cinema}</strong>
            </div>

            <div>
              <CalendarDays size={19} />
              <span>Date</span>
              <strong>{formattedDate}</strong>
            </div>

            <div>
              <Clock size={19} />
              <span>Showtime</span>
              <strong>{time}</strong>
            </div>
          </div>

          <p className="booking-summary-note">
            Continue to select your preferred seats.
          </p>

          <Link
            to={`/seats?${bookingParams}`}
            className="primary-btn"
          >
            <Armchair size={18} />
            Select Seats
            <ArrowRight size={17} />
          </Link>
        </section>
      )}

      {loading ? (
        <p className="no-movies">Loading cinemas...</p>
      ) : error ? (
        <p className="no-movies">{error}</p>
      ) : cinemas.length === 0 ? (
        <p className="no-movies">No cinemas available.</p>
      ) : (
        <section className="cinemas-grid">
          {cinemas.map((item) => (
            <article className="cinema-card" key={item._id}>
              <div className="cinema-image">
                <img
                  src={item.image || fallbackImages[item.name] || fallbackImages["Civil Mall"]}
                  alt={item.name}
                />
              </div>

              <div className="cinema-info">
                <span className="cinema-location">
                  <MapPin size={15} />
                  {item.address || item.city}
                </span>

                <h2>{item.name}</h2>

                <p>
                  {fallbackDescriptions[item.name] ||
                    `Enjoy the latest movies at ${item.name}.`}
                </p>

                {hasBooking ? (
                  <Link
                    to={`/seats?${new URLSearchParams({
                      cinema: item.name,
                      movie,
                      date,
                      time,
                    }).toString()}`}
                    className="cinema-link"
                  >
                    Select Seats <ArrowRight size={17} />
                  </Link>
                ) : (
                  <Link to="/movies" className="cinema-link">
                    Explore Movies <ArrowRight size={17} />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default Cinemas;