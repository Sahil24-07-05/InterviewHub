import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function InterviewHubLanding() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1B1E3D] antialiased">
      <style>{`
        .font-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
        .font-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
      `}</style>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <WhyInterviewHub />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>{children}</div>
);

const Eyebrow = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-[#4A52A8]/20 bg-[#4A52A8]/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A52A8]">
    {children}
  </span>
);

/* Readiness Dial — recurring signature SVG */
const ReadinessDial = ({
  size = 64,
  percent = 72,
  stroke = 6,
  className = "",
}) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#E4E6F4"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="url(#dialGradient)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset 1s ease" }}
      />
      <defs>
        <linearGradient id="dialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4A52A8" />
          <stop offset="100%" stopColor="#7C5CFC" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/* -------------------------------- Hero ---------------------------------- */

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#F5F6FC]">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-linear-to-br from-[#4A52A8]/15 to-[#7C5CFC]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#4A52A8]/5 blur-3xl" />

      <Container className="relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <Eyebrow>Built for placement season</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#1B1E3D] sm:text-5xl lg:text-[3.4rem]">
            Turn Preparation
            <br />
            Into <span className="text-[#4A52A8]">Confidence.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
            Practice mock interviews, receive actionable feedback, and get
            interview-ready with InterviewHub.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/signup"
              className="rounded-lg bg-[#262B5C] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#262B5C]/20 transition-all hover:-translate-y-0.5 hover:bg-[#4A52A8] hover:shadow-xl hover:shadow-[#4A52A8]/25"
            >
              Get Started
            </a>
            <a
              href="/signup"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#262B5C] transition-all hover:-translate-y-0.5 hover:border-[#4A52A8] hover:text-[#4A52A8]"
            >
              Become an Interviewer
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <div className="flex -space-x-3">
              {["#4A52A8", "#7C5CFC", "#2EBD8E", "#262B5C"].map((c, i) => (
                <span
                  key={i}
                  className="h-9 w-9 rounded-full border-2 border-[#F5F6FC]"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-[#262B5C]">2,400+</span> mock
              interviews completed this season
            </p>
          </div>
        </div>

        {/* Hero illustration — candidate & interviewer mock session, built from primitives */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-[#262B5C]/10">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2EBD8E]" />
                <span className="text-xs font-semibold text-slate-500">
                  Live Mock Session
                </span>
              </div>
              <span className="text-xs font-medium text-slate-400">14:32</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#F5F6FC] p-4">
                <img
                  src="https://plus.unsplash.com/premium_photo-1739786996022-5ed5b56834e2?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  className="mx-auto h-20 w-20 rounded-full"
                />
                <p className="mt-3 text-center text-xs font-semibold text-[#262B5C]">
                  You
                </p>
                <p className="text-center text-[11px] text-slate-400">
                  Candidate
                </p>
              </div>
              <div className="rounded-xl bg-[#F5F6FC] p-4">
                <img
                  src="https://plus.unsplash.com/premium_photo-1739786996040-32bde1db0610?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D"
                  className="mx-auto h-20 w-20 rounded-full"
                />
                <p className="mt-3 text-center text-xs font-semibold text-[#262B5C]">
                  Priya S.
                </p>
                <p className="text-center text-[11px] text-slate-400">
                  SDE Interviewer
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2 rounded-xl bg-[#F5F6FC] p-4">
              <p className="text-xs font-semibold text-slate-500">
                Live transcript
              </p>
              <p className="text-sm text-slate-600">
                "Walk me through how you'd design a rate limiter…"
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-[#4A52A8]/15 bg-[#4A52A8]/5 p-3">
              <div className="flex items-center gap-3">
                <ReadinessDial size={40} percent={72} stroke={4} />
                <div>
                  <p className="text-xs font-semibold text-[#262B5C]">
                    Readiness score
                  </p>
                  <p className="text-[11px] text-slate-500">Updated live</p>
                </div>
              </div>
              <span className="font-display text-lg font-bold text-[#4A52A8]">
                72%
              </span>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-6 hidden rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:block">
            <p className="text-xs font-semibold text-[#262B5C]">
              Feedback delivered
            </p>
            <p className="text-[11px] text-slate-400">
              2 minutes ago · by Priya S.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------ Features -------------------------------- */

const featureData = [
  {
    title: "Find Experienced Interviewers",
    desc: "Browse verified interviewers from top companies and pick someone who matches your target role.",
    icon: (
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4 0-7 2-7 5v1h14v-1c0-3-3-5-7-5Z" />
    ),
  },
  {
    title: "Schedule Mock Interviews",
    desc: "Pick a slot that fits your prep timeline and book a session in under a minute.",
    icon: (
      <path d="M4 7h16M7 3v4M17 3v4M5 21h14a1 1 0 0 0 1-1V7H4v13a1 1 0 0 0 1 1Zm3-7h2v2H8v-2Z" />
    ),
  },
  {
    title: "Receive Detailed Feedback",
    desc: "Get a structured breakdown of strengths, gaps, and what to fix before your next attempt.",
    icon: <path d="M4 4h16v12H8l-4 4V4Zm3 4h10M7 9h6" />,
  },
  {
    title: "Track Your Progress",
    desc: "Watch your readiness score climb session over session, across every interview round.",
    icon: <path d="M4 20V4M4 20h16M8 16l3-4 3 2 4-6" />,
  },
];

function Features() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Platform</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#1B1E3D] sm:text-4xl">
            Everything You Need To Prepare Better
          </h2>
          <p className="mt-3 text-slate-600">
            One platform to find interviewers, practice under real conditions,
            and turn feedback into measurable improvement.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featureData.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#4A52A8]/30 hover:shadow-lg hover:shadow-[#4A52A8]/10"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#4A52A8]/8 text-[#4A52A8] transition-colors group-hover:bg-[#4A52A8] group-hover:text-white">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {f.icon}
                </svg>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#1B1E3D]">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ----------------------------- How it works ------------------------------ */

const steps = [
  {
    n: "01",
    title: "Create Your Profile",
    desc: "Tell us your target role, companies, and timeline.",
  },
  {
    n: "02",
    title: "Find an Interviewer",
    desc: "Filter by company, role, and experience level.",
  },
  {
    n: "03",
    title: "Book a Session",
    desc: "Pick a time slot and confirm in a few clicks.",
  },
  {
    n: "04",
    title: "Practice & Improve",
    desc: "Get feedback, review your dial score, book again.",
  },
];

function HowItWorks() {
  return (
    <section id="how" className="bg-[#F5F6FC] py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Process</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#1B1E3D] sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-slate-600">
            Four steps stand between you and your next confident interview.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-4 md:gap-5">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="group relative flex items-center md:block"
            >
              {/* Connector for mobile (vertical) */}
              {i < steps.length - 1 && (
                <div className="absolute left-6 top-14 h-[calc(100%+1.5rem)] w-px bg-slate-200 md:hidden" />
              )}

              <div className="relative z-10 flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#4A52A8]/30 hover:shadow-lg hover:shadow-[#4A52A8]/10 md:h-full">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#4A52A8]/8 font-display text-sm font-bold text-[#4A52A8] transition-colors duration-300 group-hover:bg-[#4A52A8] group-hover:text-white">
                    {s.n}
                  </span>
                  <span className="font-display text-3xl font-bold text-[#4A52A8]/10 transition-colors duration-300 group-hover:text-[#4A52A8]/20">
                    {s.n}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-base font-bold text-[#1B1E3D]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {s.desc}
                </p>
              </div>

              {/* Connector arrow for desktop (horizontal, between cards) */}
              {i < steps.length - 1 && (
                <div className="absolute right-[-1.65rem] top-1/2 z-20 hidden -translate-y-1/2 md:flex">
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 bg-white text-[#4A52A8] shadow-sm">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ----------------------------- Why InterviewHub --------------------------- */

const why = [
  {
    title: "Real Interview Experience",
    desc: "Practice with interviewers who actually conduct hiring interviews at real companies.",
    percent: 90,
  },
  {
    title: "Constructive Feedback",
    desc: "Every session ends with specific, actionable notes — not just a score.",
    percent: 85,
  },
  {
    title: "Flexible Scheduling",
    desc: "Book sessions around your classes, exams, and other commitments.",
    percent: 95,
  },
  {
    title: "Placement-Focused Preparation",
    desc: "Questions and formats modeled on real campus placement rounds.",
    percent: 88,
  },
];

function WhyInterviewHub() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Why InterviewHub</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#1B1E3D] sm:text-4xl">
              Built around what actually moves your readiness
            </h2>
            <p className="mt-3 max-w-md text-slate-600">
              Every feature on InterviewHub exists to close the gap between "I
              studied this" and "I can perform this under pressure."
            </p>

            <div className="mt-10 space-y-7">
              {why.map((w) => (
                <div key={w.title} className="flex gap-4">
                  <ReadinessDial
                    size={44}
                    percent={w.percent}
                    stroke={4}
                    className="mt-0.5 shrink-0"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#1B1E3D]">
                      {w.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">
                      {w.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-3xl bg-linear-to-br from-[#262B5C] to-[#4A52A8] p-8 text-white shadow-2xl shadow-[#262B5C]/30">
            <p className="text-sm font-semibold uppercase tracking-wide text-white/70">
              Average outcome
            </p>
            <div className="mt-6 flex items-end gap-4">
              <ReadinessDial size={88} percent={91} stroke={7} />
              <div>
                <p className="font-display text-4xl font-bold">91%</p>
                <p className="text-sm text-white/70">
                  readiness score after 3 sessions
                </p>
              </div>
            </div>
            <hr className="my-7 border-white/15" />
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="font-display text-2xl font-bold">4.8/5</p>
                <p className="text-sm text-white/70">
                  Average interviewer rating
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold">48 hrs</p>
                <p className="text-sm text-white/70">
                  Average time to first booking
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------- CTA ----------------------------------- */

function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#1B1E3D] py-20">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7C5CFC]/20 blur-3xl" />
      <Container className="relative text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready To Ace Your Next Interview?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-white/70">
          Join InterviewHub today and start practicing with confidence.
        </p>
        <a
          href="/signup"
          className="mt-8 inline-block rounded-lg bg-white px-7 py-3.5 text-sm font-semibold text-[#1B1E3D] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#F5F6FC] hover:shadow-xl"
        >
          Create Free Account
        </a>
      </Container>
    </section>
  );
}

/* -------------------------------- Page ------------------------------------ */
