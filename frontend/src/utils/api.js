// utils/api.js
// In LOCAL development, Vite's proxy (vite.config.js) forwards "/api" to
// http://localhost:5000 automatically - so baseURL "/api" just works.
//
// In PRODUCTION (Vercel), there's no dev proxy - the frontend and backend
// live on two completely different URLs. So we use an environment variable
// (VITE_API_URL) to tell the frontend exactly where the deployed backend is.

import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : "/api";

const api = axios.create({ baseURL });

export default api;
