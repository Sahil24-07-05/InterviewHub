import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { NavLink, Link } from "react-router-dom";
import { getMyProfile } from "../../services/api/profileService";
import { getMyBookings } from "../../services/api/bookingService";
import { getInterviewers } from "../../services/api/interviewerService";
import {
  Search,
  Calendar,
  Clock,
  Video,
  Star,
  CheckCircle2,
  TrendingUp,
  Upload,
  FileText,
  Target,
  Pencil,
  ChevronRight,
  Briefcase,
  Zap,
  ArrowUpRight,
  CheckCircleIcon,
  CalendarClock,
  XCircle,
  Hourglass,
  Loader2,
} from "lucide-react";
import Navbar from "../../components/Navbar";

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

const cx = (...cls) => cls.filter(Boolean).join(" ");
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

const QUICK_ACTIONS = [
  {
    label: "Browse Interviewers",
    to: "/candidate/interviewers",
    icon: Search,
    primary: true,
  },
  {
    label: "My Bookings",
    to: "/candidate/bookings",
    icon: Calendar,
    primary: false,
  },
  {
    label: "Book Interview",
    to: "/candidate/interviewers",
    icon: CalendarClock,
    primary: false,
  },
  {
    label: "Complete Profile",
    to: "/candidateprofile",
    icon: Pencil,
    primary: false,
  },
];

