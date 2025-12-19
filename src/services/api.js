import axios from "axios";

const API = axios.create({
  baseURL: "https://nexora-studio.onrender.com/api",
});

export default API;
