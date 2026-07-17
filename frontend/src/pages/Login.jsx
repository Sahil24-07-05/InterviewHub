import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../services/api/authService";
import { useAuth } from "../context/AuthContext";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

function Login() {
  const navigate = useNavigate();
  const { login: loginUser } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    const toastId = toast.loading("Logging In...");
    e.preventDefault();
    setError("");

    try {
      const response = await login(formData);
      loginUser(response);
      toast.success("Welcome Back!", {
        id: toastId,
      });
      if (response.user.role === "candidate") {
        navigate("/candidate/dashboard");
      } else {
        navigate("/interviewer/dashboard");
      }
    } catch (error) {
      console.log(error);

      const message =
        error.response?.data?.message ||
        "Something went wrong. Please try again.";
      toast.error(message, {
        id: toastId,
      });
    }
  };
  return (
    <div>
      <Navbar />
      <div className="flex min-h-screen items-center justify-center bg-[#F4F5FA] px-4 py-10">
        <div className="flex w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-sm">
          {/* Left gradient panel */}
          <div className="relative hidden w-1/2 flex-col justify-between bg-linear-to-br from-[#262B5C] via-[#4A52A8] to-[#9AA3E8] p-8 text-white md:flex">
            <img
              src="https://images.unsplash.com/vector-1738918824734-80b942e4c308?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aW50ZXJ2aWV3fGVufDB8fDB8fHww"
              alt="image"
            />

            <div>
              <p className="text-sm text-white/80">
                Crack Interviews With Confidence
              </p>
              <h2 className="mt-2 text-2xl font-semibold leading-snug">
                Connect, practice, and improve with every session.
              </h2>
            </div>
          </div>

          {/* Right form panel */}
          <div className="w-full p-8 md:w-1/2 md:p-10">
            {/* <ArrowMark className="h-7 w-7 text-[#262B5C] md:hidden" /> */}

            <h1 className="mt-4 text-2xl font-semibold text-[#262B5C]">
              Welcome Back!
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Access interviews, feedback, and candidates anytime, anywhere.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#262B5C]">
                  Your email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="xyz@google.com"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#262B5C] outline-none placeholder:text-slate-400 focus:border-[#4A52A8] focus:ring-2 focus:ring-[#4A52A8]/30"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#262B5C]">
                  Password
                </label>
                <input
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  type="password"
                  placeholder="••••••••••"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#262B5C] outline-none placeholder:text-slate-400 focus:border-[#4A52A8] focus:ring-2 focus:ring-[#4A52A8]/30"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#4A52A8] py-2.5 text-sm font-medium text-white transition hover:bg-[#3a4189]"
              >
                Login
              </button>
              {error && <p className="text-sm text-red-500">{error}</p>}
            </form>

            {/* <div className="mt-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">or continue with</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <button className="rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
              GitHub
            </button>
            <button className="rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
              Google
            </button>
            <button className="rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
              Facebook
            </button>
          </div> */}

            <p className="mt-6 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <a
                href="/Signup"
                className="font-medium text-[#4A52A8] hover:underline"
              >
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
