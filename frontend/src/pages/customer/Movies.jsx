import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { getMovies } from "../../services/movieService";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const data = await getMovies();
        setMovies(data);
        setError("");
      } catch (err) {
        console.error("Failed to fetch movies:", err);
        setError("Unable to load movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesFilter =
      activeFilter === "All" || movie.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const nowShowingMovies = filteredMovies.filter(
    (movie) => movie.status === "Now Showing"
  );

  const comingSoonMovies = filteredMovies.filter(
    (movie) => movie.status === "Coming Soon"
  );

  if (loading) {
    return (
      <main className="movies-page">
        <p className="no-movies">Loading movies...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="movies-page">
        <p className="no-movies">{error}</p>
      </main>
    );
  }

  return (
    <main className="movies-page">
      <section className="movies-heading">
        <span className="section-label">EXPLORE FLICKSPOT</span>
        <h1>All Movies</h1>
        <p>Find your next movie and enjoy the experience.</p>
      </section>

      <section className="movies-controls">
        <div className="movies-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="movies-filters">
          {["All", "Now Showing", "Coming Soon"].map((filter) => (
            <button
              type="button"
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* NOW SHOWING */}
      {(activeFilter === "All" || activeFilter === "Now Showing") && (
        <section className="movie-section">
          <div className="section-heading">
            <div>
              <span className="section-label">ON THE BIG SCREEN</span>
              <h2>Now Showing</h2>
            </div>
          </div>

          {nowShowingMovies.length > 0 ? (
            <div className="movie-grid">
              {nowShowingMovies.map((movie) => (
                <Link
                  to={`/movies/${movie._id}`}
                  className="movie-card"
                  key={movie._id}
                >
                  <div className="movie-poster">
                    <img src={movie.poster} alt={movie.title} />

                    <span className="movie-status">NOW SHOWING</span>
                  </div>

                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie.genre}</p>

                    <span className="book-link">
                      View Details <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="no-movies">No movies found.</p>
          )}
        </section>
      )}

      {/* COMING SOON */}
      {(activeFilter === "All" || activeFilter === "Coming Soon") && (
        <section className="upcoming-section">
          <div className="section-heading">
            <div>
              <span className="section-label">COMING TO CINEMAS</span>
              <h2>Coming Soon</h2>
            </div>
          </div>

          {comingSoonMovies.length > 0 ? (
            <div className="upcoming-grid">
              {comingSoonMovies.map((movie) => (
                <Link
                  to={`/movies/${movie._id}`}
                  className="upcoming-card"
                  key={movie._id}
                >
                  <div className="upcoming-poster">
                    <img src={movie.poster} alt={movie.title} />

                    <span className="movie-status coming-soon">
                      COMING SOON
                    </span>
                  </div>

                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie.genre}</p>

                    <span className="book-link">
                      View Details <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="no-movies">No upcoming movies found.</p>
          )}
        </section>
      )}
    </main>
  );
}

export default Movies;