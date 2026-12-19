import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin } from "lucide-react";
import { getMovieById } from "../../services/movieService";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMovieById(id);
        setMovie(data);
      } catch (err) {
        console.error("Failed to fetch movie:", err);
        setError("Unable to load movie details.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <main className="movie-information">
        <p>Loading movie details...</p>
      </main>
    );
  }

  if (error || !movie) {
    return (
      <main className="movie-information">
        <h2>{error || "Movie not found"}</h2>
        <Link to="/movies" className="primary-btn">
          Browse Movies
        </Link>
      </main>
    );
  }

  const poster = movie.poster;
  const cover = movie.cover || movie.poster;
  const language = movie.language || "Not announced";

  const releaseDate = movie.releaseDate
    ? new Date(movie.releaseDate).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not announced";

  const duration = movie.duration
    ? `${movie.duration} minutes`
    : "Not announced";

  return (
    <main className="movie-details-page">
      <section
        className="movie-details-hero"
        style={{
          backgroundImage: `url("${cover}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="movie-details-overlay">
          <div className="movie-details-poster">
            <img
              src={poster}
              alt={movie.title}
              onError={(e) => {
                e.currentTarget.src =
                  `https://placehold.co/500x750/151515/ffffff?text=${encodeURIComponent(movie.title)}`;
              }}
            />
          </div>

          <div className="movie-details-content">
            <span className="section-label">{movie.status}</span>

            <h1>{movie.title}</h1>

            <div className="movie-meta">
              <span>{movie.genre}</span>
              <span>{language}</span>
            </div>

            <p>
              {movie.description ||
                `Explore ${movie.title} at FlickSpot. More movie information will be added when available.`}
            </p>

            {movie.status === "Now Showing" && (
              <Link to="/cinemas" className="primary-btn">
                Book Tickets
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="movie-information">
        <span className="section-label">MOVIE INFORMATION</span>
        <h2>About the Movie</h2>

        <div className="movie-information-grid">
          <div className="movie-information-item">
            <span>Genre</span>
            <strong>{movie.genre}</strong>
          </div>

          <div className="movie-information-item">
            <span>Language</span>
            <strong>{language}</strong>
          </div>

          <div className="movie-information-item">
            <span>Duration</span>
            <strong>{duration}</strong>
          </div>

          <div className="movie-information-item">
            <span>Release Date</span>
            <strong>{releaseDate}</strong>
          </div>
        </div>

        <div className="movie-cast">
          <h2>Find a Cinema</h2>

          <p style={{ color: "#999", marginBottom: "20px" }}>
            Check available cinemas and booking information.
          </p>

          <Link to="/cinemas" className="primary-btn">
            <MapPin size={16} />
            Explore Cinemas
          </Link>
        </div>

        <div style={{ marginTop: "40px" }}>
          <Link to="/movies" className="secondary-btn">
            <ArrowLeft size={16} />
            Back to Movies
          </Link>
        </div>
      </section>
    </main>
  );
}

export default MovieDetails;