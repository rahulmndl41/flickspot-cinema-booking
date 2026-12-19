import API from "./api";

// Get all cinemas
export const getCinemas = async() => {
    const response = await API.get("/cinemas");
    return response.data;
};

// Get a single cinema
export const getCinemaById = async(id) => {
    const response = await API.get(`/cinemas/${id}`);
    return response.data;
};

// Add a new cinema
export const addCinema = async(cinemaData) => {
    const response = await API.post("/cinemas", cinemaData);
    return response.data;
};

// Update a cinema
export const updateCinema = async(id, cinemaData) => {
    const response = await API.put(`/cinemas/${id}`, cinemaData);
    return response.data;
};

// Delete a cinema
export const deleteCinema = async(id) => {
    const response = await API.delete(`/cinemas/${id}`);
    return response.data;
};