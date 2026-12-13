import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  Calendar,
  Clock3,
  Video,
  FileText,
  CalendarClock,
  CheckCircle2,
  Loader2,
  BriefcaseBusiness,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import { getBookingRequests } from "../../services/api/interviewerService";

const FILTER_TABS = ["All", "Upcoming", "Past"];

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

export default function Interviews() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const [referenceNow, setReferenceNow] = useState(() => Date.now());

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        setLoading(true);
        const data = await getBookingRequests("Accepted");
        setInterviews(data.requests || []);
        setReferenceNow(Date.now());
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load interviews",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInterviews();
  }, []);

  const counts = useMemo(() => {
    let upcoming = 0;
    let past = 0;
    for (const item of interviews) {
      const endMs = new Date(
        item.slot?.endTime || item.slot?.startTime || 0,
      ).getTime();
      if (endMs >= referenceNow) upcoming += 1;
      else past += 1;
    }
    return { All: interviews.length, Upcoming: upcoming, Past: past };
  }, [interviews, referenceNow]);

  const filteredInterviews = useMemo(() => {
    if (activeTab === "All") return interviews;
    return interviews.filter((item) => {
      const endMs = new Date(
        item.slot?.endTime || item.slot?.startTime || 0,
      ).getTime();
      return activeTab === "Upcoming"
        ? endMs >= referenceNow
        : endMs < referenceNow;
    });
  }, [interviews, activeTab, referenceNow]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#14B8A6]">
              Interviewer Schedule
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Confirmed Interviews
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              View accepted mock interview sessions and join meetings.
            </p>
          </div>

          <Link
            to="/interviewer/requests"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3730A3]"
          >
            Review Pending Requests
          </Link>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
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
            Loading confirmed interviews...
          </div>
        ) : filteredInterviews.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white px-6 py-14 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5]">
              <CalendarClock size={22} />
            </div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              No {activeTab === "All" ? "confirmed" : activeTab.toLowerCase()}{" "}
              interviews
            </h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-[#64748B]">
              Accept candidate booking requests to schedule upcoming mock
              interviews.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredInterviews.map((iv, index) => {
              const candidate = iv.candidate || {};
              const slot = iv.slot || {};
              const resumeUrl = candidate.candidateProfile?.resumeUrl || "";

              return (
                <motion.div
                  key={iv._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {candidate.profile?.avatar ? (
                          <img
                            src={candidate.profile.avatar}
                            alt={candidate.fullName}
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
                            {getInitials(candidate.fullName || "CD")}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h2 className="truncate text-base font-semibold text-[#0F172A]">
                            {candidate.fullName || "Candidate"}
                          </h2>
                          <p className="truncate text-xs text-[#64748B]">
                            {iv.targetRole ||
                              candidate.candidateProfile?.degree ||
                              "Mock Interview"}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                        <CheckCircle2 size={12} />
                        Confirmed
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

                    {(iv.targetRole || iv.notes) && (
                      <div className="space-y-1 text-xs text-[#64748B]">
                        {iv.targetRole && (
                          <p className="flex items-center gap-1.5 font-medium text-slate-700">
                            <BriefcaseBusiness
                              size={13}
                              className="text-[#4F46E5]"
                            />
                            Target role: {iv.targetRole}
                          </p>
                        )}
                        {iv.notes && (
                          <p className="line-clamp-2 leading-relaxed">
                            {iv.notes}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    {resumeUrl ? (
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200"
                      >
                        <FileText size={13} />
                        Resume
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400">
                        No resume attached
                      </span>
                    )}

                    {iv.meetingLink ? (
                      <a
                        href={iv.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#14B8A6] px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        <Video size={14} />
                        Join Interview
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-slate-400">
                        No meeting link set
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
