import API from "./api";

// Get all shows
export const getShows = async() => {
    const response = await API.get("/shows");
    return response.data;
};

// Get a single show
export const getShowById = async(id) => {
    const response = await API.get(`/shows/${id}`);
    return response.data;
};

// Get shows for a specific movie
export const getShowsByMovie = async(movieId) => {
    const response = await API.get(`/shows/movie/${movieId}`);
    return response.data;
};

// Add a new show
export const addShow = async(showData) => {
    const response = await API.post("/shows", showData);
    return response.data;
};

// Update a show
export const updateShow = async(id, showData) => {
    const response = await API.put(`/shows/${id}`, showData);
    return response.data;
};

// Delete a show
export const deleteShow = async(id) => {
    const response = await API.delete(`/shows/${id}`);
    return response.data;
};