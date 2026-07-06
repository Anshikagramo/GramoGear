import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../constant/api";

export default function Register() {
  const navigate = useNavigate();

 const [form, setForm] = useState({
  firstname: "",
  lastname: "",
  email: "",
  password: "",
  location: "",
  role: "customer",
  verificationImage: null,
});

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_URL.REGISTER, {
        fullname: {
          firstname: form.firstname,
          lastname: form.lastname,
        },
        email: form.email,
        password: form.password,
        location: form.location,
        role: form.role,
        verificationImage: "", 
      });
      if(res.status===201){
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", JSON.stringify(res.data.user));
      localStorage.setItem("role", res.data.user.role);

      navigate("/");
      }
    } catch(error){
      //console.error(error)
      console.log(error.response?.data);
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen w-full">
      <div className="flex justify-center items-center bg-[#ff8e95]/15 p-6 sm:p-12">
        <form
          onSubmit={handleSubmit}
          className="bg-pink-50 border border-[#ed213a]/10 rounded-2xl p-6 sm:p-8 w-full max-w-[500px]"
        >
          <div className="text-center mb-6">
            <h2 className="font-playFair font-bold text-black text-2xl mb-1">
              Join the GramoGear Family
            </h2>

            <p className="text-[#6b5e54] text-sm">
              Create your account and explore heritage-inspired fashion
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-sm text-black mb-1.5">
                  First Name <span className="text-[#e5001b]">*</span>
                </label>

                <input
                  type="text"
                  name="firstname"
                  value={form.firstname}
                  onChange={handleChange}
                  required
                  placeholder="Enter first name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-sm text-black mb-1.5">
                  Last Name
                </label>

                <input
                  type="text"
                  name="lastname"
                  value={form.lastname}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-sm text-black mb-1.5">
                Email Address <span className="text-[#e5001b]">*</span>
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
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
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none"
              />
            </div>

            <div>
              <label className="block font-medium text-sm text-black mb-1.5">
                Location <span className="text-[#e5001b]">*</span>
              </label>

              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                placeholder="Enter your address"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none"
              />
            </div>

            <div>
              <label className="block font-medium text-sm text-black mb-1.5">
                Register As <span className="text-[#e5001b]">*</span>
              </label>

              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none appearance-none"
              >
                <option value="customer">Customer</option>
                <option value="retailer">Retailer</option>
                <option value="wholesaler">Wholesaler</option>
              </select>
            </div>
          </div>

          {form.role !== "customer" && (
  <div>
    <label className="block font-medium text-sm text-black mb-1.5">
      Verification Image <span className="text-[#e5001b]">*</span>
    </label>

    <input
      type="file"
      accept="image/*"
      onChange={(e) =>
        setForm({
          ...form,
          verificationImage: e.target.files[0],
        })
      }
      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white"
      required
    />
  </div>
)}

          <button
            type="submit"
            className="w-full mt-6 px-8 py-4 rounded-xl font-semibold text-sm text-white bg-[#ed213a] hover:bg-[#c91b30] transition-all duration-300 hover:shadow-lg tracking-wide uppercase"
          >
            Create Account
          </button>

          <p className="text-center mt-4 text-sm text-[#6b5e54]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#ed213a] font-semibold hover:underline"
            >
              Login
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
    </div>
  );
}