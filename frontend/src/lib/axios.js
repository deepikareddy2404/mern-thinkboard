import axios from "axios";

//in production, the frontend will be served from the same origin as the backend, so we can use a relative URL for the API requests. In development, we need to specify the full URL to the backend server.
const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api";
const api = axios.create({
    baseURL: BASE_URL,
})

export default api;