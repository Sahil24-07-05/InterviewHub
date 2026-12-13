import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  LayoutDashboard,
  CalendarClock,
  Inbox,
  Bell,
  ChevronDown,
  LogOut,
  Settings,
  Video,
  CheckCircle2,
  XCircle,
  FileText,
  Plus,
  Trash2,
  Star,
  Briefcase,
  Clock,
  TrendingUp,
  Users,
  Pencil,
  Sparkles,
  MapPin,
  BadgeCheck,
  ArrowUpRight,
  X,
  CheckCircleIcon,
  Upload,
  Zap,
  Target,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";
import { getMyProfile } from "../../services/api/profileService";
import {
  getMySlots,
  deleteSlot,
  getBookingRequests,
  acceptBookingRequest,
  rejectBookingRequest,
} from "../../services/api/interviewerService";
import Slots from "./Slots";
const FontLoader = () => (
  <style>{`

    .ih-root {
      --ink: #0F1631;
      --indigo: #4338CA;
      --indigo-deep: #362F78;
      --teal: #14B8A6;
      --amber: #F59E0B;
      --rose: #E11D48;
      --surface: #FFFFFF;
      --canvas: #F5F6FB;
      --line: #E6E8F0;
      --muted: #64748B;
      font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
      background: var(--canvas);
      color: var(--ink);
    }
    .ih-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
    .ih-mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }

    .ih-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
    .ih-scrollbar::-webkit-scrollbar-thumb { background: #CBD1E3; border-radius: 999px; }
    .ih-scrollbar::-webkit-scrollbar-track { background: transparent; }
  `}</style>
);

const PROFILE_TASKS = [
  { id: "photo", label: "Upload photo", done: false, icon: Upload },
  { id: "resume", label: "Upload resume", done: false, icon: FileText },
  { id: "skills", label: "Add skills", done: false, icon: Zap },
  { id: "role", label: "Add target role", done: false, icon: Target },
];

const DUMMY = {
  interviewer: {
    id: "int_10234",
    name: "Nimisha Sabarwal",
    title: "Senior Accountant",
    company: "SVV",
    experienceYears: 1,
    rating: 4.8,
    photoUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4EqrNcj9a_lNfv2gnqBCgXpM8sKQ5sHWJO0fTYCffMA&s=10",
    location: "Indore, India",
    skills: ["TallyPrime", "AccSoft", "ITR files"],
    bio: "I help candidates think out loud, structure ambiguous problems, and communicate trade-offs clearly — the same bar.",
    verified: true,
  },
  stats: {
    totalInterviews: 0,
    upcomingInterviews: 4,
    availableSlots: 3,
    averageRating: 4.8,
  },
  upcomingInterviews: [
    {
      id: "iv_1",
      candidateName: "Rohan Mehta",
      targetRole: "Jr.Accountant",
      date: "2026-07-06",
      time: "10:30 AM",
      status: "Confirmed",
      meetingLink: "#",
    },
    {
      id: "iv_2",
      candidateName: "Sneha Iyer",
      targetRole: "Jr.Accountant",
      date: "2026-07-06",
      time: "3:00 PM",
      status: "Confirmed",
      meetingLink: "#",
    },
    {
      id: "iv_3",
      candidateName: "Kabir Anand",
      targetRole: "Full-Stack Developer",
      date: "2026-07-08",
      time: "11:00 AM",
      status: "Pending",
      meetingLink: "#",
    },
    {
      id: "iv_4",
      candidateName: "Priya Nair",
      targetRole: "SDE-2, Backend",
      date: "2026-07-09",
      time: "5:30 PM",
      status: "Confirmed",
      meetingLink: "#",
    },
  ],
  bookingRequests: [
    {
      id: "req_1",
      candidateName: "Aarav Shah",
      targetRole: "Frontend Engineer",
      skills: ["React", "TypeScript", "CSS"],
      resumeUrl: "#",
      requestedAt: "2 hours ago",
    },
    {
      id: "req_2",
      candidateName: "Ishita Verma",
      targetRole: "Backend Engineer",
      skills: ["Node.js", "MongoDB", "System Design"],
      resumeUrl: "#",
      requestedAt: "5 hours ago",
    },
    {
      id: "req_3",
      candidateName: "Devansh Rao",
      targetRole: "Full-Stack Developer",
      skills: ["React", "Express", "SQL"],
      resumeUrl: "#",
      requestedAt: "Yesterday",
    },
  ],
  slots: [
    { id: "sl_1", date: "2026-07-06", time: "10:30 AM", status: "Booked" },
    { id: "sl_2", date: "2026-07-06", time: "3:00 PM", status: "Booked" },
    { id: "sl_3", date: "2026-07-07", time: "9:00 AM", status: "Available" },
    { id: "sl_4", date: "2026-07-07", time: "1:00 PM", status: "Available" },
    { id: "sl_5", date: "2026-07-08", time: "11:00 AM", status: "Booked" },
    { id: "sl_6", date: "2026-07-09", time: "4:00 PM", status: "Available" },
  ],
  feedbackHistory: [
    {
      id: "fb_1",
      candidateName: "Neha Kulkarni",
      targetRole: "Frontend Engineer",
      date: "2026-06-28",
      rating: 5,
      summary:
        "Strong fundamentals in React and clean component decomposition. Communicated trade-offs proactively.",
    },
    {
      id: "fb_2",
      candidateName: "Yash Patel",
      targetRole: "Backend Engineer",
      date: "2026-06-25",
      rating: 4,
      summary:
        "Solid on database design; needs more practice on horizontal scaling scenarios under time pressure.",
    },
    {
      id: "fb_3",
      candidateName: "Meera Joshi",
      targetRole: "Full-Stack Developer",
      date: "2026-06-21",
      rating: 4.5,
      summary:
        "Well-rounded across the stack. Debugging approach was systematic and easy to follow.",
    },
  ],
  notifications: [
    {
      id: "n_1",
      title: "New booking request",
      detail: "Aarav Shah requested a Frontend Engineer slot.",
      time: "2h ago",
      unread: true,
    },
    {
      id: "n_2",
      title: "Interview reminder",
      detail: "Session with Rohan Mehta starts in 2 hours.",
      time: "3h ago",
      unread: true,
    },
    {
      id: "n_3",
      title: "Feedback submitted",
      detail: "Your feedback for Meera Joshi was saved.",
      time: "1d ago",
      unread: false,
    },
    {
      id: "n_4",
      title: "Slot booked",
      detail: "Sneha Iyer booked your 3:00 PM slot on Jul 6.",
      time: "1d ago",
      unread: false,
    },
  ],
};

