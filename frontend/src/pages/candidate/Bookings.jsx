import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  Calendar,
  Clock3,
  Video,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  XCircle,
  Hourglass,
  Loader2,
  BriefcaseBusiness,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import { getMyBookings } from "../../services/api/bookingService";

const STATUS_TABS = ["All", "Pending", "Accepted", "Rejected"];

const STATUS_STYLES = {
  Pending: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    icon: Hourglass,
  },
  Accepted: {
    bg: "bg-teal-50",
    text: "text-teal-700",
    border: "border-teal-200",
    icon: CheckCircle2,
  },
  Rejected: {
    bg: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200",
    icon: XCircle,
  },
};

const formatDate = (isoString) => {
  if (!isoString) return "—";
  return new Date(isoString).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (isoString) => {
  if (!isoString) return "—";
  return new Date(isoString).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const data = await getMyBookings();
        setBookings(data.bookings || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load your bookings",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const counts = useMemo(() => {
    const map = { All: bookings.length, Pending: 0, Accepted: 0, Rejected: 0 };
    for (const b of bookings) {
      if (map[b.status] !== undefined) {
        map[b.status] += 1;
      }
    }
    return map;
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    if (activeTab === "All") return bookings;
    return bookings.filter((b) => b.status === activeTab);
  }, [bookings, activeTab]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#14B8A6]">
              Candidate Schedule
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0F172A] sm:text-3xl">
              My Bookings
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              Track your interview requests, approvals, and upcoming sessions.
            </p>
          </div>

          <Link
            to="/candidate/interviewers"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3730A3]"
          >
            Find Interviewers
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Status Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                    : "border-[#E2E8F0] bg-white text-[#64748B] hover:border-indigo-200 hover:text-[#0F172A]"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {counts[tab]}
                </span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white py-16 text-sm text-[#64748B]">
            <Loader2 size={18} className="animate-spin text-[#4F46E5]" />
            Loading your bookings...
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white px-6 py-14 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5]">
              <CalendarClock size={22} />
            </div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              {activeTab === "All"
                ? "No interview bookings yet"
                : `No ${activeTab.toLowerCase()} bookings`}
            </h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-[#64748B]">
              Browse verified interviewers and request an open time slot to get
              started.
            </p>
            <Link
              to="/candidate/interviewers"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3730A3]"
            >
              Browse Interviewers
              <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredBookings.map((booking, index) => {
              const interviewer = booking.interviewer || {};
              const slot = booking.slot || {};
              const meta =
                STATUS_STYLES[booking.status] || STATUS_STYLES.Pending;
              const StatusIcon = meta.icon;
              const roleCompany = [
                interviewer.interviewerProfile?.designation,
                interviewer.interviewerProfile?.company,
              ]
                .filter(Boolean)
                .join(" · ");

              return (
                <motion.div
                  key={booking._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {interviewer.profile?.avatar ? (
                          <img
                            src={interviewer.profile.avatar}
                            alt={interviewer.fullName}
                            className="h-11 w-11 shrink-0 rounded-xl object-cover"
                          />
                        ) : (
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                            style={{
                              background:
                                "linear-gradient(135deg, #4F46E5, #14B8A6)",
                            }}
                          >
                            {getInitials(interviewer.fullName || "IN")}
                          </div>
                        )}
                        <div className="min-w-0">
                          <Link
                            to={
                              interviewer._id
                                ? `/candidate/interviewers/${interviewer._id}`
                                : "/candidate/interviewers"
                            }
                            className="block truncate text-base font-semibold text-[#0F172A] hover:text-[#4F46E5]"
                          >
                            {interviewer.fullName || "Interviewer"}
                          </Link>
                          <p className="truncate text-xs text-[#64748B]">
                            {roleCompany || "Technical Interviewer"}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${meta.bg} ${meta.text} ${meta.border}`}
                      >
                        <StatusIcon size={12} />
                        {booking.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 sm:grid-cols-2">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-[#4F46E5]" />
                        <span className="font-medium">
                          {formatDate(slot.startTime)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock3 size={14} className="text-[#14B8A6]" />
                        <span className="font-medium">
                          {formatTime(slot.startTime)} –{" "}
                          {formatTime(slot.endTime)}
                        </span>
                      </div>
                    </div>

                    {(booking.targetRole || booking.notes) && (
                      <div className="space-y-1.5 text-xs text-[#64748B]">
                        {booking.targetRole && (
                          <p className="flex items-center gap-1.5 font-medium text-slate-700">
                            <BriefcaseBusiness
                              size={13}
                              className="text-[#4F46E5]"
                            />
                            Target role: {booking.targetRole}
                          </p>
                        )}
                        {booking.notes && (
                          <p className="line-clamp-2 leading-relaxed">
                            {booking.notes}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                    {interviewer._id && (
                      <Link
                        to={`/candidate/interviewers/${interviewer._id}`}
                        className="text-xs font-semibold text-[#4F46E5] hover:text-[#3730A3]"
                      >
                        View Interviewer
                      </Link>
                    )}

                    {booking.status === "Accepted" && booking.meetingLink ? (
                      <a
                        href={booking.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#14B8A6] px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        <Video size={14} />
                        Join Interview
                      </a>
                    ) : (
                      <span className="text-[11px] text-slate-400">
                        Requested {formatDate(booking.createdAt)}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
