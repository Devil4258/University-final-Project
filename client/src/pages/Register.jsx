import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProvider";
import api from "../api/api";
import useTitle from "../hooks/useTitle";

export default function Register() {
  useTitle("Register");
  const { register, googleLogin, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    const { name, email, photoURL, password } = e.target;

    if (!/[A-Z]/.test(password.value)) return toast.error("Password must contain an uppercase letter");
    if (!/[a-z]/.test(password.value)) return toast.error("Password must contain a lowercase letter");
    if (password.value.length < 6) return toast.error("Password must be at least 6 characters");

    try {
      setBusy(true);
      await register(email.value, password.value);
      await updateUserProfile(name.value, photoURL.value);
      await api.post("/users", { email: email.value, name: name.value, photoURL: photoURL.value });
      toast.success("Registration successful!");
      navigate("/");
    } catch (err) {
      toast.error(
        err.code === "auth/email-already-in-use" ? "Email already registered" : "Registration failed"
      );
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    try {
      const res = await googleLogin();
      const u = res.user;
      await api.post("/users", { email: u.email, name: u.displayName, photoURL: u.photoURL });
      toast.success("Registered with Google");
      navigate("/");
    } catch {
      toast.error("Google sign-in failed");
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={handleRegister} className="space-y-4 rounded-xl bg-white p-6 shadow">
        <h1 className="text-center text-3xl font-bold">Register</h1>
        <input name="name" required placeholder="Full Name" className="input" />
        <input name="email" type="email" required placeholder="Email" className="input" />
        <input name="photoURL" type="url" required placeholder="Photo URL" className="input" />
        <input name="password" type="password" required placeholder="Password" className="input" />
        <button disabled={busy} className="btn w-full">
          {busy ? "Creating account..." : "Register"}
        </button>
        <button type="button" onClick={handleGoogle} className="btn-outline w-full">
          Continue with Google
        </button>
        <p className="text-center text-sm">
          Already have an account? <Link to="/login" className="text-emerald-600 underline">Login</Link>
        </p>
      </form>
    </div>
  );
}