import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../constant/api";
import axios from "axios";
import { MdVerified } from "react-icons/md";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(false);
  const [form, setForm] = useState({"email":"","password":""});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      await axios.post(API_URL.RESET_PASSWORD, form);
      navigate("/login");
    } catch (error) {
      alert("Failed to send reset link. Please try again.");
      console.error(error)
    } finally {
      setLoading(false);
    }
  };
  
 const handleBlurChange = (e) => {
  const emailValue = e.target.value;

  setForm({
    ...form,
    email: emailValue,
  });

  clearTimeout(window.emailTimeout);

  window.emailTimeout = setTimeout(async () => {
    if (emailValue) {
      setLoading(true);

      try {
        const res = await axios.post(API_URL.FORGOT_PASSWORD, {
          email: emailValue,
        });

        if (res.status === 200) {
          setEmail(true);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
  }, 2000);
};
  const handlePasswordChange = (e) => {
    console.log('s', form)
    setForm({...form,["password"]:e.target.value})
  }
  return (
    <div className="min-h-screen flex justify-center items-center bg-[#ff8e95]/15 p-6">
      <form
        className="bg-pink-50 border border-[#ed213a]/10 rounded-2xl p-6 sm:p-8 w-full max-w-[400px]"
        onSubmit={handleSubmit}
      >
       <h2 className="font-playFair font-bold text-black text-2xl mb-2">Forgot Password</h2>

        <p className="text-[#6b5e54] text-sm mb-6">
          Enter your email to receive a password reset link
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          onChange={handleBlurChange}
          required
         className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] bg-white outline-none transition-all focus:ring-2 focus:ring-[#ed213a]/20"
        />
       {loading && <div className="flex items-center justify-center gap-2 text-sm text-[#6b5e54] my-3"><AiOutlineLoading3Quarters className="animate-spin "/>  Verifying your email...</div>}
       {email && <p className="text-sm my-4 text-green-600 flex items-center gap-2 justify-center"><MdVerified /> Email verified! Now enter your new password.</p>}
         {email && <><input
          type="password"
          placeholder="Enter your new password"
          onChange={handlePasswordChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] bg-white outline-none transition-all focus:ring-2 focus:ring-[#ed213a]/20"
        />

        <button
          type="submit"
          disabled={loading} // ✅ ADDED
         className="w-full mt-4 px-8 py-4 rounded-xl font-semibold text-sm text-white bg-[#ed213a] hover:bg-[#c91b30] transition-all duration-300 hover:shadow-lg disabled:opacity-60">
          <b>Reset Password</b> {/* ✅ ADDED */}
        </button></>}

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="mt-4 w-full text-[#6b5e54] hover:text-[#ed213a] transition-all text-sm font-medium"
        >
          ← Back to Login
        </button>
      </form>
    </div>
  );
}