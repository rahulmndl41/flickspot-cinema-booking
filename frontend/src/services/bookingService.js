import API from "./api";

// Get all bookings
export const getBookings = async() => {
    const response = await API.get("/bookings");
    return response.data;
};

// Get a single booking
export const getBookingById = async(id) => {
    const response = await API.get(`/bookings/${id}`);
    return response.data;
};

// Create a booking
export const createBooking = async(bookingData) => {
    const response = await API.post("/bookings", bookingData);
    return response.data;
};

// Cancel a booking
export const cancelBooking = async(id) => {
    const response = await API.delete(`/bookings/${id}`);
    return response.data;
};