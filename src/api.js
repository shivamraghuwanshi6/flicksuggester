import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:3001" });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const getMovies          = (params)   => API.get("/movies", { params });
export const getMovie           = (id)       => API.get(`/movies/${id}`);
export const addMovie           = (data)     => API.post("/movies", data);
export const login              = (data)     => API.post("/auth/login", data);
export const register           = (data)     => API.post("/auth/register", data);
export const getWatchlist       = ()         => API.get("/watchlist");
export const addToWatchlist     = (movie_id) => API.post("/watchlist", { movie_id });
export const removeWatchlist    = (movie_id) => API.delete(`/watchlist/${movie_id}`);
export const getReviews         = (movie_id) => API.get(`/reviews/${movie_id}`);
export const postReview         = (data)     => API.post("/reviews", data);
export const getRecommendations = (movie_id) => API.get(`/recommendations/${movie_id}`);