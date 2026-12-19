import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { MapPin, UserRound, Menu, ChevronDown } from "lucide-react";

function Navbar() {
  const [location, setLocation] = useState("Kathmandu");

  const locations = [
    "Kathmandu",
    "Lalitpur",
    "Bhaktapur",
    "Pokhara",
    "Biratnagar",
    "Janakpur",
  ];

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        FLICK<span>SPOT</span>
        <small>Your Movie. Your Moment.</small>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/movies?status=now-showing">
          Now Showing
        </NavLink>
        <NavLink to="/movies?status=coming-soon">
          Coming Soon
        </NavLink>
        <NavLink to="/cinemas">Cinemas</NavLink>
      </nav>

      <div className="nav-actions">
        <div className="location-selector">
          <MapPin size={16} />

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            {locations.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <ChevronDown size={14} />
        </div>

        <Link to="/login" className="login-btn">
          <UserRound size={17} />
          Sign In
        </Link>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={23} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;