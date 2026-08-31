import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarClock,
  X,
  Calendar,
  Clock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { createSlot } from "../../services/api/interviewerService";

// ---------- shared date helpers (all dates are plain "YYYY-MM-DD" strings) ----------

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

const pad2 = (n) => String(n).padStart(2, "0");

const toISODate = (year, month, day) =>
  `${year}-${pad2(month + 1)}-${pad2(day)}`;

const parseISODate = (value) => {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  return { year: y, month: m - 1, day: d };
};

const startOfToday = () => {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return t;
};

const todayISODate = () => {
  const t = new Date();
  return toISODate(t.getFullYear(), t.getMonth(), t.getDate());
};

// Monday-first offset for the 1st of the given month
const firstWeekdayOffset = (year, month) =>
  (new Date(year, month, 1).getDay() + 6) % 7;

const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

const formatDisplayDate = (value) => {
  const parsed = parseISODate(value);
  if (!parsed) return "";
  return `${pad2(parsed.day)} ${MONTH_NAMES[parsed.month].slice(0, 3)} ${parsed.year}`;
};

// ---------- time helpers ----------

// Parses a 24hr "HH:MM" string into 12hr hour / minute / period parts —
// used purely for display formatting of the trigger button's label.
const parseTime = (value) => {
  if (!value) return { hour: 9, minute: 0, period: "AM" };
  const [h, m] = value.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  let hour = h % 12;
  if (hour === 0) hour = 12;
  return { hour, minute: m, period };
};

// Builds a 24hr "HH:MM" string from 12hr hour / minute / period parts.
const buildTime = (hour12, minute, period) => {
  let h24 = hour12 % 12;
  if (period === "PM") h24 += 12;
  return `${pad2(h24)}:${pad2(minute)}`;
};

// If `dateValue` is today, returns the current wall-clock time as
// { hour24, minute } so pickers can block times that have already passed.
// For any other date (or no date), there's nothing to block.
const getMinAllowedTime = (dateValue) => {
  if (!dateValue || dateValue !== todayISODate()) return null;
  const now = new Date();
  return { hour24: now.getHours(), minute: now.getMinutes() };
};

// Rounds a { hour24, minute } moment up to the next 5-minute mark (the
// dial's granularity) and returns it in 12hr hour / minute / period form.
const roundUpToNextFive = ({ hour24, minute }) => {
  let total = hour24 * 60 + minute;
  const remainder = total % 5;
  if (remainder !== 0) total += 5 - remainder;
  if (total >= 24 * 60) total = 24 * 60 - 5;
  const h24 = Math.floor(total / 60);
  const m = total % 60;
  const period = h24 >= 12 ? "PM" : "AM";
  let hour = h24 % 12;
  if (hour === 0) hour = 12;
  return { hour, minute: m, period };
};

const HOUR_LABELS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTE_LABELS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

const DIAL_SIZE = 208; // px
const DIAL_NUMBER_RADIUS_PERCENT = 38;