const interviewerService = {
  getProfile: () => Promise.resolve(DUMMY.interviewer),
  getStats: () => Promise.resolve(DUMMY.stats),
  getUpcomingInterviews: () => Promise.resolve(DUMMY.upcomingInterviews),
  getBookingRequests: () => Promise.resolve(DUMMY.bookingRequests),
  getSlots: () => Promise.resolve(DUMMY.slots),
  getFeedbackHistory: () => Promise.resolve(DUMMY.feedbackHistory),
  getNotifications: () => Promise.resolve(DUMMY.notifications),

  // Mutations — shaped for future axios.post/patch/delete calls.
  acceptRequest: (id) => Promise.resolve({ id, status: "accepted" }),
  rejectRequest: (id) => Promise.resolve({ id, status: "rejected" }),
  addSlot: (payload) =>
    Promise.resolve({
      id: `sl_${Date.now()}`,
      status: "Available",
      ...payload,
    }),
  deleteSlot: (id) => Promise.resolve({ id, deleted: true }),
};

/* ---------------------------------------------------------------------------
 * Small shared primitives
 * ------------------------------------------------------------------------- */

const cx = (...cls) => cls.filter(Boolean).join(" ");

const Card = ({ className, children, ...rest }) => (
  <div
    className={cx(
      "bg-white rounded-2xl border border-(--line)",
      "shadow-[0_1px_2px_rgba(15,22,49,0.04)]",
      className,
    )}
    {...rest}
  >
    {children}
  </div>
);

const SectionHeader = ({ eyebrow, title, action }) => (
  <div className="flex items-end justify-between mb-4">
    <div>
      {eyebrow && (
        <p className="ih-mono text-[11px] tracking-widest uppercase text-(--teal) mb-1">
          {eyebrow}
        </p>
      )}
      <h2 className="ih-display text-lg font-semibold text-(--ink)">{title}</h2>
    </div>
    {action}
  </div>
);

