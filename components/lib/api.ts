import axios from "axios";
// import Cookies from "js-cookie";

const api = axios.create({
  baseURL: "https://todobackend-savp.onrender.com",
  withCredentials: true,
});



export default api;
