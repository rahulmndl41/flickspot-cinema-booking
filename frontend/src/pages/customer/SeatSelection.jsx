import { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Armchair, Ticket } from "lucide-react";
import { getShows } from "../../services/showService";

const rows = ["A", "B", "C", "D", "E"];
const seatsPerRow = 8;

function SeatSelection() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const cinema = searchParams.get("cinema") || "";
  const movie = searchParams.get("movie") || "";
  const date = searchParams.get("date") || "";
  const time = searchParams.get("time") || "";

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const ticketPrice = show?.ticketPrice || 350;
  const unavailableSeats = show?.bookedSeats || [];

  const totalPrice = selectedSeats.length * ticketPrice;

  const formattedDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const hasBooking = Boolean(cinema && movie && date && time);

  useEffect(() => {
    const fetchShow = async () => {
      try {
        setLoading(true);
        setError("");
        setShow(null);
        setSelectedSeats([]);

        const shows = await getShows();

        const matchedShow = shows.find((item) => {
          const showDate = item.showDate
            ? new Date(item.showDate).toISOString().slice(0, 10)
            : "";

          return (
            item.movie?.title === movie &&
            item.cinema?.name === cinema &&
            showDate === date &&
            item.showTime === time &&
            item.status === "Active"
          );
        });

        if (!matchedShow) {
          setError(
            "No show is available for these booking details. Please select another date or showtime."
          );
          return;
        }

        setShow(matchedShow);
      } catch (err) {
        console.error("Failed to fetch show:", err);
        setError("Unable to load show information. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (hasBooking) {
      fetchShow();
    } else {
      setLoading(false);
    }
  }, [cinema, movie, date, time, hasBooking]);

  const toggleSeat = (seat) => {
    if (unavailableSeats.includes(seat)) return;

    setSelectedSeats((previous) =>
      previous.includes(seat)
        ? previous.filter((item) => item !== seat)
        : [...previous, seat]
    );
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0 || !show) return;

    const params = new URLSearchParams();

    params.set("showId", show._id);
    params.set("cinema", cinema);
    params.set("movie", movie);
    params.set("date", date);
    params.set("time", time);
    params.set("seats", selectedSeats.join(","));

    navigate(`/checkout?${params.toString()}`);
  };

  if (!hasBooking) {
    return (
      <main className="seat-page">
        <h2>Booking details not found</h2>
        <Link to="/" className="primary-btn">
          Back to Home
        </Link>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="seat-page">
        <p>Loading available seats...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="seat-page">
        <h2>Show Unavailable</h2>
        <p>{error}</p>
        <Link to="/cinemas" className="primary-btn">
          Back to Cinemas
        </Link>
      </main>
    );
  }

  return (
    <main className="seat-page">
      <div className="seat-heading">
        <span className="section-label">FLICKSPOT BOOKING</span>
        <h1>Select Your Seats</h1>
        <p>Choose your preferred seats for the movie.</p>
      </div>

      <section className="seat-movie-info">
        <div>
          <span>Movie</span>
          <strong>{movie}</strong>
        </div>

        <div>
          <span>Cinema</span>
          <strong>{cinema}</strong>
        </div>

        <div>
          <span>Date</span>
          <strong>{formattedDate}</strong>
        </div>

        <div>
          <span>Showtime</span>
          <strong>{time}</strong>
        </div>
      </section>

      <section className="seat-selection-container">
        <div className="screen-container">
          <div className="screen"></div>
          <span>SCREEN</span>
        </div>

        <div className="seat-legend">
          <div>
            <span className="legend-seat available"></span>
            Available
          </div>

          <div>
            <span className="legend-seat selected"></span>
            Selected
          </div>

          <div>
            <span className="legend-seat unavailable"></span>
            Occupied
          </div>
        </div>

        <div className="seat-layout">
          {rows.map((row) => (
            <div className="seat-row" key={row}>
              <span className="row-label">{row}</span>

              {Array.from({ length: seatsPerRow }, (_, index) => {
                const seat = `${row}${index + 1}`;
                const isUnavailable = unavailableSeats.includes(seat);
                const isSelected = selectedSeats.includes(seat);

                return (
                  <button
                    type="button"
                    key={seat}
                    className={`seat ${
                      isUnavailable
                        ? "occupied"
                        : isSelected
                        ? "selected"
                        : "available"
                    }`}
                    disabled={isUnavailable}
                    onClick={() => toggleSeat(seat)}
                    aria-label={`Seat ${seat}`}
                  >
                    <Armchair size={18} />
                  </button>
                );
              })}

              <span className="row-label">{row}</span>
            </div>
          ))}
        </div>

        <div className="seat-summary">
          <div>
            <span>Selected Seats ({selectedSeats.length})</span>
            <strong>
              {selectedSeats.length > 0
                ? selectedSeats.join(", ")
                : "No seats selected"}
            </strong>
          </div>

          <div>
            <span>Price Per Ticket</span>
            <strong>Rs. {ticketPrice}</strong>
          </div>

          <div>
            <span>Total Amount</span>
            <strong className="total-price">
              Rs. {totalPrice.toLocaleString("en-IN")}
            </strong>
          </div>

          <button
            type="button"
            className="seat-continue-btn"
            disabled={selectedSeats.length === 0}
            onClick={handleContinue}
          >
            <Ticket size={18} />
            Continue to Checkout
          </button>
        </div>
      </section>

      <Link to="/cinemas" className="seat-back-link">
        <ArrowLeft size={16} />
        Back to Cinemas
      </Link>
    </main>
  );
}

export default SeatSelection;