// Analog clock face used for both hour and minute selection (Material-style).
// `items` is [{ value, label }]; the currently-selected one is highlighted
// with a filled dot and a hand pointing to it, disabled ones are greyed out.
const Dial = ({ items, selectedIndex, isDisabled, onSelect }) => {
  const angleStep = 360 / items.length;
  const handAngle = angleStep * selectedIndex - 90;
  const handLength = (DIAL_SIZE * DIAL_NUMBER_RADIUS_PERCENT) / 100;

  return (
    <div
      className="relative mx-auto rounded-full bg-slate-50"
      style={{ width: DIAL_SIZE, height: DIAL_SIZE }}
    >
      <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-700" />

      {selectedIndex >= 0 && (
        <span
          className="absolute left-1/2 top-1/2 h-0.5 origin-left rounded-full bg-indigo-700/70"
          style={{ width: handLength, transform: `rotate(${handAngle}deg)` }}
        />
      )}

      {items.map((item, i) => {
        const angle = ((angleStep * i - 90) * Math.PI) / 180;
        const left = `${50 + DIAL_NUMBER_RADIUS_PERCENT * Math.cos(angle)}%`;
        const top = `${50 + DIAL_NUMBER_RADIUS_PERCENT * Math.sin(angle)}%`;
        const selected = i === selectedIndex;
        const disabled = isDisabled(item);
        return (
          <button
            key={item.value}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(i)}
            style={{ left, top }}
            className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-sm transition-colors ${
              selected
                ? "bg-indigo-700 font-semibold text-white"
                : disabled
                  ? "cursor-not-allowed text-slate-300"
                  : "text-slate-600 hover:bg-indigo-100 hover:text-indigo-700"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
};

// ---------- DatePicker ----------
// Custom calendar popover. Emits the same "YYYY-MM-DD" string a native
// <input type="date" /> would, so parent state/logic is unaffected.
const DatePicker = ({ id, label, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const popoverRef = useRef(null);
  const today = startOfToday();
  const todayValue = todayISODate();
  const parsedValue = parseISODate(value);

  const [viewYear, setViewYear] = useState(
    parsedValue ? parsedValue.year : today.getFullYear(),
  );
  const [viewMonth, setViewMonth] = useState(
    parsedValue ? parsedValue.month : today.getMonth(),
  );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Bring the calendar fully into view the moment it opens, instead of
  // leaving it clipped by the modal's scroll area.
  useEffect(() => {
    if (isOpen) popoverRef.current?.scrollIntoView({ block: "nearest" });
  }, [isOpen]);

  const openPicker = () => {
    // sync the visible month to the current selection whenever it's reopened
    const p = parseISODate(value);
    setViewYear(p ? p.year : today.getFullYear());
    setViewMonth(p ? p.month : today.getMonth());
    setIsOpen((open) => !open);
  };

  const goToPrevMonth = () => {
    setViewMonth((m) => {
      if (m === 0) {
        setViewYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  };

  const goToNextMonth = () => {
    setViewMonth((m) => {
      if (m === 11) {
        setViewYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  };

  const leadingBlanks = firstWeekdayOffset(viewYear, viewMonth);
  const totalDays = daysInMonth(viewYear, viewMonth);
  const cells = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const isPast = (day) => new Date(viewYear, viewMonth, day) < today;
  const isSelected = (day) =>
    parsedValue &&
    parsedValue.year === viewYear &&
    parsedValue.month === viewMonth &&
    parsedValue.day === day;

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <button
        type="button"
        id={id}
        onClick={openPicker}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className="relative flex w-full items-center rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-left text-sm outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      >
        <Calendar
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <span className={value ? "text-slate-900" : "text-slate-400"}>
          {value ? formatDisplayDate(value) : "Select a date"}
        </span>
        <ChevronDown
          size={15}
          className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <motion.div
          ref={popoverRef}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="absolute z-20 mt-2 w-72 max-w-[calc(100vw-2.5rem)] rounded-xl border border-slate-200 bg-white p-3.5 shadow-lg shadow-slate-900/10"
        >
          {/* Month navigation */}
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={goToPrevMonth}
              aria-label="Previous month"
              className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm font-semibold text-slate-900">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={goToNextMonth}
              aria-label="Next month"
              className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Weekday labels */}
          <div className="mb-1 grid grid-cols-7">
            {WEEKDAY_LABELS.map((wd, idx) => (
              <span
                key={`${wd}-${idx}`}
                className="flex h-7 items-center justify-center text-xs font-medium text-slate-400"
              >
                {wd}
              </span>
            ))}
          </div>

          {/* Day grid */}
          <div className="grid grid-cols-7 gap-y-1">
            {cells.map((day, idx) => {
              if (day === null) return <span key={`blank-${idx}`} />;
              const disabled = isPast(day);
              const selected = isSelected(day);
              const isToday =
                toISODate(viewYear, viewMonth, day) === todayValue;
              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    onChange(toISODate(viewYear, viewMonth, day));
                    setIsOpen(false);
                  }}
                  className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm transition-colors ${
                    selected
                      ? "bg-indigo-700 font-semibold text-white ring-2 ring-indigo-200"
                      : disabled
                        ? "cursor-not-allowed text-slate-300"
                        : isToday
                          ? "font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-300 hover:bg-indigo-50"
                          : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
};

// ---------- TimePicker ----------
// Custom dropdown time picker. Emits the same 24hr "HH:MM" string a
// native <input type="time" /> would, so parent state/logic is unaffected.
// `date` (the slot's "YYYY-MM-DD") is only used to figure out whether "today"
// applies, so past times on the current day can be blocked on the dial.
const TimePicker = ({ id, label, value, onChange, date }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState("hour"); // "hour" | "minute"
  const [draftHour, setDraftHour] = useState(9);
  const [draftMinute, setDraftMinute] = useState(0);
  const [draftPeriod, setDraftPeriod] = useState("AM");
  const containerRef = useRef(null);
  const popoverRef = useRef(null);

  const minAllowed = getMinAllowedTime(date);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) popoverRef.current?.scrollIntoView({ block: "nearest" });
  }, [isOpen]);

  const openPicker = () => {
    if (value) {
      const p = parseTime(value);
      setDraftHour(p.hour);
      setDraftMinute(p.minute);
      setDraftPeriod(p.period);
    } else if (minAllowed) {
      const rounded = roundUpToNextFive(minAllowed);
      setDraftHour(rounded.hour);
      setDraftMinute(rounded.minute);
      setDraftPeriod(rounded.period);
    } else {
      setDraftHour(9);
      setDraftMinute(0);
      setDraftPeriod("AM");
    }
    setMode("hour");
    setIsOpen(true);
  };

  const toHour24 = (hour12, period) =>
    (hour12 % 12) + (period === "PM" ? 12 : 0);

  const isHourDisabled = (hour12) => {
    if (!minAllowed) return false;
    return toHour24(hour12, draftPeriod) < minAllowed.hour24;
  };

  const isMinuteDisabled = (minute) => {
    if (!minAllowed) return false;
    const hour24 = toHour24(draftHour, draftPeriod);
    if (hour24 > minAllowed.hour24) return false;
    if (hour24 < minAllowed.hour24) return true;
    return minute < minAllowed.minute;
  };

  const isPeriodDisabled = (period) =>
    Boolean(minAllowed) && period === "AM" && minAllowed.hour24 >= 12;

  const hourItems = HOUR_LABELS.map((h) => ({ value: h, label: String(h) }));
  const minuteItems = MINUTE_LABELS.map((m) => ({ value: m, label: pad2(m) }));

  const handleConfirm = () => {
    onChange(buildTime(draftHour, draftMinute, draftPeriod));
    setIsOpen(false);
  };

  const displayLabel = value
    ? (() => {
        const p = parseTime(value);
        return `${pad2(p.hour)}:${pad2(p.minute)} ${p.period}`;
      })()
    : "Select time";

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <button
        type="button"
        id={id}
        onClick={openPicker}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className="relative flex w-full items-center rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-left text-sm outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      >
        <Clock
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <span className={value ? "text-slate-900" : "text-slate-400"}>
          {displayLabel}
        </span>
        <ChevronDown
          size={15}
          className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <motion.div
          ref={popoverRef}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="absolute z-20 mt-2 w-72 max-w-[calc(100vw-2.5rem)] rounded-xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-900/10"
        >
          {/* Digital readout */}
          <div className="mb-4 flex items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => setMode("hour")}
              className={`rounded-lg px-2.5 py-1 text-2xl font-semibold tabular-nums transition-colors ${
                mode === "hour"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-800"
              }`}
            >
              {draftHour}
            </button>
            <span className="text-2xl font-semibold text-slate-300">:</span>
            <button
              type="button"
              onClick={() => setMode("minute")}
              className={`rounded-lg px-2.5 py-1 text-2xl font-semibold tabular-nums transition-colors ${
                mode === "minute"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-800"
              }`}
            >
              {pad2(draftMinute)}
            </button>

            <div className="ml-2 flex flex-col overflow-hidden rounded-lg border border-slate-200">
              {["AM", "PM"].map((p) => {
                const periodDisabled = isPeriodDisabled(p);
                return (
                  <button
                    key={p}
                    type="button"
                    disabled={periodDisabled}
                    onClick={() => setDraftPeriod(p)}
                    className={`px-2.5 py-1 text-xs font-medium transition-colors ${
                      draftPeriod === p
                        ? "bg-teal-500 text-white"
                        : periodDisabled
                          ? "cursor-not-allowed text-slate-300"
                          : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clock dial */}
          {mode === "hour" ? (
            <Dial
              items={hourItems}
              selectedIndex={HOUR_LABELS.indexOf(draftHour)}
              isDisabled={(item) => isHourDisabled(item.value)}
              onSelect={(i) => {
                setDraftHour(HOUR_LABELS[i]);
                setMode("minute");
              }}
            />
          ) : (
            <Dial
              items={minuteItems}
              selectedIndex={MINUTE_LABELS.indexOf(draftMinute)}
              isDisabled={(item) => isMinuteDisabled(item.value)}
              onSelect={(i) => setDraftMinute(MINUTE_LABELS[i])}
            />
          )}

          {/* Actions */}
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="rounded-lg bg-indigo-700 px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-indigo-800"
            >
              OK
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// ---------- Slots modal ----------

const Slots = ({ onClose, onSlotCreated }) => {
  const [date, setDate] = useState(todayISODate);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!date || !startTime || !endTime) {
      setError("Please fill all fields");
      return;
    }

    const startDateTime = new Date(`${date}T${startTime}`);
    const endDateTime = new Date(`${date}T${endTime}`);

    if (endDateTime <= startDateTime) {
      setError("End time must be after start time");
      return;
    }

    try {
      setLoading(true);

      const response = await createSlot({
        startTime: startDateTime.toISOString(),
        endTime: endDateTime.toISOString(),
      });

      onSlotCreated(response.slot);
      onClose();
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to create interview slot",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="min-w-0 max-h-[95vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/10 sm:p-7"
      >
        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
              <CalendarClock size={20} strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-semibold leading-tight text-slate-900">
                Add Interview Slot
              </h2>
              <p className="mt-1 text-sm leading-snug text-slate-500">
                Set your availability for upcoming mock interviews.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Date — custom calendar popover */}
          <DatePicker
            id="slot-date"
            label="Date"
            value={date}
            onChange={setDate}
          />

          {/* Start / End Time — custom scrollable time picker */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3">
            <TimePicker
              id="slot-start-time"
              label="Start Time"
              value={startTime}
              onChange={setStartTime}
              date={date}
            />
            <TimePicker
              id="slot-end-time"
              label="End Time"
              value={endTime}
              onChange={setEndTime}
              date={date}
            />
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2.5">
              <AlertCircle size={16} className="mt-0.5 shrink-0 text-red-500" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-1"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-700/20 transition-colors hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Creating..." : "Add Slot"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Slots;
