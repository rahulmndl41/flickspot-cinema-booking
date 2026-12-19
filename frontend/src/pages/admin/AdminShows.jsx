import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Pencil, Trash2, X } from "lucide-react";

import { getShows, addShow, updateShow, deleteShow } from "../../services/showService";
import { getMovies } from "../../services/movieService";
import { getCinemas } from "../../services/cinemaService";

function AdminShows() {
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const initialForm = {
    movie: "",
    cinema: "",
    showDate: "",
    showTime: "10:00 AM",
    ticketPrice: 350,
    totalSeats: 40,
    status: "Active",
  };

  const [form, setForm] = useState(initialForm);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [showData, movieData, cinemaData] = await Promise.all([
        getShows(),
        getMovies(),
        getCinemas(),
      ]);

      setShows(showData);
      setMovies(movieData);
      setCinemas(cinemaData);
    } catch (err) {
      setError("Could not load management data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const handleEdit = (show) => {
    setForm({
      movie: show.movie?._id || "",
      cinema: show.cinema?._id || "",
      showDate: show.showDate
        ? new Date(show.showDate).toISOString().split("T")[0]
        : "",
      showTime: show.showTime || "10:00 AM",
      ticketPrice: show.ticketPrice || 350,
      totalSeats: show.totalSeats || 40,
      status: show.status || "Active",
    });

    setEditingId(show._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const data = {
        ...form,
        ticketPrice: Number(form.ticketPrice),
        totalSeats: Number(form.totalSeats),
      };

      if (editingId) {
        await updateShow(editingId, data);
      } else {
        await addShow(data);
      }

      resetForm();
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save show.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this show?")) return;

    try {
      await deleteShow(id);
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete show.");
    }
  };

  return (
    <main className="admin-management">
      <div className="admin-management-header">
        <div>
          <Link to="/admin" className="admin-back-link">
            <ArrowLeft size={17} /> Dashboard
          </Link>
          <h1>Show Management</h1>
          <p>Create and manage movie schedules.</p>
        </div>

        <button
          className="admin-primary-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Show
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      {showForm && (
        <section className="admin-form-card">
          <div className="admin-form-heading">
            <h2>{editingId ? "Edit Show" : "Add New Show"}</h2>
            <button className="admin-close-button" onClick={resetForm}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-grid">
              <label>
                Movie *
                <select name="movie" value={form.movie} onChange={handleChange} required>
                  <option value="">Select movie</option>
                  {movies.map((movie) => (
                    <option key={movie._id} value={movie._id}>
                      {movie.title}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Cinema *
                <select name="cinema" value={form.cinema} onChange={handleChange} required>
                  <option value="">Select cinema</option>
                  {cinemas.map((cinema) => (
                    <option key={cinema._id} value={cinema._id}>
                      {cinema.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Show Date *
                <input
                  type="date"
                  name="showDate"
                  value={form.showDate}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Show Time *
                <select name="showTime" value={form.showTime} onChange={handleChange}>
                  <option>10:00 AM</option>
                  <option>1:30 PM</option>
                  <option>5:00 PM</option>
                  <option>8:30 PM</option>
                </select>
              </label>

              <label>
                Ticket Price (NPR) *
                <input
                  type="number"
                  name="ticketPrice"
                  min="1"
                  value={form.ticketPrice}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Total Seats *
                <input
                  type="number"
                  name="totalSeats"
                  min="1"
                  value={form.totalSeats}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Status
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="Active">Active</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </label>
            </div>

            <div className="admin-form-actions">
              <button type="button" className="admin-secondary-button" onClick={resetForm}>
                Cancel
              </button>
              <button type="submit" className="admin-primary-button" disabled={saving}>
                {saving ? "Saving..." : editingId ? "Update Show" : "Save Show"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="admin-table-card">
        <h2>All Shows ({shows.length})</h2>

        {loading ? (
          <p>Loading shows...</p>
        ) : (
          <div className="admin-movie-list">
            {shows.map((show) => (
              <article className="admin-movie-item" key={show._id}>
                <div className="admin-movie-info">
                  <h3>{show.movie?.title || "Unknown Movie"}</h3>
                  <p>{show.cinema?.name || "Unknown Cinema"}</p>
                  <p>
                    {show.showDate
                      ? new Date(show.showDate).toLocaleDateString()
                      : "No date"}{" "}
                    · {show.showTime} · NPR {show.ticketPrice}
                  </p>
                  <span className="admin-movie-status">{show.status}</span>
                </div>

                <div className="admin-movie-actions">
                  <button onClick={() => handleEdit(show)} title="Edit">
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(show._id)}
                    className="admin-delete-button"
                    title="Delete"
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

export default AdminShows;