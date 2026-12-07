import api from "./api";

export function loginRequest(email, password) {
  return api.post("/users/login", { email, password });
}

export function registerRequest({ name, email, password }) {
  return api.post("/users/register", { name, email, password });
}
