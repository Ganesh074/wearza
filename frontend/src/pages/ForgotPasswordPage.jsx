import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api.js";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    setPreviewUrl("");
    try {
      const { data } = await api.post("/users/forgot-password", { email });
      setMessage(data.message);
      if (data.previewUrl) setPreviewUrl(data.previewUrl);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-secondary border border-primary/10 rounded-card p-8">
      <h1 className="font-display text-3xl text-primary mb-2">Forgot Password</h1>
      <p className="text-sm text-primary/60 mb-6">
        Enter your email and we'll send you a link to reset your password.
      </p>

      {error && <p className="text-error text-sm mb-4">{error}</p>}
      {message && <p className="text-success text-sm mb-2">{message}</p>}

      {previewUrl && (
        <div className="bg-canvas border border-gold/40 rounded-card p-3 mb-4 text-xs">
          <p className="text-primary/70 mb-1">
            🧪 This is a demo email inbox (Ethereal) - click below to "open" the email:
          </p>
          <a href={previewUrl} target="_blank" rel="noreferrer" className="text-gold underline break-all">
            {previewUrl}
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
        />
        <button
          disabled={loading}
          type="submit"
          className="w-full bg-primary text-secondary py-3 rounded-card font-accent text-sm hover:bg-gold hover:text-primary transition-colors disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Reset Link"}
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

export default ForgotPasswordPage;
