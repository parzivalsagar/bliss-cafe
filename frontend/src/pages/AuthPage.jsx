import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TEST_EMAIL, TEST_PASSWORD, useAuth } from "../context/AuthContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthPage() {
  const { isAuthenticated, login, register } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/home", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const isLoginMode = mode === "login";

  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
  }

  function validateForm() {
    if (!isLoginMode && !name.trim()) {
      setError("Name is required.");
      return false;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Email is required.");
      return false;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (!password) {
      setError("Password is required.");
      return false;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return false;
    }

    if (!isLoginMode) {
      if (!confirmPassword) {
        setError("Please confirm your password.");
        return false;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return false;
      }
    }

    return true;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!validateForm()) {
      return;
    }

    const result = isLoginMode
      ? await login(email, password)
      : await register({ name, email, password, confirmPassword });

    if (result.success) {
      navigate("/home", { replace: true });
    } else {
      setError(result.message);
    }
  }

  return (
    <div id="auth-page" className="auth-page">
      <section id="auth-card" className="auth-card">
        <div id="auth-logo" className="auth-logo">
          BB
        </div>
        <h1 id="auth-title">Brew Bliss Café</h1>
        <p id="auth-subtitle" className="auth-subtitle">
          Simple coffee, made for your day.
        </p>

        <div id="auth-tabs" className="auth-tabs">
          <button
            id="login-tab-btn"
            className={isLoginMode ? "tab-btn active" : "tab-btn"}
            type="button"
            onClick={() => switchMode("login")}
          >
            Login
          </button>
          <button
            id="register-tab-btn"
            className={isLoginMode ? "tab-btn" : "tab-btn active"}
            type="button"
            onClick={() => switchMode("register")}
          >
            Sign Up
          </button>
        </div>

        <form
          id={isLoginMode ? "login-form" : "register-form"}
          className="auth-form"
          onSubmit={handleSubmit}
          noValidate
        >
          {!isLoginMode && (
            <>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </>
          )}

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <label htmlFor="password">Password</label>
          <div className="password-field">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete={isLoginMode ? "current-password" : "new-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button
              id="show-password-btn"
              className="show-password-btn"
              type="button"
              aria-pressed={showPassword}
              onClick={() => setShowPassword((currentValue) => !currentValue)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {!isLoginMode && (
            <>
              <label htmlFor="confirm-password">Confirm Password</label>
              <input
                id="confirm-password"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </>
          )}

          {error && (
            <p id="form-error" className="error-message" role="alert">
              {error}
            </p>
          )}

          <button
            id={isLoginMode ? "login-btn" : "register-btn"}
            className="btn btn-primary btn-full"
            type="submit"
          >
            {isLoginMode ? "Login" : "Create Account"}
          </button>
        </form>

        <p id="test-credentials" className="test-credentials">
          Test credentials: {TEST_EMAIL} / {TEST_PASSWORD}
        </p>

        {!isLoginMode && (
          <button
            id="back-to-login-btn"
            className="text-link-btn"
            type="button"
            onClick={() => switchMode("login")}
          >
            Already have an account? Login
          </button>
        )}
      </section>
    </div>
  );
}
