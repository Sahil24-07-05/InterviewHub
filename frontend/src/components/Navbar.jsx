import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  ChevronRight,
  X,
  House,
  Search,
  ClipboardClock,
  FileQuestion,
  DoorClosedIcon,
} from "lucide-react";

const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>{children}</div>
);

function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  const guestLinks = [
    { label: "Home", href: "/" },
    { label: "Find Interviewers", href: "/find-interviewers" },
    { label: "How It Works", href: "/how-it-works" },
  ];

  const userLinks =
    user?.role === "interviewer"
      ? [
          { label: "Dashboard", href: "/interviewer/dashboard" },
          { label: "Requests", href: "/interviewer/requests" },
          { label: "My Interviews", href: "/interviewer/interviews" },
        ]
      : [
          { label: "Dashboard", href: "/candidate/dashboard" },
          { label: "Find Interviewers", href: "/candidate/interviewers" },
          { label: "My Bookings", href: "/candidate/bookings" },
        ];

  const links = user ? userLinks : guestLinks;
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    toast.success("Logged Out...");
    navigate("/", { replace: true });

    setTimeout(() => {
      logout();
    }, 0);

    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-xl font-medium tracking-tight text-[#1B1E3D]">
            Interview<span className="text-[#4A52A8]">Hub</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.href}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-slate-600 hover:text-[#262B5C]"
                    : "text-slate-600 hover:text-[#262B5C]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Section */}
        <div className="relative hidden items-center gap-5 md:flex">
          {user ? (
            <>
              {/* Notification */}
              <button className="relative rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-[#4A52A8]">
                <Bell size={20} />

                {/* Notification Badge */}
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                  2
                </span>
              </button>

              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-slate-100"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-r from-[#4A52A8] to-[#6C63FF] font-semibold text-white">
                  {user?.fullName?.charAt(0).toUpperCase()}
                </div>

                <span className="font-medium text-slate-700">
                  {user?.fullName?.split(" ")[0]}
                </span>

                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 top-12 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                  {/* Profile Header */}
                  <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-r from-[#4A52A8] to-[#6C63FF] text-lg font-semibold text-white">
                      {user?.fullName?.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {user?.fullName}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {user?.email}
                      </p>
                    </div>
                  </div>

                  {/* Menu */}
                  <div className="p-2">
                    <NavLink
                      to={
                        user?.role === "candidate"
                          ? "/candidateprofile"
                          : "/interviewerprofile"
                      }
                      className={({ isActive }) =>
                        `flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm transition-all ${
                          isActive
                            ? "bg-violet-100 text-[#4A52A8] font-semibold"
                            : "text-slate-700 hover:bg-violet-50 hover:text-[#4A52A8]"
                        }`
                      }
                    >
                      <div className="flex items-center gap-3">
                        <User size={18} />
                        My Profile
                      </div>
                      <ChevronRight size={16} />
                    </NavLink>

                    <NavLink className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm transition-all font-semibold text-slate-700 hover:text-[#4A52A8] hover:bg-violet-50">
                      <div className="flex items-center gap-3">
                        <Settings size={18} />
                        Settings
                      </div>
                      <ChevronRight size={16} />
                    </NavLink>

                    <div className="my-2 border-t border-slate-100" />

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition-all hover:bg-red-50"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-[#262B5C] transition-colors hover:text-[#4A52A8]"
              >
                Log In
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-[#262B5C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#4A52A8] hover:shadow-md"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 md:hidden"
          aria-label="Toggle menu"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#262B5C"
            strokeWidth="2"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </Container>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer */}
        <div
          className={`absolute right-0 top-0 h-full w-80 max-w-[85%] bg-white shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Logged In */}
          {user ? (
            <>
              {/* Profile */}
              <div className="bg-white border-b border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-r from-[#4A52A8] to-[#6C63FF] font-semibold text-white">
                    {user?.fullName?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{user?.name}</p>

                    <p className="text-sm font-medium text-slate-600">
                      {user?.email}
                    </p>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-lg p-2 hover:bg-slate-100"
                  >
                    <X className="ml-12 mb-2" />
                  </button>
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-col gap-6 p-3 bg-white h-150">
                <button
                  onClick={() => {
                    navigate(
                      user?.role === "interviewer"
                        ? "/interviewer/dashboard"
                        : "/candidate/dashboard",
                    );
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600"
                >
                  <House size={18} />
                  Dashboard
                </button>
                <button
                  onClick={() => {
                    navigate(
                      user?.role === "interviewer"
                        ? "/interviewer/requests"
                        : "/candidate/interviewers",
                    );
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600"
                >
                  <Search size={18} />
                  {user?.role === "interviewer"
                    ? "Requests"
                    : "Find Interviewers"}
                </button>
                <button
                  onClick={() => {
                    navigate(
                      user?.role === "interviewer"
                        ? "/interviewer/interviews"
                        : "/candidate/bookings",
                    );
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600"
                >
                  <ClipboardClock size={18} />
                  {user?.role === "interviewer"
                    ? "My Interviews"
                    : "My Bookings"}
                </button>

                <button
                  onClick={() => {
                    navigate(
                      user?.role === "candidate"
                        ? "/candidateprofile"
                        : "/interviewerprofile",
                    );
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600"
                >
                  <User size={18} />
                  Profile
                </button>

                <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600">
                  <Settings size={18} />
                  Settings
                </button>

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition-all hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-3 p-5 bg-white h-200">
                <div className="flex justify-between">
                  <Link to="/" className="flex items-center gap-2">
                    <span className="font-display text-xl font-medium tracking-tight text-[#1B1E3D]">
                      Interview<span className="text-[#4A52A8]">Hub</span>
                    </span>
                  </Link>
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-lg p-2 hover:bg-slate-100"
                  >
                    <X className="ml-12 mb-2" />
                  </button>
                </div>

                <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600">
                  <House size={18} />
                  Home
                </button>

                <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600">
                  <Search size={18} />
                  Find Interviewers
                </button>
                <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600">
                  <FileQuestion size={18} />
                  How it works
                </button>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-[#262B5C] px-2 py-2 text-center font-medium text-white mt-10"
                >
                  Log In
                </Link>

                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-[#262B5C] px-2 py-2 text-center font-medium text-white"
                >
                  Sign Up
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