const Button = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}) => {
  const base =
    "inline-flex items-center justify-center gap-1.5 font-medium rounded-xl transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none";
  const sizes = {
    sm: "text-xs px-3 py-1.5",
    md: "text-sm px-4 py-2.5",
  };
  const variants = {
    primary:
      "bg-[var(--indigo)] text-white hover:bg-[var(--indigo-deep)] shadow-sm hover:shadow-md",
    teal: "bg-[var(--teal)] text-white hover:brightness-95 shadow-sm",
    ghost:
      "bg-transparent text-[var(--ink)] hover:bg-[var(--canvas)] border border-[var(--line)]",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100",
    subtle: "bg-[var(--canvas)] text-[var(--ink)] hover:bg-[#EBEDF7]",
  };
  return (
    <button
      className={cx(base, sizes[size], variants[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
};

const Badge = ({ tone = "indigo", children, className }) => {
  const tones = {
    indigo: "bg-indigo-50 text-[var(--indigo-deep)]",
    teal: "bg-teal-50 text-teal-700",
    amber: "bg-amber-50 text-amber-700",
    rose: "bg-rose-50 text-rose-600",
    slate: "bg-slate-100 text-slate-600",
  };
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
};

const Avatar = ({ src, name, size = 40 }) => {
  const initials = useMemo(() => {
    if (!name) return "";

    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("");
  }, [name]);
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        style={{ width: size, height: size }}
        className="rounded-full object-cover border border-(--line)"
      />
    );
  }
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full bg-(--indigo-deep) text-white flex items-center justify-center text-sm font-semibold"
    >
      {initials}
    </div>
  );
};

const RatingStars = ({ value }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={14}
        className={
          i <= Math.round(value)
            ? "fill-(--amber) text-(--amber)"
            : "text-slate-200"
        }
      />
    ))}
  </div>
);

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

const formatTimeRange = (startIso, endIso) => {
  if (!startIso) return "—";
  const fmt = (iso) =>
    new Date(iso).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  return endIso ? `${fmt(startIso)} – ${fmt(endIso)}` : fmt(startIso);
};

const mapBookingToRequest = (booking) => ({
  id: booking._id,
  slotId: booking.slot?._id || booking.slot,
  candidateName: booking.candidate?.fullName || "Candidate",
  avatarUrl: booking.candidate?.profile?.avatar || "",
  targetRole:
    booking.targetRole ||
    booking.candidate?.candidateProfile?.degree ||
    "Mock Interview",
  skills: booking.candidate?.candidateProfile?.skills || [],
  resumeUrl: booking.candidate?.candidateProfile?.resumeUrl || "",
  notes: booking.notes || "",
  slotStart: booking.slot?.startTime,
  slotEnd: booking.slot?.endTime,
  requestedAt: booking.createdAt ? formatDate(booking.createdAt) : "Recently",
});

const mapBookingToInterview = (booking) => ({
  id: booking._id,
  candidateName: booking.candidate?.fullName || "Candidate",
  avatarUrl: booking.candidate?.profile?.avatar || "",
  targetRole:
    booking.targetRole ||
    booking.candidate?.candidateProfile?.degree ||
    "Mock Interview",
  date: booking.slot?.startTime || booking.createdAt,
  time: formatTimeRange(booking.slot?.startTime, booking.slot?.endTime),
  status: "Confirmed",
  meetingLink: booking.meetingLink || "",
});

/* ---------------------------------------------------------------------------
 * Navbar
 * ------------------------------------------------------------------------- */

const NAV_LINKS = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Slots", icon: CalendarClock },
  { label: "Requests", icon: Inbox },
];

/* ---------------------------------------------------------------------------
 * Welcome Section
 * ------------------------------------------------------------------------- */

const WelcomeSection = ({ currentUser }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="relative overflow-hidden rounded-2xl bg-linear-to-br from-(--indigo-deep) via-(--ink) to-[#1B1440] text-white p-6 sm:p-8"
  >
    <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-(--teal)/20 blur-3xl" />
    <div className="absolute -left-10 -bottom-16 w-56 h-56 rounded-full bg-(--indigo)/30 blur-3xl" />

    <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <div>
        <p className="ih-mono text-[11px] tracking-widest uppercase text-teal-300 mb-2">
          Welcome
        </p>
        <h1 className="ih-display text-2xl sm:text-3xl font-bold">
          Good Evening, {currentUser?.fullName?.split(" ")[0]}
        </h1>
        <p className="text-white/70 text-sm mt-2 max-w-lg">
          Conduct interviews, mentor candidates, and help shape future careers.
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <Badge tone="teal" className="bg-white/10 text-teal-200">
            <Briefcase size={12} /> {currentUser?.interviewerProfile?.company}
          </Badge>
          <Badge tone="indigo" className="bg-white/10 text-indigo-100">
            <TrendingUp size={12} />{" "}
            {currentUser?.interviewerProfile?.yearsOfExperience} yrs experience
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white/10 rounded-2xl px-5 py-4 backdrop-blur-sm border border-white/10 self-start">
        <Avatar
          src={currentUser?.avatar}
          name={currentUser?.fullName}
          size={56}
        />
        <div>
          <p className="font-semibold">{currentUser?.fullName}</p>
          <p className="text-xs text-white/60">
            {currentUser?.interviewerProfile?.designation}
          </p>
          <div className="flex items-center gap-1 mt-1">
            <Star size={12} className="fill-(--amber) text-(--amber)" />
            <span className="text-xs font-medium">
              {currentUser?.interviewerProfile?.rating}
            </span>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

/* ---------------------------------------------------------------------------
 * Statistics Cards
 * ------------------------------------------------------------------------- */

const StatCard = ({ icon: Icon, label, value, accent, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, delay }}
    whileHover={{ y: -3 }}
  >
    <Card className="p-5 h-full hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${accent}1A` }}
        >
          <Icon size={18} style={{ color: accent }} />
        </div>
        <ArrowUpRight size={14} className="text-slate-300" />
      </div>
      <p className="ih-display text-2xl font-bold text-(--ink)">{value}</p>
      <p className="text-xs text-(--muted) mt-1">{label}</p>
    </Card>
  </motion.div>
);

