import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/users/login", { email, password });
      login(data);
      navigate(data.isAdmin ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-secondary border border-primary/10 rounded-card p-8">
      <h1 className="font-display text-3xl text-primary mb-6">Login</h1>
      {error && <p className="text-error text-sm mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
        />
        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
          />
          <div className="text-right mt-1">
            <Link to="/forgot-password" className="text-xs text-gold hover:underline">
              Forgot password?
            </Link>
          </div>
        </div>
        <button
          type="submit"
          className="w-full bg-primary text-secondary py-3 rounded-card font-accent text-sm hover:bg-gold hover:text-primary transition-colors"
        >
          Login
        </button>
      </form>

      <p className="mt-5 text-sm text-primary/60">
        New here?{" "}
        <Link to="/register" className="text-gold hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
