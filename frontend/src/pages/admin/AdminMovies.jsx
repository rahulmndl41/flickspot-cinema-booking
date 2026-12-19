import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Pencil, Trash2, X, Upload } from "lucide-react";

import {
  getMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} from "../../services/movieService";

import { uploadImage } from "../../services/uploadService";

function AdminMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const initialForm = {
    title: "",
    description: "",
    genre: "",
    language: "",
    duration: "",
    releaseDate: "",
    trailer: "",
    status: "Now Showing",
    poster: "",
    cover: "",
  };

  const [form, setForm] = useState(initialForm);
  const [posterFile, setPosterFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const data = await getMovies();
      setMovies(data);
    } catch (err) {
      setError("Could not load movies.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm(initialForm);
    setPosterFile(null);
    setCoverFile(null);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const handleEdit = (movie) => {
    setForm({
      title: movie.title || "",
      description: movie.description || "",
      genre: movie.genre || "",
      language: movie.language || "",
      duration: movie.duration || "",
      releaseDate: movie.releaseDate
        ? new Date(movie.releaseDate).toISOString().split("T")[0]
        : "",
      trailer: movie.trailer || "",
      status: movie.status || "Now Showing",
      poster: movie.poster || "",
      cover: movie.cover || "",
    });

    setPosterFile(null);
    setCoverFile(null);
    setEditingId(movie._id);
    setShowForm(true);
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      let posterUrl = form.poster;
      let coverUrl = form.cover;

      if (posterFile) {
        const uploadedPoster = await uploadImage(posterFile);
        posterUrl = uploadedPoster.imageUrl;
      }

      if (coverFile) {
        const uploadedCover = await uploadImage(coverFile);
        coverUrl = uploadedCover.imageUrl;
      }

      const movieData = {
        ...form,
        poster: posterUrl,
        cover: coverUrl,
        duration: form.duration ? Number(form.duration) : undefined,
      };

      if (editingId) {
        await updateMovie(editingId, movieData);
      } else {
        await addMovie(movieData);
      }

      resetForm();
      await fetchMovies();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this movie?"
    );

    if (!confirmed) return;

    try {
      await deleteMovie(id);
      await fetchMovies();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete this movie."
      );
    }
  };

  return (
    <main className="admin-management">
      <div className="admin-management-header">
        <div>
          <Link to="/admin" className="admin-back-link">
            <ArrowLeft size={17} /> Dashboard
          </Link>

          <h1>Movie Management</h1>
          <p>Add, edit and manage movies on FlickSpot.</p>
        </div>

        <button
          className="admin-primary-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Movie
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      {showForm && (
        <section className="admin-form-card">
          <div className="admin-form-heading">
            <h2>{editingId ? "Edit Movie" : "Add New Movie"}</h2>

            <button onClick={resetForm} className="admin-close-button">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-grid">
              <label>
                Movie Title *
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  placeholder="Enter movie title"
                />
              </label>

              <label>
                Genre
                <input
                  name="genre"
                  value={form.genre}
                  onChange={handleChange}
                  placeholder="Action, Drama, Comedy"
                />
              </label>

              <label>
                Language
                <input
                  name="language"
                  value={form.language}
                  onChange={handleChange}
                  placeholder="Nepali, English, Hindi"
                />
              </label>

              <label>
                Duration (minutes)
                <input
                  type="number"
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  min="1"
                  placeholder="120"
                />
              </label>

              <label>
                Release Date
                <input
                  type="date"
                  name="releaseDate"
                  value={form.releaseDate}
                  onChange={handleChange}
                />
              </label>

              <label>
                Movie Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Now Showing">Now Showing</option>
                  <option value="Coming Soon">Coming Soon</option>
                </select>
              </label>

              <label className="admin-full-width">
                YouTube Trailer URL
                <input
                  type="url"
                  name="trailer"
                  value={form.trailer}
                  onChange={handleChange}
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </label>

              <label className="admin-full-width">
                Description
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter movie description"
                />
              </label>

              <label>
                <span>Movie Poster *</span>
                <div className="admin-upload-box">
                  <Upload size={20} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPosterFile(e.target.files[0])}
                    required={!form.poster}
                  />
                  <small>
                    {posterFile?.name || (form.poster ? "Existing poster selected" : "Choose poster image")}
                  </small>
                </div>
                {form.poster && !posterFile && (
                  <img
                    src={form.poster}
                    alt="Current poster"
                    className="admin-image-preview"
                  />
                )}
              </label>

              <label>
                <span>Wide Banner Image</span>
                <div className="admin-upload-box">
                  <Upload size={20} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setCoverFile(e.target.files[0])}
                  />
                  <small>
                    {coverFile?.name || "Choose banner image"}
                  </small>
                </div>
                {form.cover && !coverFile && (
                  <img
                    src={form.cover}
                    alt="Current banner"
                    className="admin-image-preview admin-banner-preview"
                  />
                )}
              </label>
            </div>

            <div className="admin-form-actions">
              <button
                type="button"
                className="admin-secondary-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="admin-primary-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Movie"
                  : "Save Movie"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="admin-table-card">
        <h2>All Movies ({movies.length})</h2>

        {loading ? (
          <p>Loading movies...</p>
        ) : movies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          <div className="admin-movie-list">
            {movies.map((movie) => (
              <article className="admin-movie-item" key={movie._id}>
                <img
                  src={movie.poster || "https://placehold.co/100x140?text=Movie"}
                  alt={movie.title}
                />

                <div className="admin-movie-info">
                  <h3>{movie.title}</h3>
                  <p>{movie.genre || "Genre not specified"}</p>
                  <span className="admin-movie-status">
                    {movie.status}
                  </span>
                </div>

                <div className="admin-movie-actions">
                  <button onClick={() => handleEdit(movie)} title="Edit">
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => handleDelete(movie._id)}
                    title="Delete"
                    className="admin-delete-button"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminMovies;