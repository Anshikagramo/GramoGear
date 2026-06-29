import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Logout() {
  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
  }, []);

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#ff8e95]/15 p-6">
      <div className="bg-pink-50 border border-[#ed213a]/10 rounded-2xl p-6 sm:p-8 w-full max-w-[450px] text-center">
        
        <h2 className="font-playFair font-bold text-black text-2xl mb-2">
          Logged Out
        </h2>

        <p className="text-[#6b5e54] text-sm mb-6">
          You have been successfully logged out from your GramoGear account.
        </p>

        <Link
          to="/login"
          className="block w-full px-8 py-4 rounded-xl font-semibold text-sm text-white bg-[#ed213a] hover:bg-[#c91b30] transition-all duration-300 hover:shadow-lg tracking-wide uppercase"
        >
          Go to Login
        </Link>

        <Link
          to="/"
          className="block mt-4 text-[#6b5e54] hover:text-[#ed213a] transition-all text-sm font-medium"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}