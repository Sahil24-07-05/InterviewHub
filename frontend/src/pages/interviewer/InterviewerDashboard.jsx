import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
      "bg-white rounded-2xl border border-[var(--line)]",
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
        <p className="ih-mono text-[11px] tracking-widest uppercase text-[var(--teal)] mb-1">
          {eyebrow}
        </p>
      )}
      <h2 className="ih-display text-lg font-semibold text-[var(--ink)]">
        {title}
      </h2>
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
  const initials = useMemo(
    () =>
      name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join(""),
    [name],
  );
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        style={{ width: size, height: size }}
        className="rounded-full object-cover border border-[var(--line)]"
      />
    );
  }
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full bg-[var(--indigo-deep)] text-white flex items-center justify-center text-sm font-semibold"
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
            ? "fill-[var(--amber)] text-[var(--amber)]"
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

const WelcomeSection = ({ interviewer }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--indigo-deep)] via-[var(--ink)] to-[#1B1440] text-white p-6 sm:p-8"
  >
    <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[var(--teal)]/20 blur-3xl" />
    <div className="absolute -left-10 -bottom-16 w-56 h-56 rounded-full bg-[var(--indigo)]/30 blur-3xl" />

    <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <div>
        <p className="ih-mono text-[11px] tracking-widest uppercase text-teal-300 mb-2">
          Welcome back
        </p>
        <h1 className="ih-display text-2xl sm:text-3xl font-bold">
          Good to see you, {interviewer.name.split(" ")[0]}
        </h1>
        <p className="text-white/70 text-sm mt-2 max-w-lg">
          You're helping shape careers, one interview at a time. Keep the
          momentum going — candidates are counting on your feedback this week.
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <Badge tone="teal" className="bg-white/10 text-teal-200">
            <Briefcase size={12} /> {interviewer.company}
          </Badge>
          <Badge tone="indigo" className="bg-white/10 text-indigo-100">
            <TrendingUp size={12} /> {interviewer.experienceYears} yrs
            experience
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white/10 rounded-2xl px-5 py-4 backdrop-blur-sm border border-white/10 self-start">
        <Avatar src={interviewer.photoUrl} name={interviewer.name} size={56} />
        <div>
          <p className="font-semibold">{interviewer.name}</p>
          <p className="text-xs text-white/60">{interviewer.title}</p>
          <div className="flex items-center gap-1 mt-1">
            <Star
              size={12}
              className="fill-[var(--amber)] text-[var(--amber)]"
            />
            <span className="text-xs font-medium">{interviewer.rating}</span>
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
      <p className="ih-display text-2xl font-bold text-[var(--ink)]">{value}</p>
      <p className="text-xs text-[var(--muted)] mt-1">{label}</p>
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

const ProfileCard = ({ interviewer, onEdit }) => (
  <Card className="p-6">
    <div className="flex items-center justify-between mb-5">
      <p className="ih-mono text-[11px] tracking-widest uppercase text-[var(--teal)]">
        My profile
      </p>
      <button
        onClick={onEdit}
        className="text-[var(--muted)] hover:text-[var(--indigo)] transition-colors"
        aria-label="Edit profile"
      >
        <Pencil size={15} />
      </button>
    </div>

    <div className="flex flex-col items-center text-center">
      <div className="relative">
        <Avatar src={interviewer.photoUrl} name={interviewer.name} size={80} />
        {interviewer.verified && (
          <BadgeCheck
            size={20}
            className="absolute -bottom-1 -right-1 text-[var(--teal)] bg-white rounded-full"
          />
        )}
      </div>
      <h3 className="ih-display font-semibold text-base mt-3">
        {interviewer.name}
      </h3>
      <p className="text-xs text-[var(--muted)]">{interviewer.title}</p>

      <div className="flex items-center gap-3 mt-3 text-xs text-[var(--muted)]">
        <span className="flex items-center gap-1">
          <Briefcase size={12} /> {interviewer.company}
        </span>
        <span className="flex items-center gap-1">
          <MapPin size={12} /> {interviewer.location}
        </span>
      </div>

      <div className="flex items-center gap-1 mt-2">
        <RatingStars value={interviewer.rating} />
        <span className="text-xs text-[var(--muted)] ml-1">
          {interviewer.rating} rating
        </span>
      </div>
    </div>

    <div className="h-px bg-[var(--line)] my-5" />

    <div className="mb-4">
      <p className="text-[11px] font-semibold text-[var(--muted)] uppercase tracking-wide mb-2">
        Experience
      </p>
      <p className="text-sm text-[var(--ink)]">
        {interviewer.experienceYears} years in the industry
      </p>
    </div>

    <div className="mb-4">
      <p className="text-[11px] font-semibold text-[var(--muted)] uppercase tracking-wide mb-2">
        Skills
      </p>
      <div className="flex flex-wrap gap-1.5">
        {interviewer.skills.map((skill) => (
          <Badge key={skill} tone="indigo">
            {skill}
          </Badge>
        ))}
      </div>
    </div>

    <div className="mb-5">
      <p className="text-[11px] font-semibold text-[var(--muted)] uppercase tracking-wide mb-2">
        Bio
      </p>
      <p className="text-sm text-[var(--muted)] leading-relaxed">
        {interviewer.bio}
      </p>
    </div>

    <Button variant="ghost" className="w-full" onClick={onEdit}>
      <Pencil size={14} /> Edit profile
    </Button>
  </Card>
);

/* ---------------------------------------------------------------------------
 * Upcoming Interviews
 * ------------------------------------------------------------------------- */

const statusTone = { Confirmed: "teal", Pending: "amber", Completed: "slate" };

const UpcomingInterviews = ({ interviews }) => (
  <Card className="p-6">
    <SectionHeader eyebrow="Schedule" title="Upcoming interviews" />
    <div className="space-y-3">
      {interviews.map((iv, i) => (
        <motion.div
          key={iv.id}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: i * 0.04 }}
          className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 rounded-xl border border-[var(--line)] hover:border-indigo-200 hover:bg-indigo-50/30 transition-colors"
        >
          <Avatar name={iv.candidateName} size={42} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[var(--ink)] truncate">
              {iv.candidateName}
            </p>
            <p className="text-xs text-[var(--muted)] truncate">
              {iv.targetRole}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--muted)]">
            <span className="flex items-center gap-1 ih-mono">
              <CalendarClock size={13} /> {formatDate(iv.date)}
            </span>
            <span className="flex items-center gap-1 ih-mono">
              <Clock size={13} /> {iv.time}
            </span>
          </div>
          <Badge tone={statusTone[iv.status] || "slate"}>{iv.status}</Badge>
          <Button size="sm" variant="teal">
            <Video size={13} /> Join
          </Button>
        </motion.div>
      ))}
    </div>
  </Card>
);

