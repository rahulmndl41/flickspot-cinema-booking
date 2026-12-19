import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Ticket,
  MapPin,
  CalendarDays,
  Clock,
  CheckCircle,
  Wallet,
} from "lucide-react";

import { getShowById } from "../../services/showService";
import { createBooking } from "../../services/bookingService";

function Checkout() {
  const [searchParams] = useSearchParams();

  const showId = searchParams.get("showId") || "";
  const cinema = searchParams.get("cinema") || "";
  const movie = searchParams.get("movie") || "";
  const date = searchParams.get("date") || "";
  const time = searchParams.get("time") || "";

  const seats = (searchParams.get("seats") || "")
    .split(",")
    .filter(Boolean);

  const [paymentMethod, setPaymentMethod] = useState("eSewa");

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [booking, setBooking] = useState(null);

  const ticketPrice = show?.ticketPrice || 350;
  const total = seats.length * ticketPrice;

  const formattedDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not selected";

  const validBooking = Boolean(
    showId && cinema && movie && date && time && seats.length > 0
  );

  useEffect(() => {
    const fetchShow = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getShowById(showId);
        setShow(data);
      } catch (err) {
        console.error("Failed to fetch show:", err);
        setError("Unable to load show details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (showId) {
      fetchShow();
    } else {
      setLoading(false);
      setError("Show information is missing. Please select your seats again.");
    }
  }, [showId]);

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim()) {
      setError("Please complete all customer details.");
      return;
    }

    if (!show) {
      setError("Show information is unavailable.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const bookingData = {
        showId: show._id,
        movie: show.movie?._id || show.movie,
        cinema: show.cinema?._id || show.cinema,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        seats,
        totalAmount: total,
        paymentMethod,
      };

      const result = await createBooking(bookingData);

      setBooking(result);
      setConfirmed(true);
    } catch (err) {
      console.error("Booking failed:", err);

      setError(
        err.response?.data?.message ||
          "Booking failed. Please check seat availability and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!validBooking) {
    return (
      <main className="checkout-page">
        <h1>Complete Your Booking</h1>
        <p>Booking details are missing. Please select your seats first.</p>

        <Link to="/" className="primary-btn">
          Back to Home
        </Link>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="checkout-page">
        <p>Loading checkout details...</p>
      </main>
    );
  }

  if (error && !show) {
    return (
      <main className="checkout-page">
        <h1>Unable to Load Checkout</h1>
        <p>{error}</p>

        <Link to="/" className="primary-btn">
          Back to Home
        </Link>
      </main>
    );
  }

  if (confirmed) {
    return (
      <main className="checkout-page">
        <section className="payment-success">
          <CheckCircle size={60} />

          <h1>Booking Submitted!</h1>

          <p>
            Your booking has been saved successfully.
          </p>

          <div className="success-details">
            <p>
              <strong>Booking ID:</strong> {booking?._id || "Saved"}
            </p>
            <p><strong>Movie:</strong> {movie}</p>
            <p><strong>Cinema:</strong> {cinema}</p>
            <p><strong>Date:</strong> {formattedDate}</p>
            <p><strong>Time:</strong> {time}</p>
            <p><strong>Seats:</strong> {seats.join(", ")}</p>
            <p><strong>Name:</strong> {customerName}</p>
            <p><strong>Payment:</strong> {paymentMethod}</p>
            <p>
              <strong>Total:</strong> Rs. {total.toLocaleString("en-IN")}
            </p>
            <p>
              <strong>Payment Status:</strong>{" "}
              {booking?.paymentStatus || "Pending"}
            </p>
          </div>

          <p>
            Online payment processing is not connected yet. No online payment
            has been taken.
          </p>

          <Link to="/" className="primary-btn">
            Back to Home
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-heading">
        <span className="section-label">FLICKSPOT BOOKING</span>
        <h1>Checkout</h1>
        <p>Review your booking and complete your details.</p>
      </div>

      <div className="checkout-layout">
        <section className="checkout-summary">
          <h2>Booking Summary</h2>

          <div className="checkout-movie">
            <div className="checkout-movie-icon">
              <Ticket size={28} />
            </div>

            <div>
              <h3>{movie}</h3>
              <span>Movie Ticket</span>
            </div>
          </div>

          <div className="checkout-details">
            <div>
              <MapPin size={18} />
              <div>
                <span>Cinema</span>
                <strong>{cinema}</strong>
              </div>
            </div>

            <div>
              <CalendarDays size={18} />
              <div>
                <span>Date</span>
                <strong>{formattedDate}</strong>
              </div>
            </div>

            <div>
              <Clock size={18} />
              <div>
                <span>Showtime</span>
                <strong>{time}</strong>
              </div>
            </div>
          </div>

          <div className="checkout-seats">
            <span>Selected Seats</span>

            <div className="checkout-seat-list">
              {seats.map((seat) => (
                <span key={seat}>{seat}</span>
              ))}
            </div>
          </div>

          <div className="checkout-price">
            <div>
              <span>Price per ticket</span>
              <strong>Rs. {ticketPrice}</strong>
            </div>

            <div>
              <span>Number of tickets</span>
              <strong>{seats.length}</strong>
            </div>

            <div className="checkout-total">
              <span>Total Amount</span>
              <strong>Rs. {total.toLocaleString("en-IN")}</strong>
            </div>
          </div>
        </section>

        <section className="checkout-payment">
          <h2>Customer Details</h2>

          <form onSubmit={handleBooking}>
            <div className="checkout-customer-details">
              <label htmlFor="customerName">Full Name</label>
              <input
                id="customerName"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your full name"
                required
              />

              <label htmlFor="customerEmail">Email Address</label>
              <input
                id="customerEmail"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />

              <label htmlFor="customerPhone">Phone Number</label>
              <input
                id="customerPhone"
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Enter your phone number"
                required
              />
            </div>

            <h2>Choose Payment Method</h2>
            <p>Select how you want to pay.</p>

            <div className="payment-options">
              <button
                type="button"
                className={`payment-option ${
                  paymentMethod === "eSewa" ? "active" : ""
                }`}
                onClick={() => setPaymentMethod("eSewa")}
              >
                <Wallet size={24} />
                <span>eSewa</span>
                {paymentMethod === "eSewa" && <CheckCircle size={20} />}
              </button>

              <button
                type="button"
                className={`payment-option ${
                  paymentMethod === "Khalti" ? "active" : ""
                }`}
                onClick={() => setPaymentMethod("Khalti")}
              >
                <Wallet size={24} />
                <span>Khalti</span>
                {paymentMethod === "Khalti" && <CheckCircle size={20} />}
              </button>

              <button
                type="button"
                className={`payment-option ${
                  paymentMethod === "Cash at Counter" ? "active" : ""
                }`}
                onClick={() => setPaymentMethod("Cash at Counter")}
              >
                <Ticket size={24} />
                <span>Cash at Counter</span>
                {paymentMethod === "Cash at Counter" && (
                  <CheckCircle size={20} />
                )}
              </button>
            </div>

            <div className="payment-notice">
              <p>
                Selected payment: <strong>{paymentMethod}</strong>
              </p>
              <p>
                Payment gateway integration is not connected yet. This
                submission records a pending booking.
              </p>
            </div>

            {error && (
              <p className="checkout-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="checkout-pay-btn"
              disabled={submitting}
            >
              {submitting
                ? "Submitting Booking..."
                : `Confirm Booking · Rs. ${total.toLocaleString("en-IN")}`}
            </button>
          </form>

          <Link
            to={`/seats?${searchParams.toString()}`}
            className="checkout-back"
          >
            <ArrowLeft size={17} />
            Back to Seat Selection
          </Link>
        </section>
      </div>
    </main>
  );
}

export default Checkout;