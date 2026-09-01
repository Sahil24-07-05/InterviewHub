import React, { useMemo, useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Star,
  Users,
  SlidersHorizontal,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import { getInterviewers } from "../../services/api/interviewerService";

// ---------------------------------------------------------------------------
// Dummy data — shaped to mirror the future GET /api/profile/interviewers
// response. Swap DUMMY_INTERVIEWERS for a fetched value once the backend
// endpoint exists; nothing else in this component needs to change.
// ---------------------------------------------------------------------------
const DUMMY_INTERVIEWERS = [
  {
    id: "1",
    fullName: "Nimisha Sabarwal",
    avatarUrl: "",
    currentRole: "Senior Software Engineer",
    company: "Google",
    experience: 5,
    rating: 4.8,
    totalInterviews: 25,
    skills: ["React", "Node.js", "MERN", "System Design", "JavaScript"],
    bio: "Experienced software engineer helping candidates prepare for technical interviews with a focus on scalable web applications.",
  },
  {
    id: "2",
    fullName: "Arjun Mehta",
    avatarUrl: "",
    currentRole: "Staff Engineer",
    company: "Amazon",
    experience: 8,
    rating: 4.9,
    totalInterviews: 61,
    skills: ["System Design", "Java", "Distributed Systems", "AWS", "DSA"],
    bio: "Staff engineer with a decade of experience running bar-raiser interviews and mentoring candidates on system design fundamentals.",
  },
  {
    id: "3",
    fullName: "Priya Nair",
    avatarUrl: "",
    currentRole: "Frontend Engineer II",
    company: "Stripe",
    experience: 4,
    rating: 4.6,
    totalInterviews: 18,
    skills: ["React", "TypeScript", "CSS", "Accessibility"],
    bio: "Frontend specialist passionate about UI craftsmanship, coaching candidates on frontend system design and component architecture.",
  },
  {
    id: "4",
    fullName: "Rohan Desai",
    avatarUrl: "",
    currentRole: "Backend Engineer",
    company: "Razorpay",
    experience: 3,
    rating: 4.3,
    totalInterviews: 12,
    skills: ["Node.js", "MongoDB", "MERN", "REST APIs"],
    bio: "Backend engineer building payment infrastructure, enjoys helping candidates strengthen their Node.js and database fundamentals.",
  },
  {
    id: "5",
    fullName: "Ananya Iyer",
    avatarUrl: "",
    currentRole: "Engineering Manager",
    company: "Microsoft",
    experience: 10,
    rating: 4.9,
    totalInterviews: 84,
    skills: ["System Design", "Leadership", "Java", "Python"],
    bio: "Engineering manager who has conducted interviews across three companies, specializing in system design and behavioral rounds.",
  },
  {
    id: "6",
    fullName: "Karan Bhatt",
    avatarUrl: "",
    currentRole: "Software Engineer",
    company: "Flipkart",
    experience: 2,
    rating: 4.1,
    totalInterviews: 7,
    skills: ["DSA", "Python", "Java"],
    bio: "Early-career engineer who recently cleared multiple product-based interviews, now paying it forward with DSA prep sessions.",
  },
  {
    id: "7",
    fullName: "Sneha Kulkarni",
    avatarUrl: "",
    currentRole: "Full Stack Developer",
    company: "Zoho",
    experience: 6,
    rating: 4.7,
    totalInterviews: 33,
    skills: ["MERN", "React", "Node.js", "MongoDB", "System Design"],
    bio: "Full stack developer who loves whiteboarding architecture problems and giving detailed, actionable interview feedback.",
  },
  {
    id: "8",
    fullName: "Vikram Rathore",
    avatarUrl: "",
    currentRole: "Principal Engineer",
    company: "Adobe",
    experience: 12,
    rating: 5.0,
    totalInterviews: 102,
    skills: ["System Design", "DSA", "Java", "Distributed Systems"],
    bio: "Principal engineer and long-time interview panelist, known for tough but fair system design rounds and thorough feedback.",
  },
  {
    id: "9",
    fullName: "Ishita Verma",
    avatarUrl: "",
    currentRole: "Software Engineer II",
    company: "Swiggy",
    experience: 3,
    rating: 4.4,
    totalInterviews: 15,
    skills: ["Python", "DSA", "REST APIs"],
    bio: "Backend-leaning engineer who enjoys breaking down DSA problems step by step for candidates early in their careers.",
  },
];

const SKILL_OPTIONS = [
  "All Skills",
  "React",
  "Node.js",
  "MERN",
  "Java",
  "Python",
  "System Design",
  "DSA",
];
const EXPERIENCE_OPTIONS = [
  { label: "Any Experience", value: "any" },
  { label: "0–2 Years", value: "0-2" },
  { label: "3–5 Years", value: "3-5" },
  { label: "5+ Years", value: "5+" },
];
const RATING_OPTIONS = [
  { label: "Any Rating", value: "any" },
  { label: "4.0+", value: "4.0" },
  { label: "4.5+", value: "4.5" },
];
const SORT_OPTIONS = [
  { label: "Recommended", value: "recommended" },
  { label: "Highest Rated", value: "rating" },
  { label: "Most Experienced", value: "experience" },
  { label: "Most Interviews", value: "interviews" },
];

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

const MAX_VISIBLE_SKILLS = 3;
const PAGE_SIZE = 6;

// ---------------------------------------------------------------------------
// Small presentational helpers
// ---------------------------------------------------------------------------

function Avatar({ name, avatarUrl, size = 64 }) {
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
        style={{ width: size, height: size }}
        className="rounded-2xl object-cover"
      />
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
      }}
      className="flex items-center justify-center rounded-2xl text-xl font-bold text-white"
    >
      {initials}
    </div>
  );
}

function PageHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-8 flex items-center gap-4"
    >
      <div
        className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:flex"
        style={{ background: "rgba(79, 70, 229, 0.08)" }}
      >
        <Users size={22} style={{ color: COLORS.primary }} />
      </div>
      <div>
        <h1
          className="text-2xl font-bold sm:text-3xl"
          style={{ color: COLORS.text }}
        >
          Find Your Interviewer
        </h1>
        <p className="mt-1 text-sm" style={{ color: COLORS.textSecondary }}>
          Connect with experienced professionals and practice with confidence.
        </p>
      </div>
    </motion.div>
  );
}

function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
        style={{ color: COLORS.textSecondary }}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name, role, company or skill..."
        className="w-full rounded-xl border py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-[#4F46E5]"
        style={{
          borderColor: COLORS.border,
          color: COLORS.text,
          background: COLORS.card,
        }}
      />
    </div>
  );
}

function SelectFilter({ label, value, onChange, options }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="shrink-0 cursor-pointer rounded-lg border bg-white px-3 py-2 text-sm font-medium outline-none transition-colors focus:border-[#4F46E5]"
      style={{ borderColor: COLORS.border, color: COLORS.text }}
    >
      {options.map((opt) =>
        typeof opt === "string" ? (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ) : (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ),
      )}
    </select>
  );
}

function FilterBar({ filters, setFilters }) {
  return (
    <div className="mb-6 flex items-center gap-3 overflow-x-auto pb-1">
      <div
        className="flex shrink-0 items-center gap-1.5 text-sm font-medium"
        style={{ color: COLORS.textSecondary }}
      >
        <SlidersHorizontal size={15} />
        Filters
      </div>
      <SelectFilter
        label="Skill"
        value={filters.skill}
        onChange={(v) => setFilters((f) => ({ ...f, skill: v }))}
        options={SKILL_OPTIONS}
      />
      <SelectFilter
        label="Experience"
        value={filters.experience}
        onChange={(v) => setFilters((f) => ({ ...f, experience: v }))}
        options={EXPERIENCE_OPTIONS}
      />
      <SelectFilter
        label="Rating"
        value={filters.rating}
        onChange={(v) => setFilters((f) => ({ ...f, rating: v }))}
        options={RATING_OPTIONS}
      />
      <div className="ml-auto shrink-0">
        <SelectFilter
          label="Sort"
          value={filters.sort}
          onChange={(v) => setFilters((f) => ({ ...f, sort: v }))}
          options={SORT_OPTIONS}
        />
      </div>
    </div>
  );
}