/* ---------------------------------------------------------------------------
 * Booking Requests
 * ------------------------------------------------------------------------- */

const BookingRequests = ({ requests, onAccept, onReject }) => (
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
        {requests.map((req, i) => (
          <motion.div
            key={req.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="p-4 rounded-xl border border-[var(--line)] hover:shadow-md transition-shadow flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <Avatar name={req.candidateName} size={38} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--ink)] truncate">
                  {req.candidateName}
                </p>
                <p className="text-xs text-[var(--muted)] truncate">
                  {req.targetRole}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {req.skills.map((s) => (
                <Badge key={s} tone="slate">
                  {s}
                </Badge>
              ))}
            </div>
            <p className="ih-mono text-[10px] text-slate-400">
              {req.requestedAt}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <Button size="sm" variant="subtle" className="flex-1">
                <FileText size={13} /> Resume
              </Button>
              <Button
                size="sm"
                variant="primary"
                onClick={() => onAccept(req.id)}
              >
                <CheckCircle2 size={13} />
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => onReject(req.id)}
              >
                <XCircle size={13} />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    )}
  </Card>
);

/* ---------------------------------------------------------------------------
 * Slot Management
 * ------------------------------------------------------------------------- */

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
            <Plus size={14} /> Add slot
          </Button>
        }
      />

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide mb-3">
            Available ({available.length})
          </p>
          <div className="space-y-2">
            {available.map((slot) => (
              <div
                key={slot.id}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-teal-50/60 border border-teal-100"
              >
                <span className="ih-mono text-xs text-teal-800">
                  {formatDate(slot.date)} · {slot.time}
                </span>
                <button
                  onClick={() => onDeleteSlot(slot.id)}
                  className="text-teal-700/60 hover:text-rose-500 transition-colors"
                  aria-label="Delete slot"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide mb-3">
            Booked ({booked.length})
          </p>
          <div className="space-y-2">
            {booked.map((slot) => (
              <div
                key={slot.id}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-indigo-50/60 border border-indigo-100"
              >
                <span className="ih-mono text-xs text-indigo-800">
                  {formatDate(slot.date)} · {slot.time}
                </span>
                <Badge tone="indigo">Booked</Badge>
              </div>
            ))}
          </div>
        </div>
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
          className="p-4 rounded-xl border border-[var(--line)] hover:bg-[var(--canvas)] transition-colors"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar name={fb.candidateName} size={36} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--ink)] truncate">
                  {fb.candidateName}
                </p>
                <p className="text-xs text-[var(--muted)] truncate">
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
          <p className="text-sm text-[var(--muted)] leading-relaxed mt-3">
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
            className="flex flex-col items-start gap-2.5 p-4 rounded-xl border border-[var(--line)] text-left hover:shadow-md transition-shadow"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: `${accent}1A` }}
            >
              <Icon size={16} style={{ color: accent }} />
            </div>
            <span className="text-xs font-semibold text-[var(--ink)] leading-tight">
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
          className="flex items-start gap-3 px-2 py-2.5 rounded-lg hover:bg-[var(--canvas)] transition-colors"
        >
          <span
            className={cx(
              "mt-1.5 w-1.5 h-1.5 rounded-full shrink-0",
              n.unread ? "bg-[var(--indigo)]" : "bg-slate-200",
            )}
          />
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[var(--ink)]">
              {n.title}
            </p>
            <p className="text-xs text-[var(--muted)] mt-0.5">{n.detail}</p>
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
    <div className="w-12 h-12 rounded-full bg-[var(--canvas)] flex items-center justify-center mb-3">
      <Icon size={20} className="text-[var(--muted)]" />
    </div>
    <p className="text-sm font-semibold text-[var(--ink)]">{title}</p>
    <p className="text-xs text-[var(--muted)] mt-1 max-w-xs">{detail}</p>
  </div>
);

