import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Link,
  Star,
  BriefcaseBusiness,
  Building2,
  Clock3,
  Globe,
  FileText,
  ExternalLink,
  CalendarClock,
  Sparkles,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import { getInterviewerById } from "../../services/api/interviewerService";
import { NavLink } from "react-router-dom";

// ---------------------------------------------------------------------------
// Dummy data — shaped to mirror the future GET /api/profile/interviewers/:id
// response. Replace `interviewer` with a fetched value once profileService
// exposes this endpoint; no other part of this component needs to change.
// ---------------------------------------------------------------------------
const DUMMY_INTERVIEWER = {
  id: "123",
  fullName: "Nimisha Sabarwal",
  avatarUrl: "",
  role: "Interviewer",

  currentRole: "Senior Software Engineer",
  company: "Google",
  experience: 5,

  rating: 4.8,
  totalInterviews: 25,

  bio: "Software engineer with 5+ years of experience building scalable web applications and conducting technical interviews for software engineering roles.",

  skills: [
    "MERN",
    "React",
    "Node.js",
    "MongoDB",
    "System Design",
    "JavaScript",
  ],

  resumeUrl: "",
  github: "",
  linkedin: "",
  portfolio: "",
};

// Brand tokens — kept centralized so palette stays consistent with the rest
// of InterviewHub if it ever needs to move into a shared theme file.
const COLORS = {
  primary: "#4F46E5",
  primaryDark: "#3730A3",
  accent: "#14B8A6",
  accentDark: "#0F9488",
  bg: "#F8FAFC",
  card: "#FFFFFF",
  border: "#E2E8F0",
  text: "#0F172A",
  textSecondary: "#64748B",
  warning: "#F59E0B",
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay },
  }),
};

// ---------------------------------------------------------------------------
// Small presentational helpers
// ---------------------------------------------------------------------------

function Avatar({ name, avatarUrl }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className="h-24 w-24 rounded-2xl object-cover shadow-sm sm:h-28 sm:w-28"
      />
    );
  }

  return (
    <div
      className="flex h-24 w-24 items-center justify-center rounded-2xl text-3xl font-bold text-white shadow-sm sm:h-28 sm:w-28"
      style={{
        background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
      }}
    >
      {initials}
    </div>
  );
}

function StarRating({ rating, size = 16 }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-0.5">
      {stars.map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <Star
            key={star}
            size={size}
            style={{ color: COLORS.warning }}
            fill={filled ? COLORS.warning : "transparent"}
            strokeWidth={1.5}
          />
        );
      })}
    </div>
  );
}

function RoleBadge() {
  return (
    <span
      className="inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
      style={{
        background: "rgba(20, 184, 166, 0.12)",
        color: COLORS.accentDark,
        border: "1px solid rgba(20, 184, 166, 0.25)",
      }}
    >
      Interviewer
    </span>
  );
}

function SectionCard({ title, delay = 0, children }) {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={delay}
      className="rounded-2xl border p-6"
      style={{ background: COLORS.card, borderColor: COLORS.border }}
    >
      <h2 className="mb-4 text-lg font-semibold" style={{ color: COLORS.text }}>
        {title}
      </h2>
      {children}
    </motion.section>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
        style={{ background: "rgba(79, 70, 229, 0.08)" }}
      >
        <Icon size={16} style={{ color: COLORS.primary }} />
      </div>
      <div>
        <p
          className="text-xs font-medium uppercase tracking-wide"
          style={{ color: COLORS.textSecondary }}
        >
          {label}
        </p>
        <p className="text-sm font-semibold" style={{ color: COLORS.text }}>
          {value}
        </p>
      </div>
    </div>
  );
}

function SkillChip({ skill }) {
  return (
    <span
      className="rounded-full px-3 py-1 text-xs font-medium"
      style={{
        background: "rgba(79, 70, 229, 0.08)",
        color: COLORS.primaryDark,
        border: "1px solid rgba(79, 70, 229, 0.15)",
      }}
    >
      {skill}
    </span>
  );
}

const LINK_CONFIG = [
  { key: "linkedin", label: "LinkedIn", icon: Link },
  { key: "github", label: "GitHub", icon: Link },
  { key: "portfolio", label: "Portfolio", icon: Globe },
  { key: "resumeUrl", label: "Resume", icon: FileText },
];

function LinkRow({ label, icon: Icon, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-xl border px-4 py-3 transition-colors hover:bg-[rgba(79,70,229,0.04)]"
      style={{ borderColor: COLORS.border }}
    >
      <span className="flex items-center gap-3">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ background: "rgba(79, 70, 229, 0.08)" }}
        >
          <Icon size={15} style={{ color: COLORS.primary }} />
        </span>
        <span className="text-sm font-medium" style={{ color: COLORS.text }}>
          {label}
        </span>
      </span>
      <ExternalLink
        size={14}
        className="opacity-0 transition-opacity group-hover:opacity-100"
        style={{ color: COLORS.textSecondary }}
      />
    </a>
  );
}

function BookInterviewButton({ className = "", onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors ${className}`}
      style={{ background: COLORS.primary }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.background = COLORS.primaryDark)
      }
      onMouseLeave={(e) => (e.currentTarget.style.background = COLORS.primary)}
    >
      Book Interview
    </motion.button>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function InterviewerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // const data = await getInterviewerById(id);

  const [interviewer, setInterviewer] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInterviewer = async () => {
      try {
        setIsLoading(true);

        const data = await getInterviewerById(id);

        const interviewerData = data.interviewer;

        const formattedInterviewer = {
          id: interviewerData._id,
          fullName: interviewerData.fullName,
          avatarUrl: interviewerData.profile?.avatar || "",
          currentRole: interviewerData.interviewerProfile?.designation || "",
          company: interviewerData.interviewerProfile?.company || "",
          experience:
            interviewerData.interviewerProfile?.yearsOfExperience || 0,
          rating: interviewerData.interviewerProfile?.rating || 0,
          skills: interviewerData.interviewerProfile?.expertise || [],
          bio: interviewerData.profile?.bio || "",
          githubUrl: interviewerData.interviewerProfile?.githubUrl || "",
          linkedinUrl: interviewerData.interviewerProfile?.linkedinUrl || "",
          portfolioUrl: interviewerData.interviewerProfile?.portfolioUrl || "",
          totalInterviews: 0,
        };

        setInterviewer(formattedInterviewer);
      } catch (error) {
        console.error("Failed to fetch interviewer:", error);
        setInterviewer(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInterviewer();
  }, [id]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!interviewer) {
    return <div>Interviewer not found.</div>;
  }

  const handleBook = () => {
    // Placeholder — will route to the booking flow once it exists.
    navigate(`/candidate/interviewers/${interviewer.id}/book`);
  };

  const availableLinks = LINK_CONFIG.filter((link) => interviewer[link.key]);

  return (
    <div className="min-h-screen" style={{ background: COLORS.bg }}>
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <NavLink
            to="/candidate/interviewers"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-[#4F46E5]"
            style={{ color: COLORS.textSecondary }}
          >
            <ArrowLeft size={16} />
            Back to Interviewers
          </NavLink>
        </motion.div>

        {/* Hero */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-6 rounded-2xl border p-6 sm:p-8"
          style={{ background: COLORS.card, borderColor: COLORS.border }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar
                name={interviewer.fullName}
                avatarUrl={interviewer.avatarUrl}
              />
              <div className="flex flex-col gap-1.5">
                <RoleBadge />
                <h1
                  className="text-2xl font-bold sm:text-3xl"
                  style={{ color: COLORS.text }}
                >
                  {interviewer.fullName}
                </h1>
                <p
                  className="text-sm font-medium"
                  style={{ color: COLORS.textSecondary }}
                >
                  {interviewer.currentRole} · {interviewer.company}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <StarRating rating={interviewer.rating} />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: COLORS.text }}
                  >
                    {interviewer.rating.toFixed(1)}
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    · {interviewer.totalInterviews} interviews
                  </span>
                </div>
              </div>
            </div>

            <div className="sm:pt-1">
              <BookInterviewButton
                onClick={handleBook}
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </motion.section>

        {/* Content grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <SectionCard title="About" delay={0.05}>
              {interviewer.bio ? (
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: COLORS.textSecondary }}
                >
                  {interviewer.bio}
                </p>
              ) : (
                <p
                  className="text-sm italic"
                  style={{ color: COLORS.textSecondary }}
                >
                  This interviewer hasn't added a bio yet.
                </p>
              )}
            </SectionCard>

            <SectionCard title="Professional Experience" delay={0.1}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <InfoRow
                  icon={BriefcaseBusiness}
                  label="Current Role"
                  value={interviewer.currentRole}
                />
                <InfoRow
                  icon={Building2}
                  label="Company"
                  value={interviewer.company}
                />
                <InfoRow
                  icon={Clock3}
                  label="Experience"
                  value={`${interviewer.experience} Years`}
                />
              </div>
            </SectionCard>

            <SectionCard title="Skills & Expertise" delay={0.15}>
              {interviewer.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {interviewer.skills.map((skill) => (
                    <SkillChip key={skill} skill={skill} />
                  ))}
                </div>
              ) : (
                <p
                  className="text-sm italic"
                  style={{ color: COLORS.textSecondary }}
                >
                  No skills added yet.
                </p>
              )}
            </SectionCard>

            <SectionCard title="Links" delay={0.2}>
              {availableLinks.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {availableLinks.map((link) => (
                    <LinkRow
                      key={link.key}
                      label={link.label}
                      icon={link.icon}
                      href={interviewer[link.key]}
                    />
                  ))}
                </div>
              ) : (
                <p
                  className="text-sm italic"
                  style={{ color: COLORS.textSecondary }}
                >
                  No professional links added yet.
                </p>
              )}
            </SectionCard>

            {/* Placeholder for future availability/slots feature */}
            <motion.section
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.25}
              className="rounded-2xl border border-dashed p-6"
              style={{ borderColor: COLORS.border }}
            >
              <div className="flex items-center gap-2">
                <CalendarClock
                  size={18}
                  style={{ color: COLORS.textSecondary }}
                />
                <h2
                  className="text-lg font-semibold"
                  style={{ color: COLORS.text }}
                >
                  Available Interview Slots
                </h2>
              </div>
              <p
                className="mt-2 text-sm"
                style={{ color: COLORS.textSecondary }}
              >
                Slot availability will appear here soon — check back before
                booking.
              </p>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="rounded-2xl border p-6 text-center"
              style={{ background: COLORS.card, borderColor: COLORS.border }}
            >
              <p
                className="text-xs font-medium uppercase tracking-wide"
                style={{ color: COLORS.textSecondary }}
              >
                Interviewer Rating
              </p>
              <p
                className="mt-2 text-3xl font-bold"
                style={{ color: COLORS.text }}
              >
                {interviewer.rating.toFixed(1)}{" "}
                <span
                  className="text-base font-medium"
                  style={{ color: COLORS.textSecondary }}
                >
                  / 5
                </span>
              </p>
              <div className="mt-2 flex items-center justify-center">
                <StarRating rating={interviewer.rating} size={18} />
              </div>
              <p
                className="mt-2 text-xs"
                style={{ color: COLORS.textSecondary }}
              >
                Based on {interviewer.totalInterviews} interviews
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.15}
              className="grid grid-cols-2 gap-4 rounded-2xl border p-6"
              style={{ background: COLORS.card, borderColor: COLORS.border }}
            >
              <div className="text-center">
                <p
                  className="text-2xl font-bold"
                  style={{ color: COLORS.text }}
                >
                  {interviewer.totalInterviews}
                </p>
                <p
                  className="mt-0.5 text-xs"
                  style={{ color: COLORS.textSecondary }}
                >
                  Interviews Completed
                </p>
              </div>
              <div className="text-center">
                <p
                  className="text-2xl font-bold"
                  style={{ color: COLORS.text }}
                >
                  {interviewer.experience}+
                </p>
                <p
                  className="mt-0.5 text-xs"
                  style={{ color: COLORS.textSecondary }}
                >
                  Years Experience
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="flex flex-col gap-4 rounded-2xl border p-6"
              style={{ background: COLORS.card, borderColor: COLORS.border }}
            >
              <p
                className="text-xs font-medium uppercase tracking-wide"
                style={{ color: COLORS.textSecondary }}
              >
                Quick Information
              </p>
              <InfoRow
                icon={BriefcaseBusiness}
                label="Role"
                value={interviewer.currentRole}
              />
              <InfoRow
                icon={Building2}
                label="Company"
                value={interviewer.company}
              />
              <InfoRow
                icon={Clock3}
                label="Experience"
                value={`${interviewer.experience} Years`}
              />
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.25}
              className="flex flex-col items-start gap-3 rounded-2xl p-6 text-white"
              style={{
                background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
              }}
            >
              <Sparkles size={20} />
              <div>
                <p className="text-base font-semibold">Ready to practice?</p>
                <p className="mt-1 text-sm text-white/80">
                  Book an interview with {interviewer.fullName.split(" ")[0]}.
                </p>
              </div>
              <button
                type="button"
                onClick={handleBook}
                className="mt-1 w-full rounded-xl bg-white px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ color: COLORS.primaryDark }}
              >
                Book Interview
              </button>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
