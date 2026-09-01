import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import { getMyProfile } from "../../services/api/profileService";
import {
  Search,
  Bell,
  LogOut,
  ChevronDown,
  Calendar,
  Clock,
  Video,
  Star,
  Users,
  Award,
  CheckCircle2,
  TrendingUp,
  Upload,
  FileText,
  Target,
  Pencil,
  ChevronRight,
  Briefcase,
  MessageSquare,
  Zap,
  BarChart3,
  MapPin,
  X,
  Menu,
  ArrowUpRight,
  Check,
  CheckCircleIcon,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";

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

const STATS = [
  {
    label: "Total Interviews",
    value: "0",
    icon: Briefcase,
    tint: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "Upcoming Interviews",
    value: "0",
    icon: Calendar,
    tint: "bg-amber-50 text-amber-600",
  },
  {
    label: "Completed Interviews",
    value: "0",
    icon: CheckCircle2,
    tint: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Avg. Feedback Score",
    value: "0",
    suffix: "/10",
    icon: TrendingUp,
    tint: "bg-violet-50 text-violet-600",
  },
];

const PROFILE_TASKS = [
  { id: "photo", label: "Upload photo", done: false, icon: Upload },
  { id: "resume", label: "Upload resume", done: false, icon: FileText },
  { id: "skills", label: "Add skills", done: false, icon: Zap },
  { id: "role", label: "Add target role", done: false, icon: Target },
];

const UPCOMING_INTERVIEW = {
  interviewer: "Rohan Mehta",
  company: "Amazon",
  role: "SDE-2 Mock — System Design",
  date: "July 7, 2026",
  time: "5:30 PM – 6:30 PM IST",
  status: "Confirmed",
  avatar:
    "https://api.dicebear.com/7.x/notionists/svg?seed=Rohan&backgroundColor=F1F5F9",
};

const INTERVIEWERS = [
  {
    id: 1,
    name: "Priya Nair",
    company: "Google",
    experience: "7 yrs experience",
    skills: ["DSA", "System Design"],
    rating: 4.9,
    avatar:
      "https://api.dicebear.com/7.x/notionists/svg?seed=Priya&backgroundColor=EEF2FF",
  },
  {
    id: 2,
    name: "Karan Malhotra",
    company: "Microsoft",
    experience: "6 yrs experience",
    skills: ["React", "Frontend"],
    rating: 4.8,
    avatar:
      "https://api.dicebear.com/7.x/notionists/svg?seed=Karan&backgroundColor=F1F5F9",
  },
  {
    id: 3,
    name: "Sara Iyer",
    company: "Flipkart",
    experience: "5 yrs experience",
    skills: ["Node.js", "APIs"],
    rating: 4.7,
    avatar:
      "https://api.dicebear.com/7.x/notionists/svg?seed=Sara&backgroundColor=FEF3C7",
  },
];

const RECENT_FEEDBACK = {
  interviewer: "Vikram Rao",
  company: "Adobe",
  date: "June 28, 2026",
  overall: 8.6,
  scores: [
    { label: "Technical", value: 8.8, icon: BarChart3 },
    { label: "Communication", value: 8.2, icon: MessageSquare },
    { label: "Problem Solving", value: 9.0, icon: Zap },
    { label: "Confidence", value: 8.4, icon: TrendingUp },
  ],
  summary:
    "Strong grasp of core data structures and clear articulation of trade-offs. Focus next on structuring answers with a brief plan before diving in.",
};

const NOTIFICATIONS = [
  {
    id: 1,
    type: "booking",
    title: "Booking accepted",
    detail: "Rohan Mehta confirmed your System Design slot.",
    time: "2h ago",
  },
  {
    id: 2,
    type: "feedback",
    title: "Feedback received",
    detail: "Vikram Rao shared feedback for your Adobe mock.",
    time: "1d ago",
  },
  {
    id: 3,
    type: "reminder",
    title: "Interview reminder",
    detail: "Your interview with Rohan Mehta is in 4 days.",
    time: "1d ago",
  },
];

const QUICK_ACTIONS = [
  { label: "Browse Interviewers", icon: Search, primary: true },
  { label: "Book Interview", icon: Calendar, primary: false },
  { label: "View Feedback", icon: FileText, primary: false },
  { label: "Complete Profile", icon: Pencil, primary: false },
];

/* --------------------------------- Utils --------------------------------- */

const today = new Date("2026-07-03T09:00:00");
const formattedDate = today.toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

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
            {currentUser?.candidateProfile?.degree.toUpperCase()}
          </Badge>
          <Badge tone="indigo" className="bg-white/10 text-indigo-100">
            <TrendingUp size={12} />{" "}
            {currentUser?.candidateProfile?.courseDuration} yrs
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
            {currentUser?.role?.charAt(0).toUpperCase() +
              currentUser?.role?.slice(1)}
          </p>
          <div className="flex items-center gap-1 mt-1">
            <Star size={12} className="fill-(--amber) text-(--amber)" />
            <span className="text-xs font-medium">
              {currentUser?.candidateProfile.rating}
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

function StatsGrid() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map((s) => (
        <StatCard key={s.label} stat={s} />
      ))}
    </section>
  );
}

/* -------------------------- Profile completion --------------------------- */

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

/* --------------------------- Upcoming interview --------------------------- */