function InterviewerCard({ interviewer, index }) {
  const navigate = useNavigate();
  const visibleSkills = interviewer.skills.slice(0, MAX_VISIBLE_SKILLS);
  const remainingSkills = interviewer.skills.length - visibleSkills.length;
  const isTopRated = interviewer.rating >= 4.8;

  const goToProfile = () =>
    navigate(`/candidate/interviewers/${interviewer.id}`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index, 6) * 0.04 }}
      whileHover={{ y: -4 }}
      onClick={goToProfile}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && goToProfile()}
      className="group relative flex cursor-pointer flex-col rounded-2xl border p-6 shadow-sm transition-shadow hover:shadow-md"
      style={{ background: COLORS.card, borderColor: COLORS.border }}
    >
      {isTopRated && (
        <span
          className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
          style={{
            background: "rgba(20, 184, 166, 0.12)",
            color: COLORS.accentDark,
            border: "1px solid rgba(20, 184, 166, 0.25)",
          }}
        >
          <Sparkles size={11} />
          Top Rated
        </span>
      )}

      <div className="flex items-center gap-4">
        <Avatar name={interviewer.fullName} avatarUrl={interviewer.avatarUrl} />
        <div className="min-w-0">
          <h3
            className="truncate text-base font-semibold"
            style={{ color: COLORS.text }}
          >
            {interviewer.fullName}
          </h3>
          <p
            className="truncate text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            {interviewer.currentRole}
          </p>
          <p
            className="truncate text-sm font-medium"
            style={{ color: COLORS.text }}
          >
            {interviewer.company}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 text-sm">
        <span
          className="inline-flex items-center gap-1 font-semibold"
          style={{ color: COLORS.text }}
        >
          <Star
            size={14}
            fill={COLORS.warning}
            style={{ color: COLORS.warning }}
          />
          {interviewer.rating.toFixed(1)}
        </span>
        <span style={{ color: COLORS.textSecondary }}>
          · {interviewer.totalInterviews} interviews
        </span>
      </div>

      <p className="mt-1 text-sm" style={{ color: COLORS.textSecondary }}>
        {interviewer.experience} Years Experience
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {visibleSkills.map((skill) => (
          <span
            key={skill}
            className="rounded-full px-2.5 py-1 text-xs font-medium"
            style={{
              background: "rgba(79, 70, 229, 0.08)",
              color: COLORS.primaryDark,
              border: "1px solid rgba(79, 70, 229, 0.15)",
            }}
          >
            {skill}
          </span>
        ))}
        {remainingSkills > 0 && (
          <span
            className="rounded-full px-2.5 py-1 text-xs font-medium"
            style={{
              background: COLORS.bg,
              color: COLORS.textSecondary,
              border: `1px solid ${COLORS.border}`,
            }}
          >
            +{remainingSkills}
          </span>
        )}
      </div>

      <p
        className="mt-4 line-clamp-2 text-sm leading-relaxed"
        style={{ color: COLORS.textSecondary }}
      >
        {interviewer.bio}
      </p>

      <NavLink
        to="/interviewersdetails"
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
        style={{ color: COLORS.primary }}
      >
        View Profile
        <ArrowRight
          size={15}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </NavLink>
    </motion.div>
  );
}

