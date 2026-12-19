import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Pencil, Trash2, X, Upload } from "lucide-react";

import {
  getCinemas,
  addCinema,
  updateCinema,
  deleteCinema,
} from "../../services/cinemaService";

import { uploadImage } from "../../services/uploadService";

function AdminCinemas() {
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const initialForm = {
    name: "",
    city: "",
    address: "",
    image: "",
    facilities: "",
    status: "Active",
  };

  const [form, setForm] = useState(initialForm);

  const fetchCinemas = async () => {
    try {
      setLoading(true);
      const data = await getCinemas();
      setCinemas(data);
    } catch (err) {
      setError("Could not load cinemas.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCinemas();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm(initialForm);
    setImageFile(null);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const handleEdit = (cinema) => {
    setForm({
      name: cinema.name || "",
      city: cinema.city || "",
      address: cinema.address || "",
      image: cinema.image || "",
      facilities: Array.isArray(cinema.facilities)
        ? cinema.facilities.join(", ")
        : "",
      status: cinema.status || "Active",
    });

    setImageFile(null);
    setEditingId(cinema._id);
    setShowForm(true);
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      let imageUrl = form.image;

      if (imageFile) {
        const uploadedImage = await uploadImage(imageFile);
        imageUrl = uploadedImage.imageUrl;
      }

      const cinemaData = {
        ...form,
        image: imageUrl,
        facilities: form.facilities
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await updateCinema(editingId, cinemaData);
      } else {
        await addCinema(cinemaData);
      }

      resetForm();
      await fetchCinemas();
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
      "Are you sure you want to delete this cinema?"
    );

    if (!confirmed) return;

    try {
      await deleteCinema(id);
      await fetchCinemas();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete this cinema."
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

          <h1>Cinema Management</h1>
          <p>Add, edit and manage cinema locations.</p>
        </div>

        <button
          className="admin-primary-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Cinema
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      {showForm && (
        <section className="admin-form-card">
          <div className="admin-form-heading">
            <h2>{editingId ? "Edit Cinema" : "Add New Cinema"}</h2>

            <button onClick={resetForm} className="admin-close-button">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-grid">
              <label>
                Cinema / Venue Name *
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Civil Mall"
                />
              </label>

              <label>
                City *
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Kathmandu"
                />
              </label>

              <label className="admin-full-width">
                Address *
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  required
                  placeholder="Enter cinema address"
                />
              </label>

              <label className="admin-full-width">
                Facilities
                <input
                  name="facilities"
                  value={form.facilities}
                  onChange={handleChange}
                  placeholder="Parking, Food Court, 3D (separate with commas)"
                />
              </label>

              <label>
                Cinema Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </label>

              <label>
                Cinema Image
                <div className="admin-upload-box">
                  <Upload size={20} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files[0])}
                  />
                  <small>
                    {imageFile?.name || "Choose cinema image"}
                  </small>
                </div>

                {form.image && !imageFile && (
                  <img
                    src={form.image}
                    alt="Cinema"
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
                  ? "Update Cinema"
                  : "Save Cinema"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="admin-table-card">
        <h2>All Cinemas ({cinemas.length})</h2>

        {loading ? (
          <p>Loading cinemas...</p>
        ) : cinemas.length === 0 ? (
          <p>No cinemas found.</p>
        ) : (
          <div className="admin-movie-list">
            {cinemas.map((cinema) => (
              <article className="admin-movie-item" key={cinema._id}>
                <img
                  src={
                    cinema.image ||
                    "https://placehold.co/120x90?text=Cinema"
                  }
                  alt={cinema.name}
                />

                <div className="admin-movie-info">
                  <h3>{cinema.name}</h3>
                  <p>
                    {cinema.city} · {cinema.address}
                  </p>
                  <span className="admin-movie-status">
                    {cinema.status}
                  </span>
                </div>

                <div className="admin-movie-actions">
                  <button onClick={() => handleEdit(cinema)} title="Edit">
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => handleDelete(cinema._id)}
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

export default AdminCinemas;