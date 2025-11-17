import axios from "axios";
import Cookies from "js-cookie";
import api from "./api";

export const saveTokens = () => {
  axios.create({ withCredentials: true })

};

export const clearTokens = async () => {
  try {
    await api.post('/api/users/logout');
  } catch (e) {
    console.error('Logout error:', e);
  }
  // Remove localStorage.removeItem('isLoggedIn');
};


export const isLoggedIn = () => {
  return !!Cookies.get("accessToken");
};
