import axios from "axios";
// import Cookies from "js-cookie";

const api = axios.create({
  baseURL: "http://localhost:4000",
  withCredentials: true,
});



export default api;