function CardSkeleton() {
  const shimmer = "animate-pulse rounded-md bg-[#E2E8F0]";
  return (
    <div
      className="flex flex-col rounded-2xl border p-6"
      style={{ background: COLORS.card, borderColor: COLORS.border }}
    >
      <div className="flex items-center gap-4">
        <div className={`h-16 w-16 ${shimmer} rounded-2xl`} />
        <div className="flex-1 space-y-2">
          <div className={`h-4 w-3/4 ${shimmer}`} />
          <div className={`h-3 w-1/2 ${shimmer}`} />
        </div>
      </div>
      <div className={`mt-4 h-3 w-1/3 ${shimmer}`} />
      <div className="mt-4 flex gap-1.5">
        <div className={`h-6 w-14 ${shimmer} rounded-full`} />
        <div className={`h-6 w-14 ${shimmer} rounded-full`} />
        <div className={`h-6 w-14 ${shimmer} rounded-full`} />
      </div>
      <div className="mt-4 space-y-2">
        <div className={`h-3 w-full ${shimmer}`} />
        <div className={`h-3 w-2/3 ${shimmer}`} />
      </div>
      <div className={`mt-5 h-4 w-24 ${shimmer}`} />
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

function EmptyState({ onClearFilters }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col items-center justify-center rounded-2xl border py-16 text-center"
      style={{ background: COLORS.card, borderColor: COLORS.border }}
    >
      <div
        className="flex h-14 w-14 items-center justify-center rounded-full"
        style={{ background: "rgba(79, 70, 229, 0.08)" }}
      >
        <X size={22} style={{ color: COLORS.primary }} />
      </div>
      <h3
        className="mt-4 text-base font-semibold"
        style={{ color: COLORS.text }}
      >
        No interviewers found
      </h3>
      <p className="mt-1 text-sm" style={{ color: COLORS.textSecondary }}>
        Try adjusting your search or filters.
      </p>
      <button
        type="button"
        onClick={onClearFilters}
        className="mt-5 rounded-xl px-5 py-2 text-sm font-semibold text-white transition-colors"
        style={{ background: COLORS.primary }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = COLORS.primaryDark)
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = COLORS.primary)
        }
      >
        Clear Filters
      </button>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Filtering / sorting helpers
// ---------------------------------------------------------------------------

function matchesExperience(years, bucket) {
  if (bucket === "any") return true;
  if (bucket === "0-2") return years >= 0 && years <= 2;
  if (bucket === "3-5") return years >= 3 && years <= 5;
  if (bucket === "5+") return years >= 5;
  return true;
}

function matchesRating(rating, bucket) {
  if (bucket === "any") return true;
  return rating >= parseFloat(bucket);
}

function sortInterviewers(list, sort) {
  const sorted = [...list];
  if (sort === "rating") return sorted.sort((a, b) => b.rating - a.rating);
  if (sort === "experience")
    return sorted.sort((a, b) => b.experience - a.experience);
  if (sort === "interviews")
    return sorted.sort((a, b) => b.totalInterviews - a.totalInterviews);
  // "recommended" — blend rating and interview volume
  return sorted.sort(
    (a, b) => b.rating * b.totalInterviews - a.rating * a.totalInterviews,
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

const DEFAULT_FILTERS = {
  skill: "All Skills",
  experience: "any",
  rating: "any",
  sort: "recommended",
};

export default function Interviewers() {
  const [interviewers, setInterviewers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const fetchInterviewers = async () => {
      try {
        setIsLoading(true);

        const data = await getInterviewers();

        const formattedInterviewers = data.interviewers.map((interviewer) => ({
          id: interviewer._id,
          fullName: interviewer.fullName,
          avatarUrl: interviewer.profile?.avatar || "",
          currentRole: interviewer.interviewerProfile?.designation || "",
          company: interviewer.interviewerProfile?.company || "",
          experience: interviewer.interviewerProfile?.yearsOfExperience || 0,
          rating: interviewer.interviewerProfile?.rating || 0,
          totalInterviews: 0,
          skills: interviewer.interviewerProfile?.expertise || [],
          bio: interviewer.profile?.bio || "",
        }));

        setInterviewers(formattedInterviewers);
      } catch (error) {
        console.error("Failed to fetch interviewers:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInterviewers();
  }, []);

  const filteredInterviewers = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = interviewers.filter((interviewer) => {
      const matchesQuery =
        !query ||
        interviewer.fullName.toLowerCase().includes(query) ||
        interviewer.currentRole.toLowerCase().includes(query) ||
        interviewer.company.toLowerCase().includes(query) ||
        interviewer.skills.some((skill) => skill.toLowerCase().includes(query));

      const matchesSkill =
        filters.skill === "All Skills" ||
        interviewer.skills.includes(filters.skill);

      return (
        matchesQuery &&
        matchesSkill &&
        matchesExperience(interviewer.experience, filters.experience) &&
        matchesRating(interviewer.rating, filters.rating)
      );
    });

    return sortInterviewers(filtered, filters.sort);
  }, [interviewers, search, filters]);

  const visibleInterviewers = filteredInterviewers.slice(0, visibleCount);
  const hasMore = visibleCount < filteredInterviewers.length;

  const handleClearFilters = () => {
    setSearch("");
    setFilters(DEFAULT_FILTERS);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="min-h-screen" style={{ background: COLORS.bg }}>
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader />

        <div className="mb-4">
          <SearchBar
            value={search}
            onChange={(v) => {
              setSearch(v);
              setVisibleCount(PAGE_SIZE);
            }}
          />
        </div>

        <FilterBar
          filters={filters}
          setFilters={(updater) => {
            setFilters(updater);
            setVisibleCount(PAGE_SIZE);
          }}
        />

        {!isLoading && (
          <div
            className="mb-4 flex items-center justify-between text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            <span>
              <span className="font-semibold" style={{ color: COLORS.text }}>
                {filteredInterviewers.length}
              </span>{" "}
              {filteredInterviewers.length === 1
                ? "Interviewer"
                : "Interviewers"}{" "}
              Found
            </span>
            <span>
              Sort: {SORT_OPTIONS.find((o) => o.value === filters.sort)?.label}
            </span>
          </div>
        )}

        {isLoading ? (
          <LoadingSkeleton />
        ) : filteredInterviewers.length === 0 ? (
          <EmptyState onClearFilters={handleClearFilters} />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence>
                {visibleInterviewers.map((interviewer, index) => (
                  <InterviewerCard
                    key={interviewer.id}
                    interviewer={interviewer}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </div>

            {hasMore && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="rounded-xl border px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-[rgba(79,70,229,0.04)]"
                  style={{ borderColor: COLORS.border, color: COLORS.primary }}
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
