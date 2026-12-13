import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  Calendar,
  Clock3,
  FileText,
  CheckCircle2,
  XCircle,
  Hourglass,
  Inbox,
  Loader2,
  X,
  Video,
  BriefcaseBusiness,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import {
  getBookingRequests,
  acceptBookingRequest,
  rejectBookingRequest,
} from "../../services/api/interviewerService";

const STATUS_TABS = ["Pending", "Accepted", "Rejected", "All"];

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

export default function Requests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Pending");
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [acceptTarget, setAcceptTarget] = useState(null);
  const [meetingLink, setMeetingLink] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        const data = await getBookingRequests("all");
        setRequests(data.requests || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load booking requests",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const counts = useMemo(() => {
    const map = { Pending: 0, Accepted: 0, Rejected: 0, All: requests.length };
    for (const r of requests) {
      if (map[r.status] !== undefined) {
        map[r.status] += 1;
      }
    }
    return map;
  }, [requests]);

  const filteredRequests = useMemo(() => {
    if (activeTab === "All") return requests;
    return requests.filter((r) => r.status === activeTab);
  }, [requests, activeTab]);

  const handleOpenAcceptModal = (request) => {
    setAcceptTarget(request);
    setMeetingLink("");
  };

  const handleConfirmAccept = async (e) => {
    e.preventDefault();
    if (!acceptTarget) return;

    const targetId = acceptTarget._id;
    const targetSlotId = acceptTarget.slot?._id || acceptTarget.slot;

    try {
      setActionLoadingId(targetId);
      const payload = meetingLink.trim()
        ? { meetingLink: meetingLink.trim() }
        : {};
      const data = await acceptBookingRequest(targetId, payload);
      const updated = data.booking;

      setRequests((prev) =>
        prev.map((item) => {
          if (item._id === targetId) {
            return updated || { ...item, status: "Accepted", ...payload };
          }
          const itemSlotId = item.slot?._id || item.slot;
          if (
            targetSlotId &&
            itemSlotId === targetSlotId &&
            item.status === "Pending"
          ) {
            return { ...item, status: "Rejected" };
          }
          return item;
        }),
      );

      toast.success("Booking request accepted");
      setAcceptTarget(null);
      setMeetingLink("");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to accept booking request",
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (bookingId) => {
    try {
      setActionLoadingId(bookingId);
      const data = await rejectBookingRequest(bookingId);
      const updated = data.booking;

      setRequests((prev) =>
        prev.map((item) =>
          item._id === bookingId
            ? updated || { ...item, status: "Rejected" }
            : item,
        ),
      );
      toast.success("Booking request rejected");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to reject booking request",
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#14B8A6]">
              Interviewer Inbox
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Booking Requests
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              Review candidate interview requests and accept or decline slots.
            </p>
          </div>

          <Link
            to="/interviewer/interviews"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-indigo-200 hover:text-[#4F46E5]"
          >
            View Upcoming Interviews
          </Link>
        </div>

        {/* Status Tabs */}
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
            Loading booking requests...
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white px-6 py-14 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5]">
              <Inbox size={22} />
            </div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              {activeTab === "All"
                ? "No booking requests yet"
                : `No ${activeTab.toLowerCase()} requests`}
            </h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-[#64748B]">
              Requests from candidates booking your open interview slots will
              appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredRequests.map((req, index) => {
              const candidate = req.candidate || {};
              const slot = req.slot || {};
              const skills = candidate.candidateProfile?.skills || [];
              const resumeUrl = candidate.candidateProfile?.resumeUrl || "";
              const meta = STATUS_STYLES[req.status] || STATUS_STYLES.Pending;
              const StatusIcon = meta.icon;
              const busy = actionLoadingId === req._id;

              return (
                <motion.div
                  key={req._id}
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
                            {req.targetRole ||
                              candidate.candidateProfile?.degree ||
                              "Mock Interview Request"}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${meta.bg} ${meta.text} ${meta.border}`}
                      >
                        <StatusIcon size={12} />
                        {req.status}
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

                    {skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {skills.slice(0, 6).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    {(req.targetRole || req.notes) && (
                      <div className="space-y-1 text-xs text-[#64748B]">
                        {req.targetRole && (
                          <p className="flex items-center gap-1.5 font-medium text-slate-700">
                            <BriefcaseBusiness
                              size={13}
                              className="text-[#4F46E5]"
                            />
                            Target role: {req.targetRole}
                          </p>
                        )}
                        {req.notes && (
                          <p className="line-clamp-2 leading-relaxed">
                            {req.notes}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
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

                    {req.status === "Pending" ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleReject(req._id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-100 disabled:opacity-60"
                        >
                          <XCircle size={14} />
                          Reject
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleOpenAcceptModal(req)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#4F46E5] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3730A3] disabled:opacity-60"
                        >
                          <CheckCircle2 size={14} />
                          Accept
                        </button>
                      </div>
                    ) : req.status === "Accepted" && req.meetingLink ? (
                      <a
                        href={req.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#14B8A6] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                      >
                        <Video size={14} />
                        Join Link
                      </a>
                    ) : (
                      <span className="text-[11px] text-slate-400">
                        Updated {formatDate(req.updatedAt)}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      <AnimatePresence>
        {acceptTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    Accept Interview Request
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Candidate: {acceptTarget.candidate?.fullName || "Candidate"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAcceptTarget(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mb-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                <p className="font-semibold">
                  {formatDate(acceptTarget.slot?.startTime)}
                </p>
                <p className="mt-0.5 text-slate-500">
                  {formatTime(acceptTarget.slot?.startTime)} –{" "}
                  {formatTime(acceptTarget.slot?.endTime)}
                </p>
              </div>

              <form onSubmit={handleConfirmAccept} className="space-y-4">
                <div>
                  <label
                    htmlFor="meeting-link"
                    className="mb-1.5 block text-xs font-medium text-slate-700"
                  >
                    Meeting Link (optional)
                  </label>
                  <input
                    id="meeting-link"
                    type="url"
                    value={meetingLink}
                    onChange={(e) => setMeetingLink(e.target.value)}
                    placeholder="https://meet.google.com/xxx-xxxx-xxx"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div className="flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAcceptTarget(null)}
                    disabled={actionLoadingId === acceptTarget._id}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={actionLoadingId === acceptTarget._id}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#3730A3] disabled:opacity-60"
                  >
                    {actionLoadingId === acceptTarget._id && (
                      <Loader2 size={15} className="animate-spin" />
                    )}
                    Confirm Accept
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
