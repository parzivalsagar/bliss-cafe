import { createContext, useContext, useState } from "react";
import { USER_KEY, getErrorMessage } from "../services/api";
import { loginRequest, registerRequest } from "../services/authService";

export const TEST_EMAIL = "test@gmail.com";
export const TEST_PASSWORD = "Test123";

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  function saveUser(data) {
    localStorage.setItem(USER_KEY, JSON.stringify(data));
    setUser(data);
  }

  async function login(email, password) {
    try {
      const response = await loginRequest(email, password);
      saveUser(response.data.data);
      return { success: true };
    } catch (error) {
      return { success: false, message: getErrorMessage(error, "Login failed.") };
    }
  }

  async function register(payload) {
    try {
      const response = await registerRequest(payload);
      saveUser(response.data.data);
      return { success: true };
    } catch (error) {
      return { success: false, message: getErrorMessage(error, "Registration failed.") };
    }
  }

  function logout() {
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ isAuthenticated: Boolean(user), user, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