/* ---------------------------------------------------------------------------
 * Footer
 * ------------------------------------------------------------------------- */

const Footer = () => (
  <footer className="border-t border-[var(--line)] mt-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[var(--indigo)] to-[var(--indigo-deep)] flex items-center justify-center">
          <Sparkles size={12} className="text-white" />
        </div>
        <span className="ih-display text-sm font-semibold text-[var(--ink)]">
          InterviewHub
        </span>
      </div>
      <p className="text-xs text-[var(--muted)]">
        © 2026 InterviewHub. All rights reserved.
      </p>
      <div className="flex items-center gap-5 text-xs text-[var(--muted)]">
        <a href="#" className="hover:text-[var(--indigo)] transition-colors">
          Help center
        </a>
        <a href="#" className="hover:text-[var(--indigo)] transition-colors">
          Privacy
        </a>
        <a href="#" className="hover:text-[var(--indigo)] transition-colors">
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
  const [stats, setStats] = useState(null);
  const [interviews, setInterviews] = useState([]);
  const [requests, setRequests] = useState([]);
  const [slots, setSlots] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      interviewerService.getProfile(),
      interviewerService.getStats(),
      interviewerService.getUpcomingInterviews(),
      interviewerService.getBookingRequests(),
      interviewerService.getSlots(),
      interviewerService.getFeedbackHistory(),
      interviewerService.getNotifications(),
    ]).then(([p, s, iv, req, sl, fb, notif]) => {
      if (!mounted) return;
      setInterviewer(p);
      setStats(s);
      setInterviews(iv);
      setRequests(req);
      setSlots(sl);
      setFeedback(fb);
      setNotifications(notif);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(null), 2200);
  };

  const handleAccept = (id) => {
    interviewerService.acceptRequest(id).then(() => {
      setRequests((prev) => prev.filter((r) => r.id !== id));
      showToast("Booking request accepted");
    });
  };

  const handleReject = (id) => {
    interviewerService.rejectRequest(id).then(() => {
      setRequests((prev) => prev.filter((r) => r.id !== id));
      showToast("Booking request declined");
    });
  };

  const handleAddSlot = () => {
    interviewerService
      .addSlot({ date: "2026-07-10", time: "2:00 PM" })
      .then((slot) => {
        setSlots((prev) => [...prev, slot]);
        showToast("New slot added");
      });
  };

  const handleDeleteSlot = (id) => {
    interviewerService.deleteSlot(id).then(() => {
      setSlots((prev) => prev.filter((s) => s.id !== id));
      showToast("Slot removed");
    });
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
      <Navbar />;
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <WelcomeSection interviewer={interviewer} />
        <StatsGrid stats={stats} />

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-6">
            <UpcomingInterviews interviews={interviews} />
            <BookingRequests
              requests={requests}
              onAccept={handleAccept}
              onReject={handleReject}
            />
            <SlotManagement
              slots={slots}
              onAddSlot={handleAddSlot}
              onDeleteSlot={handleDeleteSlot}
            />
            <RecentFeedback feedback={feedback} />
          </div>

          <div className="space-y-6">
            <ProfileCard
              interviewer={interviewer}
              onEdit={() => showToast("Edit profile →")}
            />
            <QuickActions onAction={handleQuickAction} />
            <NotificationsPanel notifications={notifications} />
          </div>
        </div>
      </main>
      <Footer />
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[var(--ink)] text-white text-sm px-4 py-2.5 rounded-xl shadow-lg z-50"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