function StatusBadge({ status }) {
  const styles =
    status === "Confirmed"
      ? "bg-emerald-50 text-emerald-600"
      : "bg-amber-50 text-amber-600";
  return (
    <span
      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles}`}
    >
      {status}
    </span>
  );
}

function UpcomingInterviewCard() {
  const iv = UPCOMING_INTERVIEW;
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="ih-display font-semibold text-slate-900">
          Upcoming interview
        </h3>
        <StatusBadge status={iv.status} />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <img
            src={iv.avatar}
            alt={iv.interviewer}
            className="h-12 w-12 rounded-full bg-slate-100 object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-slate-800 truncate">
              {iv.interviewer}
            </p>
            <p className="text-sm text-slate-500 truncate">
              {iv.role} · {iv.company}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 sm:border-l sm:border-slate-100 sm:pl-4">
          <span className="flex items-center gap-1.5">
            <Calendar size={15} className="text-slate-400" /> {iv.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={15} className="text-slate-400" /> {iv.time}
          </span>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold px-4 py-2.5 hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 shrink-0">
          <Video size={15} /> Join meeting
        </button>
      </div>
    </div>
  );
}

/* ------------------------------ Interviewers ------------------------------ */

function InterviewerCard({ interviewer }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-center gap-3">
        <img
          src={interviewer.avatar}
          alt={interviewer.name}
          className="h-12 w-12 rounded-full bg-slate-100 object-cover"
        />
        <div className="min-w-0">
          <p className="font-semibold text-slate-800 truncate">
            {interviewer.name}
          </p>
          <p className="text-sm text-slate-500 truncate">
            {interviewer.company}
          </p>
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-500 flex items-center gap-1.5">
        <Briefcase size={14} className="text-slate-400" />{" "}
        {interviewer.experience}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {interviewer.skills.map((skill) => (
          <span
            key={skill}
            className="text-xs font-medium px-2 py-1 rounded-full bg-slate-100 text-slate-600"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-100">
        <span className="flex items-center gap-1 text-sm font-semibold text-slate-700">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          {interviewer.rating}
        </span>
        <NavLink
          to="/interviewersdetails"
          className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:gap-1.5 transition-all duration-200"
        >
          View profile <ChevronRight size={14} />
        </NavLink>
      </div>
    </div>
  );
}

function BrowseInterviewers() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="ih-display font-semibold text-slate-900">
          Browse interviewers
        </h3>
        <NavLink
          to="/candidate/Interviewers"
          className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:gap-1.5 transition-all duration-200"
        >
          See all <ChevronRight size={14} />
        </NavLink>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {INTERVIEWERS.map((iv) => (
          <InterviewerCard key={iv.id} interviewer={iv} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ Recent feedback ---------------------------- */

function ScoreBar({ score }) {
  const Icon = score.icon;
  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1.5">
        <span className="flex items-center gap-1.5 text-slate-500">
          <Icon size={14} className="text-slate-400" /> {score.label}
        </span>
        <span className="font-semibold text-slate-700">{score.value}/10</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-indigo-500 transition-all duration-500"
          style={{ width: `${score.value * 10}%` }}
        />
      </div>
    </div>
  );
}

function RecentFeedback() {
  const fb = RECENT_FEEDBACK;
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="ih-display font-semibold text-slate-900">
            Recent feedback
          </h3>
          <p className="text-sm text-slate-500 mt-0.5">
            {fb.interviewer} · {fb.company} · {fb.date}
          </p>
        </div>
        <div className="text-center shrink-0">
          <p className="ih-display text-2xl font-bold text-emerald-600">
            {fb.overall}
          </p>
          <p className="text-xs text-slate-400">Overall</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        {fb.scores.map((s) => (
          <ScoreBar key={s.label} score={s} />
        ))}
      </div>

      <p className="mt-5 text-sm text-slate-500 leading-relaxed border-t border-slate-100 pt-4">
        {fb.summary}
      </p>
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
            <button
              key={action.label}
              className={`flex flex-col items-start gap-2.5 rounded-xl p-3.5 text-left text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                action.primary
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Icon size={17} />
              <span className="leading-tight">{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------------------- Notifications panel -------------------------- */

const NOTIF_STYLES = {
  booking: { icon: CheckCircle2, tint: "bg-emerald-50 text-emerald-600" },
  feedback: { icon: FileText, tint: "bg-indigo-50 text-indigo-600" },
  reminder: { icon: Bell, tint: "bg-amber-50 text-amber-600" },
};

function NotificationsPanel() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="ih-display font-semibold text-slate-900">
          Notifications
        </h3>
        <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full px-2 py-0.5">
          {NOTIFICATIONS.length} new
        </span>
      </div>

      <ul className="space-y-3">
        {NOTIFICATIONS.map((n) => {
          const meta = NOTIF_STYLES[n.type];
          const Icon = meta.icon;
          return (
            <li key={n.id} className="flex gap-3">
              <span
                className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${meta.tint}`}
              >
                <Icon size={14} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-800">{n.title}</p>
                <p className="text-sm text-slate-500 truncate">{n.detail}</p>
                <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <button className="mt-4 w-full text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors duration-200 flex items-center justify-center gap-1">
        View all notifications <ArrowUpRight size={14} />
      </button>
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
  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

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
  return (
    <div className="ih-root min-h-screen bg-slate-50">
      <FontLoader />
      <Navbar />

      <main
        id="dashboard"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6"
      >
        <WelcomeSection currentUser={currentUser} />

        <StatsGrid />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <UpcomingInterviewCard />
            <BrowseInterviewers />
            <QuickActions />
            <RecentFeedback />
          </div>

          <div id="profile" className="space-y-6">
            <ProfileCompletionCard currentUser={currentUser} />
            <NotificationsPanel />
          </div>
        </div>
        <Footer />
      </main>
    </div>
  );
}
