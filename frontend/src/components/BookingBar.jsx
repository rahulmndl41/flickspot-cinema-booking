import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Film,
  CalendarDays,
  Clock,
  ArrowRight,
} from "lucide-react";

const cinemas = [
  "Civil Mall",
  "Chhaya Center",
  "Labim Mall",
  "Bhaktapur",
];

const movies = [
  "Everest: The Other Side",
  "Tunnel 26",
  "Maatrubhumi",
  "Sindure Jatra",
  "Eetha",
  "36 Ko Aankada",
  "Yeh Prem Mol Liya",
  "Godzilla Minus Zero",
  "Batulo Jun",
  "Ramayana",
  "Baa: Ek Yoddha",
];

function BookingBar() {
  const navigate = useNavigate();

  const [cinema, setCinema] = useState("");
  const [movie, setMovie] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const today = (() => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60000)
      .toISOString()
      .split("T")[0];
  })();

  const handleBooking = (e) => {
    e.preventDefault();

    if (!cinema || !movie || !date || !time) {
      alert("Please select all booking details.");
      return;
    }

    if (date < today) {
      alert("Please select a valid date.");
      return;
    }

    const params = new URLSearchParams({
      cinema,
      movie,
      date,
      time,
    });

    navigate(`/cinemas?${params.toString()}`);
  };

  return (
    <form className="booking-bar" onSubmit={handleBooking}>
      {/* Cinema */}
      <div className="booking-field">
        <MapPin size={19} />

        <select
          value={cinema}
          onChange={(e) => setCinema(e.target.value)}
          required
        >
          <option value="">Select Cinema</option>

          {cinemas.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Movie */}
      <div className="booking-field">
        <Film size={19} />

        <select
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
          required
        >
          <option value="">Select Movie</option>

          {movies.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Date */}
      <div className="booking-field">
        <CalendarDays size={19} />

        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      {/* Showtime */}
      <div className="booking-field">
        <Clock size={19} />

        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        >
          <option value="">Select Time</option>
          <option value="10:00 AM">10:00 AM</option>
          <option value="1:00 PM">1:00 PM</option>
          <option value="4:00 PM">4:00 PM</option>
          <option value="7:00 PM">7:00 PM</option>
          <option value="9:30 PM">9:30 PM</option>
        </select>
      </div>

      <button type="submit" className="booking-submit">
        Book Now <ArrowRight size={17} />
      </button>
    </form>
  );
}

export default BookingBar;