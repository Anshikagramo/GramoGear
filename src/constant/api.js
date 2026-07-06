const BASE_API = import.meta.env.VITE_BASE_API_URL;

export const API_URL = {
  REGISTER: `${BASE_API}/users/register`,
  LOGIN: `${BASE_API}/users/login`,
  LOGOUT: `${BASE_API}/users/logout`,
  FORGOT_PASSWORD: `${BASE_API}/users/forgot-password`,
  RESET_PASSWORD: `${BASE_API}/users/reset-password`,
};