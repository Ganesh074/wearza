import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../utils/api.js";

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await api.put(`/users/reset-password/${token}`, { password });
      setSuccess(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Reset link is invalid or expired");
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto text-center py-10">
        <h1 className="font-display text-3xl text-success">Password Reset! ✓</h1>
        <p className="text-primary/60 mt-2">Redirecting you to login...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-secondary border border-primary/10 rounded-card p-8">
      <h1 className="font-display text-3xl text-primary mb-6">Set a New Password</h1>
      {error && <p className="text-error text-sm mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
        />
        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          minLength={6}
          className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
        />
        <button
          type="submit"
          className="w-full bg-primary text-secondary py-3 rounded-card font-accent text-sm hover:bg-gold hover:text-primary transition-colors"
        >
          Reset Password
        </button>
      </form>

      <p className="mt-5 text-sm text-primary/60">
        <Link to="/login" className="text-gold hover:underline">
          ← Back to Login
        </Link>
      </p>
    </div>
  );
};

export default ResetPasswordPage;
