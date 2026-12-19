import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Film,
  MapPin,
  CalendarDays,
  Ticket,
  ArrowRight,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import { getMovies } from "../../services/movieService";
import { getCinemas } from "../../services/cinemaService";
import { getShows } from "../../services/showService";
import { getBookings } from "../../services/bookingService";
import { logoutAdmin } from "../../services/adminAuthService";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    movies: 0,
    cinemas: 0,
    shows: 0,
    bookings: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [movies, cinemas, shows, bookings] = await Promise.all([
          getMovies(),
          getCinemas(),
          getShows(),
          getBookings(),
        ]);

        setStats({
          movies: movies.length,
          cinemas: cinemas.length,
          shows: shows.length,
          bookings: bookings.length,
        });
      } catch (error) {
        console.error("Dashboard data loading failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login", { replace: true });
  };

  const cards = [
    {
      title: "Total Movies",
      value: stats.movies,
      icon: Film,
      link: "/admin/movies",
    },
    {
      title: "Total Cinemas",
      value: stats.cinemas,
      icon: MapPin,
      link: "/admin/cinemas",
    },
    {
      title: "Total Shows",
      value: stats.shows,
      icon: CalendarDays,
      link: "/admin/shows",
    },
    {
      title: "Total Bookings",
      value: stats.bookings,
      icon: Ticket,
      link: "/admin/bookings",
    },
  ];

  return (
    <main className="admin-dashboard">
      <section className="admin-header">
        <div>
          <span className="section-label">FLICKSPOT MANAGEMENT</span>
          <h1>Admin Dashboard</h1>
          <p>Manage your movies, cinemas, shows and bookings.</p>
        </div>

        <div className="admin-header-actions">
          <LayoutDashboard size={35} />

          <button
            className="admin-logout-button"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </section>

      <section className="admin-stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <article className="admin-stat-card" key={card.title}>
              <div className="admin-stat-top">
                <span>{card.title}</span>
                <Icon size={23} />
              </div>

              <h2>{loading ? "..." : card.value}</h2>

              <Link to={card.link}>
                Manage {card.title.replace("Total ", "")}
                <ArrowRight size={16} />
              </Link>
            </article>
          );
        })}
      </section>

      <section className="admin-quick-actions">
        <span className="section-label">QUICK ACCESS</span>
        <h2>Management</h2>

        <div className="admin-action-grid">
          <Link to="/admin/movies">
            <Film size={22} />
            <div>
              <h3>Manage Movies</h3>
              <p>Add, edit and remove movies.</p>
            </div>
            <ArrowRight size={18} />
          </Link>

          <Link to="/admin/cinemas">
            <MapPin size={22} />
            <div>
              <h3>Manage Cinemas</h3>
              <p>Manage cinema locations.</p>
            </div>
            <ArrowRight size={18} />
          </Link>

          <Link to="/admin/shows">
            <CalendarDays size={22} />
            <div>
              <h3>Manage Shows</h3>
              <p>Create and update show schedules.</p>
            </div>
            <ArrowRight size={18} />
          </Link>

          <Link to="/admin/bookings">
            <Ticket size={22} />
            <div>
              <h3>Manage Bookings</h3>
              <p>View customer reservations.</p>
            </div>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboard;