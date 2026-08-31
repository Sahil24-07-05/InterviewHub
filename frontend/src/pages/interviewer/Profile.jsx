import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  BookOpen,
  CalendarDays,
  Clock3,
  Link,
  Link2,
  Globe,
  FileText,
  Pencil,
  Save,
  X,
  CheckCircle2,
  Circle,
  Plus,
  Loader2,
  AlertCircle,
  CheckCircle,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  BriefcaseBusiness,
  Building2,
  Code2,
  InfoIcon,
  LucideInfo,
  Database,
  File,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import {
  getMyProfile,
  updateMyProfile,
} from "../../services/api/profileService";

/* ============================================================================
   DESIGN TOKENS
   Matches the existing Candidate Dashboard design system exactly.
   Custom hex values are exposed as CSS variables (Tailwind's core utilities
   only cover default palette, so exact-brand colors are applied via a small
   injected stylesheet + CSS vars rather than arbitrary-value classes).
============================================================================ */
const THEME_STYLES = `
  :root {
    --ih-primary: #4F46E5;
    --ih-primary-dark: #3730A3;
    --ih-accent: #14B8A6;
    --ih-accent-dark: #0F9488;
    --ih-bg: #F8FAFC;
    --ih-card: #FFFFFF;
    --ih-border: #E2E8F0;
    --ih-text: #0F172A;
    --ih-text-secondary: #64748B;
    --ih-success: #22C55E;
    --ih-warning: #F59E0B;
    --ih-error: #EF4444;
  }
  .ih-page { background: var(--ih-bg); color: var(--ih-text); }
  .ih-card {
    background: var(--ih-card);
    border: 1px solid var(--ih-border);
    border-radius: 20px;
  }
  .ih-input {
    background: #FFFFFF;
    border: 1px solid var(--ih-border);
    color: var(--ih-text);
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .ih-input:focus {
    outline: none;
    border-color: var(--ih-primary);
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
  }
  .ih-input::placeholder { color: #94A3B8; }
  .ih-btn-primary {
    background: var(--ih-primary);
    color: #FFFFFF;
    transition: background 150ms ease, transform 150ms ease;
  }
  .ih-btn-primary:hover { background: var(--ih-primary-dark); }
  .ih-btn-ghost {
    background: transparent;
    color: var(--ih-text-secondary);
    border: 1px solid var(--ih-border);
    transition: background 150ms ease, color 150ms ease, border-color 150ms ease;
  }
  .ih-btn-ghost:hover { background: #F1F5F9; color: var(--ih-text); border-color: #CBD5E1; }
  .ih-chip {
    background: rgba(79, 70, 229, 0.08);
    color: var(--ih-primary-dark);
    border: 1px solid rgba(79, 70, 229, 0.15);
  }
  .ih-role-badge {
    background: rgba(20, 184, 166, 0.12);
    color: var(--ih-accent-dark);
    border: 1px solid rgba(20, 184, 166, 0.25);
  }
  .ih-link-icon {
    background: #F1F5F9;
    color: var(--ih-text-secondary);
    transition: background 150ms ease, color 150ms ease;
  }
  .ih-link-row:hover .ih-link-icon {
    background: var(--ih-primary);
    color: #FFFFFF;
  }
  .ih-skeleton {
    background: linear-gradient(90deg, #EEF1F6 25%, #F6F8FB 37%, #EEF1F6 63%);
    background-size: 400% 100%;
    animation: ih-shimmer 1.4s ease infinite;
  }
  @keyframes ih-shimmer {
    0% { background-position: 100% 50%; }
    100% { background-position: 0 50%; }
  }
`;

/* ============================================================================
   DUMMY DATA — structured to map 1:1 onto the future User/Candidate schema
   so this can be swapped for an Axios GET (`/api/candidates/me`) response.
============================================================================ */
const INITIAL_PROFILE = {
  fullName: "Nimisha Sabarwal",
  email: "nimisha@gmail.com",
  avatarUrl: "",

  role: "Interviewer",

  phone: "",
  bio: "",

  // Professional Information
  currentRole: "",
  company: "",
  experience: "",
  expertise: "",

  // Interview Information
  skills: [],

  // Resume & Links
  resumeUrl: "",
  github: "",
  linkedin: "",
  portfolio: "",
};

/* Checklist config drives both the profile-completion % and the task list.
   Adding a future field (e.g. certifications) only requires one more entry. */
const COMPLETION_ITEMS = [
  { key: "phone", label: "Add Phone Number", check: (p) => !!p.phone?.trim() },
  { key: "bio", label: "Add Bio", check: (p) => !!p.bio?.trim() },
  { key: "skills", label: "Add Skills", check: (p) => p.skills?.length > 0 },
  {
    key: "resumeUrl",
    label: "Add Resume",
    check: (p) => !!p.resumeUrl?.trim(),
  },
  { key: "github", label: "Add GitHub", check: (p) => !!p.github?.trim() },
  {
    key: "linkedin",
    label: "Add LinkedIn",
    check: (p) => !!p.linkedin?.trim(),
  },
  {
    key: "portfolio",
    label: "Add Portfolio",
    check: (p) => !!p.portfolio?.trim(),
  },
];

function getCompletion(profile) {
  const done = COMPLETION_ITEMS.filter((item) => item.check(profile)).length;
  const pct = Math.round((done / COMPLETION_ITEMS.length) * 100);
  return { pct, done, total: COMPLETION_ITEMS.length };
}

/* ============================================================================
   SMALL PRESENTATIONAL PIECES
============================================================================ */
function SectionLabel({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: "rgba(79,70,229,0.08)" }}
      >
        <Icon className="w-4 h-4" style={{ color: "var(--ih-primary)" }} />
      </div>
      <h2
        className="text-[15px] font-semibold tracking-tight"
        style={{ color: "var(--ih-text)" }}
      >
        {children}
      </h2>
    </div>
  );
}

function FieldLabel({ icon: Icon, children }) {
  return (
    <label
      className="flex items-center gap-1.5 text-xs font-medium mb-1.5"
      style={{ color: "var(--ih-text-secondary)" }}
    >
      <Icon className="w-3.5 h-3.5" />
      {children}
    </label>
  );
}

function ViewField({ icon: Icon, label, value, empty = "Not added yet" }) {
  const isEmpty = value === undefined || value === null || value === "";
  return (
    <div>
      <FieldLabel icon={Icon}>{label}</FieldLabel>
      <p
        className={`text-sm leading-relaxed ${isEmpty ? "italic" : "font-medium"}`}
        style={{ color: isEmpty ? "#94A3B8" : "var(--ih-text)" }}
      >
        {isEmpty ? empty : value}
      </p>
    </div>
  );
}

function TextInput({ icon: Icon, label, ...props }) {
  return (
    <div>
      <FieldLabel icon={Icon}>{label}</FieldLabel>
      <input
        className="ih-input w-full rounded-xl px-3.5 py-2.5 text-sm"
        {...props}
      />
    </div>
  );
}

function CircularProgress({ percent, size = 96 }) {
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  const color =
    percent === 100
      ? "var(--ih-success)"
      : percent >= 50
        ? "var(--ih-primary)"
        : "var(--ih-warning)";

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E2E8F0"
          strokeWidth={stroke}
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold" style={{ color: "var(--ih-text)" }}>
          {percent}%
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
   TOAST
============================================================================ */
function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onDismiss, 3200);
    return () => clearTimeout(t);
  }, [toast, onDismiss]);

  return (
    <div className="fixed top-5 right-5 z-50 w-[calc(100%-2.5rem)] sm:w-auto">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="ih-card flex items-center gap-3 px-4 py-3 shadow-lg sm:min-w-[320px]"
            style={{
              borderColor:
                toast.type === "error"
                  ? "rgba(239,68,68,0.3)"
                  : "rgba(34,197,94,0.3)",
              boxShadow: "0 10px 30px -8px rgba(15,23,42,0.18)",
            }}
          >
            {toast.type === "error" ? (
              <AlertCircle
                className="w-5 h-5 shrink-0"
                style={{ color: "var(--ih-error)" }}
              />
            ) : (
              <CheckCircle
                className="w-5 h-5 shrink-0"
                style={{ color: "var(--ih-success)" }}
              />
            )}
            <p
              className="text-sm font-medium"
              style={{ color: "var(--ih-text)" }}
            >
              {toast.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================================
   SKELETON (loading state)
============================================================================ */
function ProfileSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="ih-card p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="ih-skeleton w-24 h-24 rounded-full shrink-0" />
          <div className="flex-1 w-full space-y-3">
            <div className="ih-skeleton h-6 w-48 rounded-lg mx-auto sm:mx-0" />
            <div className="ih-skeleton h-4 w-64 rounded-lg mx-auto sm:mx-0" />
            <div className="ih-skeleton h-4 w-40 rounded-lg mx-auto sm:mx-0" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="ih-card p-6 sm:p-8 space-y-4">
              <div className="ih-skeleton h-5 w-40 rounded-lg" />
              <div className="ih-skeleton h-4 w-full rounded-lg" />
              <div className="ih-skeleton h-4 w-3/4 rounded-lg" />
            </div>
          ))}
        </div>
        <div className="ih-card p-6 sm:p-8 h-64" />
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN COMPONENT
============================================================================ */
export default function InterviewerProfile() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [draft, setDraft] = useState(INITIAL_PROFILE);
  const [skillInput, setSkillInput] = useState("");
  const [toast, setToast] = useState(null);
  const skillInputRef = useRef(null);
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getMyProfile();
        const user = response.user;

        const profileData = {
          fullName: user.fullName || "",
          email: user.email || "",
          avatarUrl: user.profile?.avatar || "",
          role: user.role || "interviewer",

          phone: user.profile?.phone || "",
          bio: user.profile?.bio || "",

          currentRole: user.interviewerProfile?.designation || "",
          company: user.interviewerProfile?.company || "",
          experience: user.interviewerProfile?.yearsOfExperience || "",
          expertise: user.interviewerProfile?.expertise || [],

          skills: user.interviewerProfile?.expertise || [],

          resumeUrl: "",
          github: user.interviewerProfile?.githubUrl || "",
          linkedin: user.interviewerProfile?.linkedinUrl || "",
          portfolio: user.interviewerProfile?.portfolioUrl || "",
        };

        setProfile(profileData);
        setDraft(profileData);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const showToast = (type, message) => setToast({ type, message });

  const completion = getCompletion(profile);

  const handleEditStart = () => {
    setDraft(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraft(profile);
    setSkillInput("");
    setIsEditing(false);
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      const profileData = {
        fullName: draft.fullName,
        profile: {
          avatar: draft.avatarUrl || undefined,
          phone: draft.phone || undefined,
          bio: draft.bio || undefined,
        },

        interviewerProfile: {
          company: draft.company || undefined,
          designation: draft.currentRole || undefined,
          yearsOfExperience: draft.experience
            ? Number(draft.experience)
            : undefined,
          expertise: draft.skills || [],
          githubUrl: draft.github || undefined,
          linkedinUrl: draft.linkedin || undefined,
          portfolioUrl: draft.portfolio || undefined,
        },
      };
      const response = await updateMyProfile(profileData);

      const user = response.user;

      const updatedProfile = {
        fullName: user.fullName || "",
        email: user.email || "",
        avatarUrl: user.profile?.avatar || "",
        role: user.role || "interviewer",

        phone: user.profile?.phone || "",
        bio: user.profile?.bio || "",

        currentRole: user.interviewerProfile?.designation || "",
        company: user.interviewerProfile?.company || "",
        experience: user.interviewerProfile?.yearsOfExperience || "",
        expertise: user.interviewerProfile?.expertise || [],
        skills: user.interviewerProfile?.expertise || [],

        resumeUrl: "",
        github: user.interviewerProfile?.githubUrl || "",
        linkedin: user.interviewerProfile?.linkedinUrl || "",
        portfolio: user.interviewerProfile?.portfolioUrl || "",
      };

      setProfile(updatedProfile);
      setDraft(updatedProfile);
      setIsEditing(false);

      showToast("success", "Profile updated successfully.");
    } catch (error) {
      console.error("Failed to update profile:", error);
      showToast("error", "Couldn't save your changes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const updateDraft = (key, value) =>
    setDraft((prev) => ({ ...prev, [key]: value }));

  const addSkill = () => {
    const value = skillInput.trim();
    if (!value) return;
    if (draft.skills.some((s) => s.toLowerCase() === value.toLowerCase())) {
      setSkillInput("");
      return;
    }
    updateDraft("skills", [...draft.skills, value]);
    setSkillInput("");
    skillInputRef.current?.focus();
  };

  const removeSkill = (skill) =>
    updateDraft(
      "skills",
      draft.skills.filter((s) => s !== skill),
    );

  if (isLoading) {
    return (
      <div className="ih-page min-h-screen">
        <style>{THEME_STYLES}</style>
        <ProfileSkeleton />
      </div>
    );
  }

  const data = isEditing ? draft : profile;

  const links = [
    {
      key: "resumeUrl",
      label: "Resume",
      icon: FileText,
      value: profile.resumeUrl,
    },
    { key: "github", label: "GitHub", icon: Link, value: profile.github },
    {
      key: "linkedin",
      label: "LinkedIn",
      icon: Link,
      value: profile.linkedin,
    },
    {
      key: "portfolio",
      label: "Portfolio",
      icon: Globe,
      value: profile.portfolio,
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, delay: i * 0.08, ease: "easeOut" },
    }),
  };

  return (
    <div className="ih-page min-h-screen">
      <Navbar />
      <style>{THEME_STYLES}</style>
      <Toast toast={toast} onDismiss={() => setToast(null)} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* ================= PROFILE HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="ih-card p-6 sm:p-7 mb-6"
          style={{ boxShadow: "0 1px 3px rgba(15,23,42,0.04)" }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Left */}
            <div className="flex items-center gap-5">
              <img
                src={
                  profile.avatarUrl ||
                  "https://plus.unsplash.com/premium_vector-1728574629243-0e8ac88442f1?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                }
                alt={profile.fullName}
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200"
              />

              <div>
                {isEditing ? (
                  <input
                    value={draft.fullName}
                    onChange={(e) => updateDraft("fullName", e.target.value)}
                    className="ih-input rounded-lg px-3 py-2 text-xl font-bold w-full sm:w-72"
                  />
                ) : (
                  <h1 className="text-2xl font-bold text-slate-900">
                    {profile.fullName}
                  </h1>
                )}

                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className="ih-role-badge inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold">
                    <Sparkles size={12} />
                    {profile.role?.charAt(0).toUpperCase() +
                      profile.role?.slice(1)}
                  </span>

                  <span className="text-sm text-slate-500">
                    {profile.degree}
                  </span>

                  <span className="text-slate-300">•</span>

                  <span className="text-sm text-slate-500">
                    {profile.college}
                  </span>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col items-start lg:items-end gap-4">
              {!isEditing ? (
                <button
                  onClick={handleEditStart}
                  className="ih-btn-primary rounded-xl px-5 py-2.5 flex items-center gap-2 text-sm font-semibold"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleCancel}
                    className="ih-btn-ghost rounded-xl px-4 py-2.5 flex items-center gap-2"
                  >
                    <X size={16} />
                    Cancel
                  </button>

                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="ih-btn-primary rounded-xl px-4 py-2.5 flex items-center gap-2"
                  >
                    {isSaving ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Save size={16} />
                    )}

                    {isSaving ? "Saving..." : "Save"}
                  </button>
                </div>
              )}
            </div>
          </div>

          {isEditing && (
            <div
              className="mt-6 pt-6 border-t"
              style={{ borderColor: "var(--ih-border)" }}
            >
              <TextInput
                icon={User}
                label="Avatar URL"
                value={draft.avatarUrl}
                onChange={(e) => updateDraft("avatarUrl", e.target.value)}
                placeholder="https://example.com/photo.jpg"
              />
            </div>
          )}
        </motion.div>

        {/* ================= CONTENT GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* -------- LEFT: main info column -------- */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <motion.section
              custom={0}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              // whileHover={{ y: -2 }}
              className="ih-card p-6 sm:p-8"
              style={{ boxShadow: "0 1px 3px rgba(15,23,42,0.04)" }}
            >
              <SectionLabel icon={User}>Personal Information</SectionLabel>
              {isEditing ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <TextInput
                    icon={Phone}
                    label="Phone Number"
                    type="tel"
                    value={draft.phone}
                    onChange={(e) => updateDraft("phone", e.target.value)}
                    placeholder="+91 00000 00000"
                  />
                  <div className="sm:col-span-2">
                    <FieldLabel icon={FileText}>Bio</FieldLabel>
                    <textarea
                      rows={4}
                      value={draft.bio}
                      onChange={(e) => updateDraft("bio", e.target.value)}
                      placeholder="Tell candidates a little about yourself..."
                      className="ih-input w-full rounded-xl px-3.5 py-2.5 text-sm resize-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <ViewField
                      icon={Phone}
                      label="Phone Number"
                      value={profile.phone}
                      empty="Not Added Yet"
                    />

                    <ViewField
                      icon={Mail}
                      label="Email Address"
                      value={profile.email}
                    />
                  </div>

                  <div
                    className="rounded-2xl p-5 border"
                    style={{
                      background: "#FAFBFC",
                      borderColor: "var(--ih-border)",
                    }}
                  >
                    <FieldLabel icon={FileText}>Bio</FieldLabel>

                    {profile.bio ? (
                      <p
                        className="text-sm leading-7"
                        style={{ color: "var(--ih-text)" }}
                      >
                        {profile.bio}
                      </p>
                    ) : (
                      <div className="flex items-center gap-2 text-sm text-slate-400 italic">
                        <AlertCircle size={16} />
                        Tell candidates about yourself.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.section>

            {/* Professional Information */}
            <motion.section
              custom={1}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              // whileHover={{ y: -2 }}
              className="ih-card p-6 sm:p-8"
              style={{ boxShadow: "0 1px 3px rgba(15,23,42,0.04)" }}
            >
              <SectionLabel icon={InfoIcon}>
                Professional Information
              </SectionLabel>

              {isEditing ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Current Role */}
                  <TextInput
                    icon={BriefcaseBusiness}
                    label="Current Role"
                    value={draft.currentRole}
                    onChange={(e) => updateDraft("currentRole", e.target.value)}
                    placeholder="e.g. Senior Software Engineer"
                  />

                  {/* Company */}
                  <TextInput
                    icon={Building2}
                    label="Company / Organization"
                    value={draft.company}
                    onChange={(e) => updateDraft("company", e.target.value)}
                    placeholder="e.g. Google"
                  />

                  {/* Experience */}
                  <TextInput
                    icon={Clock3}
                    label="Years of Experience"
                    type="number"
                    value={draft.experience}
                    onChange={(e) => updateDraft("experience", e.target.value)}
                    placeholder="e.g. 5"
                  />

                  {/* Expertise */}
                  <TextInput
                    icon={Code2}
                    label="Area of Expertise"
                    value={draft.skills.join(", ")}
                    onChange={(e) =>
                      updateDraft(
                        "skills",
                        e.target.value
                          .split(",")
                          .map((item) => item.trim())
                          .filter(Boolean),
                      )
                    }
                    placeholder="e.g. MERN, System Design"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Current Role */}
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: "var(--ih-border)",
                      background: "#FAFBFC",
                    }}
                  >
                    <FieldLabel icon={BriefcaseBusiness}>
                      Current Role
                    </FieldLabel>
                    <p className="font-medium text-slate-900">
                      {profile.currentRole || "Not Added Yet"}
                    </p>
                  </div>

                  {/* Company */}
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: "var(--ih-border)",
                      background: "#FAFBFC",
                    }}
                  >
                    <FieldLabel icon={Building2}>
                      Company / Organization
                    </FieldLabel>
                    <p className="font-medium text-slate-900">
                      {profile.company || "Not Added Yet"}
                    </p>
                  </div>

                  {/* Experience */}
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: "var(--ih-border)",
                      background: "#FAFBFC",
                    }}
                  >
                    <FieldLabel icon={Clock3}>Years of Experience</FieldLabel>
                    <p className="font-medium text-slate-900">
                      {profile.experience
                        ? `${profile.experience} Years`
                        : "Not Added Yet"}
                    </p>
                  </div>

                  {/* Expertise */}
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: "var(--ih-border)",
                      background: "#FAFBFC",
                    }}
                  >
                    <FieldLabel icon={Code2}>Area of Expertise</FieldLabel>
                    <p className="font-medium text-slate-900">
                      {profile.expertise || "Not Added Yet"}
                    </p>
                  </div>
                </div>
              )}
            </motion.section>

            {/* Interview Information */}
            <motion.section
              custom={2}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              // whileHover={{ y: -2 }}
              className="ih-card p-5 sm:p-6"
              style={{ boxShadow: "0 1px 3px rgba(15,23,42,0.04)" }}
            >
              <SectionLabel icon={File}>Interview Information</SectionLabel>

              <FieldLabel icon={Code2}>Skills</FieldLabel>

              <div className="flex flex-wrap gap-2 mb-3">
                <AnimatePresence initial={false}>
                  {(isEditing ? draft.skills : profile.skills).length === 0 &&
                    !isEditing && (
                      <div
                        className="flex items-center gap-2 rounded-xl border border-dashed px-4 py-4"
                        style={{
                          borderColor: "var(--ih-border)",
                          background: "#FAFBFC",
                        }}
                      >
                        <AlertCircle
                          size={16}
                          style={{ color: "var(--ih-text-secondary)" }}
                        />

                        <span
                          className="text-sm"
                          style={{ color: "var(--ih-text-secondary)" }}
                        >
                          No skills added yet. Click{" "}
                          <strong>Edit Profile</strong> to add your technical
                          skills.
                        </span>
                      </div>
                    )}

                  {(isEditing ? draft.skills : profile.skills).map((skill) => (
                    <motion.span
                      key={skill}
                      layout
                      className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all"
                      style={{
                        background: "#EEF2FF",
                        color: "var(--ih-primary-dark)",
                        border: "1px solid rgba(79,70,229,.15)",
                      }}
                    >
                      {skill}

                      {isEditing && (
                        <button
                          onClick={() => removeSkill(skill)}
                          className="rounded-full p-0.5 hover:bg-black/10"
                          aria-label={`Remove ${skill}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>

              {isEditing && (
                <div
                  className="flex gap-2 mt-4 pt-4 border-t"
                  style={{ borderColor: "var(--ih-border)" }}
                >
                  <input
                    ref={skillInputRef}
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    placeholder="Add a skill and press Enter"
                    className="ih-input flex-1 rounded-xl px-3.5 py-2 text-sm"
                  />

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={addSkill}
                    className="ih-btn-primary rounded-xl px-3 flex items-center justify-center shrink-0"
                    aria-label="Add skill"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:block">Add</span>
                  </motion.button>
                </div>
              )}
            </motion.section>

            {/* Resume & Links */}
            <motion.section
              custom={3}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="ih-card p-5 sm:p-6"
              style={{ boxShadow: "0 1px 3px rgba(15,23,42,0.04)" }}
            >
              <SectionLabel icon={ExternalLink}>Resume & Links</SectionLabel>

              {isEditing ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <TextInput
                    icon={FileText}
                    label="Resume URL"
                    value={draft.resumeUrl}
                    onChange={(e) => updateDraft("resumeUrl", e.target.value)}
                    placeholder="https://..."
                  />

                  <TextInput
                    icon={Link}
                    label="GitHub"
                    value={draft.github}
                    onChange={(e) => updateDraft("github", e.target.value)}
                    placeholder="https://github.com/username"
                  />

                  <TextInput
                    icon={Link}
                    label="LinkedIn"
                    value={draft.linkedin}
                    onChange={(e) => updateDraft("linkedin", e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                  />

                  <TextInput
                    icon={Globe}
                    label="Portfolio"
                    value={draft.portfolio}
                    onChange={(e) => updateDraft("portfolio", e.target.value)}
                    placeholder="https://yourportfolio.com"
                  />
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {links.map(({ key, label, icon: Icon, value }) => {
                      const filled = !!value?.trim();
                      const Wrapper = filled ? motion.a : motion.div;

                      return (
                        <Wrapper
                          key={key}
                          {...(filled
                            ? {
                                href: value,
                                target: "_blank",
                                rel: "noopener noreferrer",
                              }
                            : {})}
                          whileHover={filled ? { x: 3 } : {}}
                          className="ih-link-row flex items-center gap-4 rounded-2xl px-4 py-4 group transition-all"
                          style={{
                            border: "1px solid var(--ih-border)",
                            cursor: filled ? "pointer" : "default",
                          }}
                        >
                          <span className="ih-link-icon w-11 h-11 rounded-lg flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <p
                              className="text-xs font-medium"
                              style={{ color: "var(--ih-text-secondary)" }}
                            >
                              {label}
                            </p>

                            <p
                              className={`text-sm truncate ${
                                filled ? "font-medium" : "italic"
                              }`}
                              style={{
                                color: filled
                                  ? "var(--ih-text)"
                                  : "var(--ih-text-secondary)",
                              }}
                            >
                              {filled ? value : "Not Connected"}
                            </p>
                          </div>

                          {filled && (
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-0 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                          )}
                        </Wrapper>
                      );
                    })}
                  </div>

                  <p
                    className="text-xs mt-4"
                    style={{ color: "var(--ih-text-secondary)" }}
                  >
                    These links help candidates learn more about you.
                  </p>
                </>
              )}
            </motion.section>
          </div>
          <motion.aside
            custom={1}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="ih-card p-5 sm:p-6 lg:sticky lg:top-6"
            style={{ boxShadow: "0 1px 3px rgba(15,23,42,0.04)" }}
          >
            <SectionLabel icon={CheckCircle2}>Profile Completion</SectionLabel>

            {/* Stats */}
            <div
              className="rounded-2xl p-4 mb-6"
              style={{
                background: "#F8FAFC",
                border: "1px solid var(--ih-border)",
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--ih-text-secondary)" }}
                >
                  Completion
                </span>

                <span
                  className="text-lg font-bold"
                  style={{ color: "var(--ih-primary)" }}
                >
                  {completion.pct}%
                </span>
              </div>

              <div className="h-2 rounded-full overflow-hidden bg-slate-200">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${completion.pct}%` }}
                  transition={{ duration: 0.8 }}
                  className="h-full rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg,var(--ih-primary),var(--ih-accent))",
                  }}
                />
              </div>

              <p
                className="text-xs mt-3"
                style={{ color: "var(--ih-text-secondary)" }}
              >
                {completion.done} of {completion.total} profile tasks completed
              </p>
            </div>

            {/* Checklist */}
            <div className="space-y-3">
              {COMPLETION_ITEMS.map((item) => {
                const done = item.check(profile);

                return (
                  <motion.div
                    key={item.key}
                    whileHover={{ x: 3 }}
                    className="flex items-center gap-3 rounded-xl p-3"
                    style={{
                      background: done ? "#F0FDF4" : "#FAFBFC",
                      border: "1px solid var(--ih-border)",
                    }}
                  >
                    {done ? (
                      <CheckCircle2
                        size={18}
                        style={{ color: "var(--ih-success)" }}
                      />
                    ) : (
                      <Circle size={18} style={{ color: "#CBD5E1" }} />
                    )}

                    <span
                      className="text-sm font-medium"
                      style={{
                        color: done
                          ? "var(--ih-text-secondary)"
                          : "var(--ih-text)",
                        textDecoration: done ? "line-through" : "none",
                      }}
                    >
                      {item.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {!isEditing && completion.pct < 100 && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleEditStart}
                className="ih-btn-primary w-full mt-6 py-3 rounded-xl font-semibold"
              >
                Complete Your Profile
              </motion.button>
            )}

            {completion.pct === 100 && (
              <div
                className="mt-6 rounded-xl p-4 text-center"
                style={{
                  background: "#F0FDF4",
                  border: "1px solid rgba(34,197,94,.2)",
                }}
              >
                <CheckCircle2
                  size={22}
                  className="mx-auto mb-2"
                  style={{ color: "var(--ih-success)" }}
                />

                <p
                  className="text-sm font-semibold"
                  style={{ color: "var(--ih-success)" }}
                >
                  Profile Completed 🎉
                </p>

                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--ih-text-secondary)" }}
                >
                  Your profile is ready for interviewers.
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      </div>
    </div>
  );
}
