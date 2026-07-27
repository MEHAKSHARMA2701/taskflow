import axios from "axios";

const client = axios.create({
  baseURL: "http://localhost:8000",
});

// Attach the saved token (if any) to every outgoing request automatically.
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("taskflow_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default client;