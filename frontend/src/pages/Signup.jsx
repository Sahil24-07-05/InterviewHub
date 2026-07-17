import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { register } from "../services/api/authService";
import { useAuth } from "../context/useAuth";
import toast from "react-hot-toast";

function Signup() {
  const [role, setRole] = useState("candidate");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const baseClasses =
    "flex cursor-pointer items-center justify-center rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors";

  const activeClasses = "border-[#4A52A8] bg-[#4A52A8]/5 text-[#4A52A8]";

  const inactiveClasses =
    "border-slate-200 text-slate-600 hover:border-[#4A52A8]";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    const toastId = toast.loading("Creating your account...");
    e.preventDefault();
    setError("");

    try {
      const userData = {
        ...formData,
        role,
      };

      const data = await register(userData);

      login(data);
      toast.success("Account created successfully!", {
        id: toastId,
      });

      if (data.user.role === "candidate") {
        navigate("/candidate/dashboard");
      } else {
        navigate("/interviewer/dashboard");
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Something went wrong. Please try again.";

      setError(message);

      toast.error(message, {
        id: toastId,
      });
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex min-h-screen items-center justify-center bg-[#F4F5FA] px-4 py-10">
        <div className="flex w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-sm mb-20">
          {/* Left gradient panel */}
          <div className="relative hidden w-1/2 flex-col justify-between bg-linear-to-br from-[#262B5C] via-[#4A52A8] to-[#9AA3E8] p-8 text-white md:flex">
            <img
              className="mt-20"
              src="https://images.unsplash.com/vector-1738918824734-80b942e4c308?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aW50ZXJ2aWV3fGVufDB8fDB8fHww"
              alt="image"
            />

            <div className="mb-10">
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
              Create an account
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Access interviews, feedback, and candidates anytime, anywhere.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#262B5C]">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#262B5C] outline-none placeholder:text-slate-400 focus:border-[#4A52A8] focus:ring-2 focus:ring-[#4A52A8]/30"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#262B5C]">
                  Email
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
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#262B5C] outline-none placeholder:text-slate-400 focus:border-[#4A52A8] focus:ring-2 focus:ring-[#4A52A8]/30"
                />
              </div>
              <div>
                <span className="mb-1.5 block text-sm font-medium text-[#262B5C]">
                  Role
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={`${baseClasses} ${
                      role === "candidate" ? activeClasses : inactiveClasses
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="candidate"
                      checked={role === "candidate"}
                      onChange={() => setRole("candidate")}
                      className="sr-only"
                    />
                    Candidate
                  </label>

                  <label
                    className={`${baseClasses} ${
                      role === "interviewer" ? activeClasses : inactiveClasses
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="interviewer"
                      checked={role === "interviewer"}
                      onChange={() => setRole("interviewer")}
                      className="sr-only"
                    />
                    Interviewer
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#4A52A8] py-2.5 text-sm font-medium text-white transition hover:bg-[#3a4189]"
              >
                Create Account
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
              Already have an account?{" "}
              <a
                href="/Login"
                className="font-medium text-[#4A52A8] hover:underline"
              >
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Signup;
