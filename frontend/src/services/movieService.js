import API from "./api";

// Get all movies
export const getMovies = async() => {
    const response = await API.get("/movies");
    return response.data;
};

// Get a single movie
export const getMovieById = async(id) => {
    const response = await API.get(`/movies/${id}`);
    return response.data;
};

// Add a new movie
export const addMovie = async(movieData) => {
    const response = await API.post("/movies", movieData);
    return response.data;
};

// Update a movie
export const updateMovie = async(id, movieData) => {
    const response = await API.put(`/movies/${id}`, movieData);
    return response.data;
};

// Delete a movie
export const deleteMovie = async(id) => {
    const response = await API.delete(`/movies/${id}`);
    return response.data;
};