import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../constant/api";
import { UserContext } from "../context/user.context";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(API_URL.LOGIN, {
        email,
        password,
      });

      // Save data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("role", res.data.user.role);

      // Update Context
      setUser(res.data.user);

      alert("Login Successful");

      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#ff8e95]/15 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-pink-50 border border-[#ed213a]/10 rounded-2xl p-6 sm:p-8 w-full max-w-[450px]"
      >
        <div className="text-center mb-6">
          <h2 className="font-playFair font-bold text-black text-2xl mb-1">
            Welcome Back
          </h2>

          <p className="text-[#6b5e54] text-sm">
            Sign in to continue your GramoGear journey
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block font-medium text-sm text-black mb-1.5">
              Email Address <span className="text-[#e5001b]">*</span>
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none"
            />
          </div>

          <div>
            <label className="block font-medium text-sm text-black mb-1.5">
              Password <span className="text-[#e5001b]">*</span>
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter password"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none"
            />
          </div>

          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-[#ed213a] text-sm font-medium hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-6 px-8 py-4 rounded-xl font-semibold text-sm text-white bg-[#ed213a] hover:bg-[#c91b30] transition-all duration-300 hover:shadow-lg tracking-wide uppercase"
        >
          Login
        </button>

        <p className="text-center mt-4 text-sm text-[#6b5e54]">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-[#ed213a] font-semibold hover:underline"
          >
            Create Account
          </Link>
        </p>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="mt-4 w-full text-[#6b5e54] hover:text-[#ed213a] transition-all text-sm font-medium"
        >
          ← Back to Home
        </button>
      </form>
    </div>
  );
}