const formatBookingDate = (isoString) => {
  if (!isoString) return "—";
  return new Date(isoString).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatBookingTimeRange = (startIso, endIso) => {
  if (!startIso) return "—";
  const fmt = (iso) =>
    new Date(iso).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  return endIso ? `${fmt(startIso)} – ${fmt(endIso)}` : fmt(startIso);
};

/* --------------------------------- Navbar --------------------------------- */

/* ---------------------------- Welcome section ---------------------------- */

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
          Manage interviews, connect with interviewers, and track your placement
          journey.
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <Badge tone="teal" className="bg-white/10 text-teal-200">
            <Briefcase size={12} />{" "}
            {(currentUser?.candidateProfile?.degree || "Candidate").toUpperCase()}
          </Badge>
          <Badge tone="indigo" className="bg-white/10 text-indigo-100">
            <TrendingUp size={12} />{" "}
            {currentUser?.candidateProfile?.courseDuration || 0} yrs
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white/10 rounded-2xl px-5 py-4 backdrop-blur-sm border border-white/10 self-start">
        <Avatar
          src={currentUser?.profile?.avatar}
          name={currentUser?.fullName}
          size={56}
        />
        <div>
          <p className="font-semibold">{currentUser?.fullName}</p>
          <p className="text-xs text-white/60">
            {currentUser?.role
              ? currentUser.role.charAt(0).toUpperCase() +
                currentUser.role.slice(1)
              : "Candidate"}
          </p>
          <div className="flex items-center gap-1 mt-1">
            <Star size={12} className="fill-(--amber) text-(--amber)" />
            <span className="text-xs font-medium">
              {currentUser?.candidateProfile?.rating ?? 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

/* ------------------------------ Stats grid ------------------------------- */

function StatCard({ stat }) {
  const Icon = stat.icon;
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div
        className={`h-10 w-10 rounded-xl flex items-center justify-center ${stat.tint}`}
      >
        <Icon size={19} />
      </div>
      <p className="mt-4 text-2xl font-bold text-slate-900 ih-display">
        {stat.value}
        {stat.suffix && (
          <span className="text-sm font-medium text-slate-400">
            {stat.suffix}
          </span>
        )}
      </p>
      <p className="text-sm text-slate-500 mt-0.5">{stat.label}</p>
    </div>
  );
}

function StatsGrid({ stats }) {
  const items = [
    {
      label: "Total Interviews",
      value: String(stats.totalInterviews),
      icon: Briefcase,
      tint: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Upcoming Interviews",
      value: String(stats.upcomingInterviews),
      icon: Calendar,
      tint: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed Interviews",
      value: String(stats.completedInterviews),
      icon: CheckCircle2,
      tint: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Avg. Feedback Score",
      value: String(stats.avgFeedbackScore),
      suffix: "/10",
      icon: TrendingUp,
      tint: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((s) => (
        <StatCard key={s.label} stat={s} />
      ))}
    </section>
  );
}

/* -------------------------- Profile completion --------------------------- */

function ProfileCompletionCard({ currentUser }) {
  const tasks = [
    {
      id: "photo",
      label: "Upload photo",
      done: Boolean(currentUser?.profile?.avatar),
      icon: Upload,
    },
    {
      id: "resume",
      label: "Upload resume",
      done: Boolean(currentUser?.candidateProfile?.resumeUrl),
      icon: FileText,
    },
    {
      id: "skills",
      label: "Add skills",
      done: (currentUser?.candidateProfile?.skills?.length || 0) > 0,
      icon: Zap,
    },
    {
      id: "degree",
      label: "Add degree & college",
      done: Boolean(
        currentUser?.candidateProfile?.degree &&
          currentUser?.candidateProfile?.college,
      ),
      icon: Target,
    },
  ];

  const completedFields = [
    currentUser?.profile?.avatar,
    currentUser?.profile?.phone,
    currentUser?.profile?.bio,
    currentUser?.candidateProfile?.degree,
    currentUser?.candidateProfile?.college,
    currentUser?.candidateProfile?.graduationYear,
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
        {tasks.map((task) => {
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

/* --------------------------- Upcoming interview --------------------------- */

function StatusBadge({ status }) {
  const styles =
    status === "Accepted" || status === "Confirmed"
      ? "bg-emerald-50 text-emerald-600"
      : status === "Rejected"
        ? "bg-rose-50 text-rose-600"
        : "bg-amber-50 text-amber-600";
  return (
    <span
      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles}`}
    >
      {status}
    </span>
  );
}

function UpcomingInterviewCard({ booking }) {
  if (!booking) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="ih-display font-semibold text-slate-900">
            Upcoming interview
          </h3>
          <Link
            to="/candidate/bookings"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            My Bookings →
          </Link>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <CalendarClock size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-800">
                No upcoming interviews scheduled
              </p>
              <p className="text-xs text-slate-500">
                Book an available slot with an interviewer to get started.
              </p>
            </div>
          </div>
          <Link
            to="/candidate/interviewers"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold px-4 py-2.5 hover:bg-indigo-700 transition-colors shrink-0"
          >
            Find Interviewers
          </Link>
        </div>
      </div>
    );
  }

  const interviewer = booking.interviewer || {};
  const slot = booking.slot || {};
  const roleCompany = [
    booking.targetRole || interviewer.interviewerProfile?.designation,
    interviewer.interviewerProfile?.company,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="ih-display font-semibold text-slate-900">
          {booking.status === "Accepted"
            ? "Upcoming interview"
            : "Latest booking request"}
        </h3>
        <StatusBadge
          status={booking.status === "Accepted" ? "Confirmed" : booking.status}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <Avatar
            src={interviewer.profile?.avatar}
            name={interviewer.fullName || "Interviewer"}
            size={48}
          />
          <div className="min-w-0">
            <p className="font-semibold text-slate-800 truncate">
              {interviewer.fullName || "Interviewer"}
            </p>
            <p className="text-sm text-slate-500 truncate">
              {roleCompany || "Mock Interview"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 sm:border-l sm:border-slate-100 sm:pl-4">
          <span className="flex items-center gap-1.5">
            <Calendar size={15} className="text-slate-400" />{" "}
            {formatBookingDate(slot.startTime)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={15} className="text-slate-400" />{" "}
            {formatBookingTimeRange(slot.startTime, slot.endTime)}
          </span>
        </div>

        {booking.status === "Accepted" && booking.meetingLink ? (
          <a
            href={booking.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold px-4 py-2.5 hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 shrink-0"
          >
            <Video size={15} /> Join meeting
          </a>
        ) : (
          <Link
            to="/candidate/bookings"
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-50 text-indigo-700 text-sm font-semibold px-4 py-2.5 hover:bg-indigo-100 transition-all duration-200 shrink-0"
          >
            View booking
          </Link>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ Interviewers ------------------------------ */

function InterviewerCard({ interviewer }) {
  const skills = interviewer.interviewerProfile?.expertise || [];
  const experience = interviewer.interviewerProfile?.yearsOfExperience ?? 0;
  const rating = interviewer.interviewerProfile?.rating ?? 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-center gap-3">
        <Avatar
          src={interviewer.profile?.avatar}
          name={interviewer.fullName}
          size={48}
        />
        <div className="min-w-0">
          <p className="font-semibold text-slate-800 truncate">
            {interviewer.fullName}
          </p>
          <p className="text-sm text-slate-500 truncate">
            {interviewer.interviewerProfile?.company ||
              interviewer.interviewerProfile?.designation ||
              "Interviewer"}
          </p>
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-500 flex items-center gap-1.5">
        <Briefcase size={14} className="text-slate-400" /> {experience} yrs
        experience
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5 min-h-[26px]">
        {skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="text-xs font-medium px-2 py-1 rounded-full bg-slate-100 text-slate-600"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
        <span className="flex items-center gap-1 text-sm font-semibold text-slate-700">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          {Number(rating).toFixed(1)}
        </span>
        <NavLink
          to={`/candidate/interviewers/${interviewer._id}`}
          className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:gap-1.5 transition-all duration-200"
        >
          View profile <ChevronRight size={14} />
        </NavLink>
      </div>
    </div>
  );
}

function BrowseInterviewers({ interviewers }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="ih-display font-semibold text-slate-900">
          Browse interviewers
        </h3>
        <NavLink
          to="/candidate/interviewers"
          className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:gap-1.5 transition-all duration-200"
        >
          See all <ChevronRight size={14} />
        </NavLink>
      </div>

      {interviewers.length === 0 ? (
        <p className="text-sm text-slate-500 py-6 text-center rounded-xl bg-slate-50">
          No interviewers available yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {interviewers.slice(0, 3).map((iv) => (
            <InterviewerCard key={iv._id} interviewer={iv} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------ Recent feedback ---------------------------- */

function RecentFeedback() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="ih-display font-semibold text-slate-900">
          Recent feedback
        </h3>
      </div>
      <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
        No interview feedback yet. Feedback shared by interviewers after your
        mock interviews will appear here.
      </div>
    </div>
  );
}
/* ------------------------------- Quick actions ----------------------------- */

function QuickActions() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <h3 className="ih-display font-semibold text-slate-900 mb-4">
        Quick actions
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              to={action.to}
              className={`flex flex-col items-start gap-2.5 rounded-xl p-3.5 text-left text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                action.primary
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Icon size={17} />
              <span className="leading-tight">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------------------- Notifications panel -------------------------- */

const NOTIF_STYLES = {
  Accepted: {
    icon: CheckCircle2,
    tint: "bg-emerald-50 text-emerald-600",
    title: "Booking accepted",
  },
  Rejected: {
    icon: XCircle,
    tint: "bg-rose-50 text-rose-600",
    title: "Booking declined",
  },
  Pending: {
    icon: Hourglass,
    tint: "bg-amber-50 text-amber-600",
    title: "Request pending",
  },
};

function NotificationsPanel({ bookings }) {
  const notifications = bookings.slice(0, 4).map((b) => {
    const interviewerName = b.interviewer?.fullName || "an interviewer";
    const slotDate = formatBookingDate(b.slot?.startTime);
    const detail =
      b.status === "Accepted"
        ? `${interviewerName} confirmed your slot on ${slotDate}.`
        : b.status === "Rejected"
          ? `${interviewerName} declined your request for ${slotDate}.`
          : `Waiting for ${interviewerName} to review ${slotDate}.`;

    return {
      id: b._id,
      status: b.status,
      detail,
      time: formatBookingDate(b.updatedAt || b.createdAt),
    };
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="ih-display font-semibold text-slate-900">
          Notifications
        </h3>
        <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5">
          {notifications.length} recent
        </span>
      </div>

      {notifications.length === 0 ? (
        <p className="text-sm text-slate-500 rounded-xl bg-slate-50 p-4 text-center">
          No notifications yet.
        </p>
      ) : (
        <ul className="space-y-3">
          {notifications.map((n) => {
            const meta = NOTIF_STYLES[n.status] || NOTIF_STYLES.Pending;
            const Icon = meta.icon;
            return (
              <li key={n.id} className="flex gap-3">
                <span
                  className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${meta.tint}`}
                >
                  <Icon size={14} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800">
                    {meta.title}
                  </p>
                  <p className="text-sm text-slate-500 truncate">{n.detail}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Link
        to="/candidate/bookings"
        className="mt-4 w-full text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors duration-200 flex items-center justify-center gap-1"
      >
        View all bookings <ArrowUpRight size={14} />
      </Link>
    </div>
  );
}

/* ---------------------------------- Footer --------------------------------- */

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

/* ---------------------------------- Page ----------------------------------- */

export default function CandidateDashboard() {
  const [profile, setProfile] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [interviewers, setInterviewers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [referenceNow, setReferenceNow] = useState(() => Date.now());

  const currentUser = profile;

  useEffect(() => {
    let mounted = true;

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [profileRes, bookingsRes, interviewersRes] =
          await Promise.allSettled([
            getMyProfile(),
            getMyBookings(),
            getInterviewers(),
          ]);

        if (!mounted) return;

        if (profileRes.status === "fulfilled") {
          setProfile(profileRes.value.user);
        }
        if (bookingsRes.status === "fulfilled") {
          setBookings(bookingsRes.value.bookings || []);
        }
        if (interviewersRes.status === "fulfilled") {
          setInterviewers(interviewersRes.value.interviewers || []);
        }
        setReferenceNow(Date.now());
      } catch (error) {
        console.error(error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchDashboardData();

    return () => {
      mounted = false;
    };
  }, []);

  const stats = useMemo(() => {
    const accepted = bookings.filter((b) => b.status === "Accepted");
    const upcoming = accepted.filter((b) => {
      const endMs = new Date(
        b.slot?.endTime || b.slot?.startTime || 0,
      ).getTime();
      return endMs >= referenceNow;
    });
    const completed = accepted.filter((b) => {
      const endMs = new Date(
        b.slot?.endTime || b.slot?.startTime || 0,
      ).getTime();
      return endMs < referenceNow;
    });

    return {
      totalInterviews: accepted.length,
      upcomingInterviews: upcoming.length,
      completedInterviews: completed.length,
      avgFeedbackScore: 0,
    };
  }, [bookings, referenceNow]);

  const highlightedBooking = useMemo(() => {
    const upcomingAccepted = bookings
      .filter((b) => {
        if (b.status !== "Accepted") return false;
        const endMs = new Date(
          b.slot?.endTime || b.slot?.startTime || 0,
        ).getTime();
        return endMs >= referenceNow;
      })
      .sort(
        (a, b) =>
          new Date(a.slot?.startTime || 0).getTime() -
          new Date(b.slot?.startTime || 0).getTime(),
      );

    if (upcomingAccepted.length > 0) return upcomingAccepted[0];

    const pending = bookings.filter((b) => b.status === "Pending");
    return pending[0] || null;
  }, [bookings, referenceNow]);

  return (
    <div className="ih-root min-h-screen bg-slate-50">
      <FontLoader />
      <Navbar />

      <main
        id="dashboard"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6"
      >
        {loading ? (
          <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-20 text-sm text-slate-500">
            <Loader2 size={18} className="animate-spin text-indigo-600" />
            Loading your dashboard...
          </div>
        ) : (
          <>
            <WelcomeSection currentUser={currentUser} />

            <StatsGrid stats={stats} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <UpcomingInterviewCard booking={highlightedBooking} />
                <BrowseInterviewers interviewers={interviewers} />
                <QuickActions />
                <RecentFeedback />
              </div>

              <div id="profile" className="space-y-6">
                <ProfileCompletionCard currentUser={currentUser} />
                <NotificationsPanel bookings={bookings} />
              </div>
            </div>
          </>
        )}
        <Footer />
      </main>
    </div>
  );
}