const StatsGrid = ({ stats }) => {
  const items = [
    {
      icon: Users,
      label: "Total interviews",
      value: stats.totalInterviews,
      accent: "#4338CA",
    },
    {
      icon: CalendarClock,
      label: "Upcoming interviews",
      value: stats.upcomingInterviews,
      accent: "#14B8A6",
    },
    {
      icon: Clock,
      label: "Available slots",
      value: stats.availableSlots,
      accent: "#F59E0B",
    },
    {
      icon: Star,
      label: "Average rating",
      value: stats.averageRating.toFixed(1),
      accent: "#E11D48",
    },
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item, i) => (
        <StatCard key={item.label} {...item} delay={i * 0.05} />
      ))}
    </div>
  );
};

/* ---------------------------------------------------------------------------
 * Profile Card
 * ------------------------------------------------------------------------- */

function ProfileCompletionCard({ currentUser }) {
  const completedFields = [
    currentUser?.profile?.avatar,
    currentUser?.profile?.phone,
    currentUser?.profile?.bio,
    currentUser?.candidateProfile?.degree,
    currentUser?.candidateProfile?.college,
    currentUser?.candidateProfile?.experience,
    currentUser?.candidateProfile?.resumeUrl,
    currentUser?.candidateProfile?.skills?.length > 0,
  ].filter(Boolean).length;

  const profileCompletion = Math.round((completedFields / 8) * 100);
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="flex items-center justify-between">
        <h3 className="ih-display font-semibold text-slate-900">
          Complete your profile
        </h3>
        <span className="text-sm font-bold text-indigo-600">
          {profileCompletion}%
        </span>
      </div>

      <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-500"
          style={{ width: `${profileCompletion}%` }}
        />
      </div>

      <ul className="mt-4 space-y-2">
        {PROFILE_TASKS.map((task) => {
          const Icon = task.icon;
          return (
            <li key={task.id} className="flex items-center gap-2.5 text-sm">
              <span
                className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${
                  task.done
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {task.done ? <CheckCircle2 size={13} /> : <Icon size={12} />}
              </span>
              <span
                className={
                  task.done ? "text-slate-400 line-through" : "text-slate-600"
                }
              >
                {task.label}
              </span>
            </li>
          );
        })}
      </ul>

      <NavLink
        to="/candidateprofile"
        className="mt-5 w-full flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 text-sm font-semibold py-2.5 hover:bg-indigo-100 transition-colors duration-200"
      >
        <CheckCircleIcon size={14} /> Complete your profile
      </NavLink>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Upcoming Interviews
 * ------------------------------------------------------------------------- */

const statusTone = { Confirmed: "teal", Pending: "amber", Completed: "slate" };

const UpcomingInterviews = ({ interviews }) => (
  <Card className="p-6">
    <SectionHeader eyebrow="Schedule" title="Upcoming interviews" />
    {interviews.length === 0 ? (
      <EmptyState
        icon={CalendarClock}
        title="No upcoming interviews"
        detail="Accepted booking requests will appear here."
      />
    ) : (
      <div className="space-y-3">
        {interviews.map((iv, i) => (
          <motion.div
            key={iv.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 rounded-xl border border-(--line) hover:border-indigo-200 hover:bg-indigo-50/30 transition-colors"
          >
            <Avatar src={iv.avatarUrl} name={iv.candidateName} size={42} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-(--ink) truncate">
                {iv.candidateName}
              </p>
              <p className="text-xs text-(--muted) truncate">{iv.targetRole}</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-(--muted)">
              <span className="flex items-center gap-1 ih-mono">
                <CalendarClock size={13} /> {formatDate(iv.date)}
              </span>
              <span className="flex items-center gap-1 ih-mono">
                <Clock size={13} /> {iv.time}
              </span>
            </div>
            <Badge tone={statusTone[iv.status] || "slate"}>{iv.status}</Badge>
            {iv.meetingLink ? (
              <a
                href={iv.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 font-medium rounded-xl transition-all duration-200 text-xs px-3 py-1.5 bg-[var(--teal)] text-white hover:brightness-95 shadow-sm"
              >
                <Video size={13} /> Join
              </a>
            ) : (
              <Button size="sm" variant="subtle" disabled>
                <Video size={13} /> Scheduled
              </Button>
            )}
          </motion.div>
        ))}
      </div>
    )}
  </Card>
);

/* ---------------------------------------------------------------------------
 * Booking Requests
 * ------------------------------------------------------------------------- */

const BookingRequests = ({ requests, onAccept, onReject, actionLoadingId }) => (
  <Card className="p-6">
    <SectionHeader
      eyebrow="Inbox"
      title="Booking requests"
      action={<Badge tone="rose">{requests.length} pending</Badge>}
    />
    {requests.length === 0 ? (
      <EmptyState
        icon={Inbox}
        title="No pending requests"
        detail="New booking requests from candidates will show up here."
      />
    ) : (
      <div className="grid sm:grid-cols-2 gap-4">
        {requests.map((req, i) => {
          const busy = actionLoadingId === req.id;
          return (
            <motion.div
              key={req.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="p-4 rounded-xl border border-(--line) hover:shadow-md transition-shadow flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <Avatar src={req.avatarUrl} name={req.candidateName} size={38} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-(--ink) truncate">
                    {req.candidateName}
                  </p>
                  <p className="text-xs text-(--muted) truncate">
                    {req.targetRole}
                  </p>
                </div>
              </div>
              {req.slotStart && (
                <div className="flex flex-wrap items-center gap-3 text-xs text-(--muted) bg-slate-50 rounded-lg px-2.5 py-2">
                  <span className="flex items-center gap-1 ih-mono">
                    <CalendarClock size={12} /> {formatDate(req.slotStart)}
                  </span>
                  <span className="flex items-center gap-1 ih-mono">
                    <Clock size={12} /> {formatTimeRange(req.slotStart, req.slotEnd)}
                  </span>
                </div>
              )}
              {req.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {req.skills.slice(0, 5).map((s) => (
                    <Badge key={s} tone="slate">
                      {s}
                    </Badge>
                  ))}
                </div>
              )}
              {req.notes && (
                <p className="text-xs text-(--muted) line-clamp-2">{req.notes}</p>
              )}
              <p className="ih-mono text-[10px] text-slate-400">
                Requested {req.requestedAt}
              </p>
              <div className="flex items-center gap-2 mt-auto pt-1">
                {req.resumeUrl ? (
                  <a
                    href={req.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 font-medium rounded-xl transition-all duration-200 text-xs px-3 py-1.5 bg-[var(--canvas)] text-[var(--ink)] hover:bg-[#EBEDF7]"
                  >
                    <FileText size={13} /> Resume
                  </a>
                ) : (
                  <Button size="sm" variant="subtle" className="flex-1" disabled>
                    <FileText size={13} /> No Resume
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="primary"
                  disabled={busy}
                  onClick={() => onAccept(req.id)}
                  aria-label="Accept request"
                >
                  <CheckCircle2 size={13} />
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  disabled={busy}
                  onClick={() => onReject(req.id)}
                  aria-label="Reject request"
                >
                  <XCircle size={13} />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    )}
  </Card>
);

/* ---------------------------------------------------------------------------
 * Slot Management
 * ------------------------------------------------------------------------- */

const formatSlotTime = (startTime, endTime) => {
  const start = new Date(startTime);
  const end = new Date(endTime);

  const date = start.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const startTimeFormatted = start.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });

  const endTimeFormatted = end.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });

  return `${date} · ${startTimeFormatted} - ${endTimeFormatted}`;
};

const SlotManagement = ({ slots, onAddSlot, onDeleteSlot }) => {
  const available = slots.filter((s) => s.status === "Available");
  const booked = slots.filter((s) => s.status === "Booked");

  return (
    <Card className="p-6">
      <SectionHeader
        eyebrow="Availability"
        title="Slot management"
        action={
          <Button size="sm" variant="primary" onClick={onAddSlot}>
            <Plus size={20} />
            Add slot
          </Button>
        }
      />

      {/* Slot Summary */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="rounded-xl bg-teal-50 border border-teal-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-teal-700">Available</p>
              <p className="text-2xl font-bold text-teal-900 mt-1">
                {available.length}
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
              <CalendarClock size={18} className="text-teal-600" />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-indigo-700">Booked</p>
              <p className="text-2xl font-bold text-indigo-900 mt-1">
                {booked.length}
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
              <CheckCircle2 size={18} className="text-indigo-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Available Slots */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-semibold text-(--ink)">
              Available slots
            </p>
            <p className="text-xs text-(--muted) mt-0.5">
              Open for candidates to book
            </p>
          </div>

          <Badge tone="teal">{available.length} available</Badge>
        </div>

        {available.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-8 text-center">
            <CalendarClock size={22} className="mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-medium text-slate-600">
              No available slots
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Add a slot to make yourself available for interviews.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {available.map((slot) => (
              <div
                key={slot._id}
                className="group rounded-xl border border-teal-100 bg-teal-50/40 p-4 hover:border-teal-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
                      <CalendarClock size={17} className="text-teal-600" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-teal-900">
                        {new Date(slot.startTime).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>

                      <div className="flex items-center gap-1.5 mt-1">
                        <Clock size={13} className="text-teal-600" />

                        <p className="text-sm font-medium text-teal-800">
                          {new Date(slot.startTime).toLocaleTimeString(
                            "en-IN",
                            {
                              hour: "numeric",
                              minute: "2-digit",
                            },
                          )}

                          {" – "}

                          {new Date(slot.endTime).toLocaleTimeString("en-IN", {
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteSlot(slot._id)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                    aria-label="Delete slot"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <div className="mt-4 pt-3 border-t border-teal-100 flex items-center justify-between">
                  <span className="text-[11px] text-teal-700">
                    Interview availability
                  </span>

                  <Badge tone="teal">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                    Available
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booked Slots */}
      <div className="mt-7">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-semibold text-(--ink)">Booked slots</p>
            <p className="text-xs text-(--muted) mt-0.5">
              Slots already reserved by candidates
            </p>
          </div>

          <Badge tone="indigo">{booked.length} booked</Badge>
        </div>

        {booked.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-6 text-center">
            <CheckCircle2 size={20} className="mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-medium text-slate-600">
              No booked slots yet
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Booked interviews will appear here.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {booked.map((slot) => (
              <div
                key={slot.id}
                className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                    <CalendarClock size={17} className="text-indigo-600" />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold text-indigo-900">
                      {formatDate(slot.date)}
                    </p>

                    <p className="text-sm text-indigo-700 mt-1">{slot.time}</p>
                  </div>

                  <Badge tone="indigo">Booked</Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};

/* ---------------------------------------------------------------------------
 * Recent Feedback
 * ------------------------------------------------------------------------- */

const RecentFeedback = ({ feedback }) => (
  <Card className="p-6">
    <SectionHeader eyebrow="History" title="Recent feedback submitted" />
    <div className="space-y-4">
      {feedback.map((fb, i) => (
        <motion.div
          key={fb.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          className="p-4 rounded-xl border border-(--line) hover:bg-(--canvas) transition-colors"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar name={fb.candidateName} size={36} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-(--ink) truncate">
                  {fb.candidateName}
                </p>
                <p className="text-xs text-(--muted) truncate">
                  {fb.targetRole}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <RatingStars value={fb.rating} />
              <p className="ih-mono text-[10px] text-slate-400 mt-1">
                {formatDate(fb.date)}
              </p>
            </div>
          </div>
          <p className="text-sm text-(--muted) leading-relaxed mt-3">
            {fb.summary}
          </p>
        </motion.div>
      ))}
    </div>
  </Card>
);

/* ---------------------------------------------------------------------------
 * Quick Actions
 * ------------------------------------------------------------------------- */

const QuickActions = ({ onAction }) => {
  const actions = [
    { key: "addSlot", label: "Add slot", icon: Plus, accent: "#4338CA" },
    {
      key: "manageRequests",
      label: "Manage requests",
      icon: Inbox,
      accent: "#14B8A6",
    },
    {
      key: "upcoming",
      label: "Upcoming interviews",
      icon: CalendarClock,
      accent: "#F59E0B",
    },
    {
      key: "editProfile",
      label: "Edit profile",
      icon: Pencil,
      accent: "#E11D48",
    },
  ];
  return (
    <Card className="p-6">
      <SectionHeader eyebrow="Shortcuts" title="Quick actions" />
      <div className="grid grid-cols-2 gap-3">
        {actions.map(({ key, label, icon: Icon, accent }) => (
          <motion.button
            key={key}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onAction(key)}
            className="flex flex-col items-start gap-2.5 p-4 rounded-xl border border-(--line) text-left hover:shadow-md transition-shadow"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: `${accent}1A` }}
            >
              <Icon size={16} style={{ color: accent }} />
            </div>
            <span className="text-xs font-semibold text-(--ink) leading-tight">
              {label}
            </span>
          </motion.button>
        ))}
      </div>
    </Card>
  );
};

/* ---------------------------------------------------------------------------
 * Notifications Panel (in-page)
 * ------------------------------------------------------------------------- */

const NotificationsPanel = ({ notifications }) => (
  <Card className="p-6">
    <SectionHeader eyebrow="Updates" title="Notifications" />
    <div className="space-y-1 -mx-2">
      {notifications.map((n) => (
        <div
          key={n.id}
          className="flex items-start gap-3 px-2 py-2.5 rounded-lg hover:bg-(--canvas) transition-colors"
        >
          <span
            className={cx(
              "mt-1.5 w-1.5 h-1.5 rounded-full shrink-0",
              n.unread ? "bg-(--indigo)" : "bg-slate-200",
            )}
          />
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-(--ink)">{n.title}</p>
            <p className="text-xs text-(--muted) mt-0.5">{n.detail}</p>
            <p className="ih-mono text-[10px] text-slate-400 mt-1">{n.time}</p>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

/* ---------------------------------------------------------------------------
 * Empty state helper
 * ------------------------------------------------------------------------- */

const EmptyState = ({ icon: Icon, title, detail }) => (
  <div className="flex flex-col items-center justify-center text-center py-10 px-4">
    <div className="w-12 h-12 rounded-full bg-(--canvas) flex items-center justify-center mb-3">
      <Icon size={20} className="text-(--muted)" />
    </div>
    <p className="text-sm font-semibold text-(--ink)">{title}</p>
    <p className="text-xs text-(--muted) mt-1 max-w-xs">{detail}</p>
  </div>
);

/* ---------------------------------------------------------------------------
 * Footer
 * ------------------------------------------------------------------------- */

const Footer = () => (
  <footer className="border-t border-(--line) mt-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <span className="font-display text-xl font-medium tracking-tight text-[#1B1E3D]">
          Interview<span className="text-[#4A52A8]">Hub</span>
        </span>
      </div>
      <p className="text-xs text-(--muted)">
        © 2026 InterviewHub. All rights reserved.
      </p>
      <div className="flex items-center gap-5 text-xs text-(--muted)">
        <a href="#" className="hover:text-(--indigo) transition-colors">
          Help center
        </a>
        <a href="#" className="hover:text-(--indigo) transition-colors">
          Privacy
        </a>
        <a href="#" className="hover:text-(--indigo) transition-colors">
          Terms
        </a>
      </div>
    </div>
  </footer>
);

/* ---------------------------------------------------------------------------
 * Skeleton (loading state)
 * ------------------------------------------------------------------------- */

const DashboardSkeleton = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-pulse">
    <div className="h-40 rounded-2xl bg-slate-200/70" />
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-28 rounded-2xl bg-slate-200/70" />
      ))}
    </div>
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 h-64 rounded-2xl bg-slate-200/70" />
      <div className="h-64 rounded-2xl bg-slate-200/70" />
    </div>
  </div>
);

/* ---------------------------------------------------------------------------
 * Main Dashboard
 * ------------------------------------------------------------------------- */

export default function InterviewerDashboard() {
  const [loading, setLoading] = useState(true);
  const [interviewer, setInterviewer] = useState(null);
  const [stats, setStats] = useState({
    totalInterviews: 0,
    upcomingInterviews: 0,
    availableSlots: 0,
    averageRating: 0,
  });
  const [interviews, setInterviews] = useState([]);
  const [requests, setRequests] = useState([]);
  const [slots, setSlots] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showAddSlot, setShowAddSlot] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);

  useEffect(() => {
    let mounted = true;

    Promise.allSettled([
      interviewerService.getProfile(),
      interviewerService.getStats(),
      getBookingRequests("Accepted"),
      getBookingRequests("Pending"),
      getMySlots(),
      interviewerService.getFeedbackHistory(),
      interviewerService.getNotifications(),
    ]).then(([p, s, iv, req, sl, fb, notif]) => {
      if (!mounted) return;

      const acceptedList =
        iv.status === "fulfilled"
          ? (iv.value.requests || []).map(mapBookingToInterview)
          : [];
      const pendingList =
        req.status === "fulfilled"
          ? (req.value.requests || []).map(mapBookingToRequest)
          : [];
      const slotList = sl.status === "fulfilled" ? sl.value.slots || [] : [];

      if (p.status === "fulfilled") setInterviewer(p.value);
      setInterviews(acceptedList);
      setRequests(pendingList);
      setSlots(slotList);
      if (fb.status === "fulfilled") setFeedback(fb.value);
      if (notif.status === "fulfilled") setNotifications(notif.value);

      const baseStats =
        s.status === "fulfilled"
          ? s.value
          : {
              totalInterviews: 0,
              upcomingInterviews: 0,
              availableSlots: 0,
              averageRating: 0,
            };

      setStats({
        ...baseStats,
        upcomingInterviews: acceptedList.length,
        availableSlots: slotList.filter((item) => item.status === "Available")
          .length,
      });
      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const handleAccept = async (id) => {
    try {
      setActionLoadingId(id);
      const data = await acceptBookingRequest(id);
      const acceptedBooking = data.booking;
      const acceptedSlotId = acceptedBooking?.slot?._id || acceptedBooking?.slot;

      setRequests((prev) =>
        prev.filter(
          (r) => r.id !== id && (!acceptedSlotId || r.slotId !== acceptedSlotId),
        ),
      );

      if (acceptedBooking) {
        setInterviews((prev) => [
          mapBookingToInterview(acceptedBooking),
          ...prev,
        ]);
      }

      if (acceptedSlotId) {
        setSlots((prev) =>
          prev.map((slot) =>
            slot._id === acceptedSlotId ? { ...slot, status: "Booked" } : slot,
          ),
        );
      }

      setStats((prev) => ({
        ...prev,
        upcomingInterviews: prev.upcomingInterviews + 1,
        availableSlots: Math.max(0, prev.availableSlots - 1),
      }));

      toast.success("Booking request accepted");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to accept booking request",
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (id) => {
    try {
      setActionLoadingId(id);
      await rejectBookingRequest(id);
      setRequests((prev) => prev.filter((r) => r.id !== id));
      toast.success("Booking request rejected");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to reject booking request",
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleAddSlot = () => {
    setShowAddSlot(true);
  };

  const handleDeleteSlot = async (slotId) => {
    try {
      await deleteSlot(slotId);

      setSlots((prev) => prev.filter((slot) => slot._id !== slotId));

      toast.success("Slot deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete slot");
    }
  };

  const handleQuickAction = (key) => {
    const map = {
      addSlot: "Add slot",
      manageRequests: "Manage requests",
      upcoming: "Upcoming interviews",
      editProfile: "Edit profile",
    };
    showToast(`${map[key]} →`);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  // const [loading, setLoading] = useState(true);

  const currentUser = profile;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getMyProfile();
        // console.log(response);
        setProfile(response.user);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="ih-root min-h-screen">
        <FontLoader />
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="ih-root min-h-screen">
      <FontLoader />
      <Navbar />
      <main
        id="dashboard"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6"
      >
        <WelcomeSection currentUser={currentUser} />

        {!loading && <StatsGrid stats={stats} />}

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-6">
            <UpcomingInterviews interviews={interviews} />
            <BookingRequests
              requests={requests}
              onAccept={handleAccept}
              onReject={handleReject}
              actionLoadingId={actionLoadingId}
            />
            <SlotManagement
              slots={slots}
              onAddSlot={handleAddSlot}
              onDeleteSlot={handleDeleteSlot}
            />
            {showAddSlot && (
              <Slots
                onClose={() => setShowAddSlot(false)}
                onSlotCreated={(newSlot) => {
                  setSlots((prev) => [...prev, newSlot]);
                  toast.success("New slot added");
                }}
              />
            )}
          </div>

          <div className="space-y-6">
            <QuickActions onAction={handleAddSlot} />
            <ProfileCompletionCard
              currentUser={currentUser}
              onEdit={() => showToast("Edit profile →")}
            />

            {/* <NotificationsPanel notifications={notifications} /> */}
            <RecentFeedback feedback={feedback} />
          </div>
        </div>

        <Footer />
        {/* <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-(--ink) text-white text-sm px-4 py-2.5 rounded-xl shadow-lg z-50"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence> */}
      </main>
    </div>
  );
}
