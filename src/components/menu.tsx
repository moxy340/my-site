"use client";

import {
  useEffect,
  useId,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Check, Coffee, Croissant, Minus, Plus } from "lucide-react";
import { CoffeeBranch, FloatingBean, RoasteryStamp } from "./coffee-decor";
import { Reveal } from "./reveal";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const items = [
  {
    name: "Market Street Espresso",
    detail: "A short, syrupy shot of our house blend.",
    price: "€3.20",
    kind: "coffee" as const,
  },
  {
    name: "Kells Flat White",
    detail: "Silky milk poured over a double ristretto.",
    price: "€3.90",
    kind: "coffee" as const,
  },
  {
    name: "Boyne Pour-Over",
    detail: "Single origin, brewed to order in small batches.",
    price: "€4.40",
    kind: "coffee" as const,
  },
  {
    name: "Brown-Butter Scone",
    detail: "Warm, with cultured butter and blackcurrant jam.",
    price: "€3.60",
    kind: "pastry" as const,
  },
  {
    name: "Almond Croissant",
    detail: "Laminated overnight and filled with almond cream.",
    price: "€4.20",
    kind: "pastry" as const,
  },
  {
    name: "Dark Rye Brownie",
    detail: "Seventy-percent chocolate, finished with sea salt.",
    price: "€4.00",
    kind: "pastry" as const,
  },
];

type Filter = "all" | "coffee" | "pastry";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "coffee", label: "Coffee" },
  { id: "pastry", label: "Pastries" },
];

// Edit these to match your opening hours.
const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
];

const MAX_GUESTS = 8;

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

/** Fades and lifts its children in right after mounting. */
function FadeIn({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div
      className={`transition duration-700 ease-out motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

function SuccessMark() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <span
      className={`grid size-14 place-items-center rounded-full bg-[#FAF5EE] text-[#9E472A] transition duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
        shown ? "scale-100 opacity-100" : "scale-50 opacity-0"
      }`}
    >
      <Check className="size-6" aria-hidden="true" />
    </span>
  );
}

function formatDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

/* ------------------------------------------------------------------ */
/* Menu list                                                           */
/* ------------------------------------------------------------------ */

function MenuList() {
  const [filter, setFilter] = useState<Filter>("all");
  const activeIndex = filters.findIndex((f) => f.id === filter);

  return (
    <div>
      {/* Category tabs with a sliding indicator */}
      <div
        role="tablist"
        aria-label="Menu category"
        className="relative grid grid-cols-3 rounded-full border border-[#C88A55]/50 bg-[#FAF5EE]/70 p-1 shadow-sm shadow-amber-950/10"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-[#2C1A12] shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            type="button"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`relative z-10 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E472A] ${
              filter === f.id
                ? "text-[#FAF5EE]"
                : "text-[#2C1A12]/70 hover:text-[#2C1A12]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Cards collapse and expand smoothly when the filter changes */}
      <div className="mt-6" role="tabpanel">
        {items.map((item, index) => {
          const Icon = item.kind === "coffee" ? Coffee : Croissant;
          const visible = filter === "all" || filter === item.kind;
          return (
            <Reveal key={item.name} delay={index * 60}>
              <div
                aria-hidden={!visible}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out motion-reduce:transition-none ${
                  visible
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                {/* Padding gives the lift and the shadow room; it collapses with the row */}
                <div
                  className={`overflow-hidden transition-[padding] duration-500 ease-in-out motion-reduce:transition-none ${
                    visible ? "px-2 pb-3 pt-2" : "p-0"
                  }`}
                >
                  <article className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl border border-[#C88A55]/45 bg-[#FAF5EE]/90 px-4 py-4 shadow-md shadow-amber-950/10 transition-all duration-300 before:pointer-events-none before:absolute before:inset-1.5 before:rounded-[10px] before:border before:border-dashed before:border-[#C88A55]/40 before:content-[''] hover:-translate-y-1 hover:border-[#C88A55] hover:shadow-md hover:shadow-amber-950/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:gap-6 sm:px-6 sm:py-5">
                    <span className="grid size-11 place-items-center rounded-full bg-[#9E472A]/10 text-[#9E472A] transition duration-300 group-hover:rotate-[-8deg] group-hover:bg-[#9E472A] group-hover:text-[#FAF5EE] motion-reduce:transform-none">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none">
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-xl text-[#2C1A12] sm:text-2xl">
                          {item.name}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="hidden h-px flex-1 border-b border-dotted border-[#C88A55] sm:block"
                        />
                      </div>
                      <p className="mt-1 text-sm text-[#2C1A12]/70">
                        {item.detail}
                      </p>
                    </div>
                    <p className="font-display text-xl text-[#9E472A] tabular-nums sm:text-2xl">
                      {item.price}
                    </p>
                  </article>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Booking form                                                        */
/* ------------------------------------------------------------------ */

type Errors = Partial<Record<"name" | "contact" | "date" | "time", string>>;

const inputClass =
  "w-full rounded-xl border border-[#FAF5EE]/25 bg-[#FAF5EE]/10 px-4 py-3 text-base text-[#FAF5EE] placeholder:text-[#FAF5EE]/45 transition duration-300 focus:border-[#C88A55] focus:bg-[#FAF5EE]/15 focus:outline-none focus:ring-2 focus:ring-[#C88A55]/40";

function BookingForm() {
  const uid = useId();
  const [today, setToday] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-CA")); // YYYY-MM-DD, local time
  }, []);

  function clearError(key: keyof Errors) {
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "Enter a name for the booking.";
    const isEmail = /^\S+@\S+\.\S+$/.test(contact.trim());
    const isPhone = contact.replace(/\D/g, "").length >= 7;
    if (!contact.trim()) next.contact = "Enter an email or phone number.";
    else if (!isEmail && !isPhone)
      next.contact = "Use a valid email or a phone number.";
    if (!date) next.date = "Choose a date.";
    else if (today && date < today) next.date = "Choose a date from today on.";
    if (!time) next.time = "Choose a time.";
    return next;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      // TODO: replace with your real endpoint, e.g.
      // await fetch("/api/reservations", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ name, contact, date, time, guests, note }),
      // });
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("done");
    } catch {
      setStatus("idle");
      setErrors({ contact: "Something went wrong. Try again in a moment." });
    }
  }

  function reset() {
    setName("");
    setContact("");
    setDate("");
    setTime("");
    setGuests(2);
    setNote("");
    setErrors({});
    setStatus("idle");
  }

  const errorText = (key: keyof Errors) =>
    errors[key] ? (
      <p
        id={`${uid}-${key}-error`}
        className="mt-1.5 text-sm text-[#F4B9A0]"
        role="alert"
      >
        {errors[key]}
      </p>
    ) : null;

  const fieldA11y = (key: keyof Errors) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined,
  });

  if (status === "done") {
    return (
      <FadeIn>
        <div className="flex min-h-[28rem] flex-col items-start justify-center gap-5">
          <SuccessMark />
          <h3 className="font-display text-3xl">Table reserved</h3>
          <p className="max-w-sm leading-relaxed text-[#FAF5EE]/80">
            {guests === 1 ? "A table for 1" : `A table for ${guests}`} on{" "}
            {formatDate(date)} at {time}, under the name {name.trim()}. We’ll
            confirm using {contact.trim()}.
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-[#FAF5EE]/40 px-5 py-2.5 text-sm font-medium transition duration-300 hover:bg-[#FAF5EE] hover:text-[#2C1A12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A55]"
          >
            Book another table
          </button>
        </div>
      </FadeIn>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm">
          Name
        </label>
        <input
          id={`${uid}-name`}
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            clearError("name");
          }}
          className={inputClass}
          {...fieldA11y("name")}
        />
        {errorText("name")}
      </div>

      <div>
        <label htmlFor={`${uid}-contact`} className="mb-1.5 block text-sm">
          Email or phone
        </label>
        <input
          id={`${uid}-contact`}
          type="text"
          autoComplete="email"
          value={contact}
          onChange={(e) => {
            setContact(e.target.value);
            clearError("contact");
          }}
          className={inputClass}
          {...fieldA11y("contact")}
        />
        {errorText("contact")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-date`} className="mb-1.5 block text-sm">
            Date
          </label>
          <input
            id={`${uid}-date`}
            type="date"
            min={today || undefined}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              clearError("date");
            }}
            className={`${inputClass} [color-scheme:dark]`}
            {...fieldA11y("date")}
          />
          {errorText("date")}
        </div>

        <div>
          <span id={`${uid}-guests-label`} className="mb-1.5 block text-sm">
            Guests
          </span>
          <div
            role="group"
            aria-labelledby={`${uid}-guests-label`}
            className="flex items-center justify-between rounded-xl border border-[#FAF5EE]/25 bg-[#FAF5EE]/10 p-1.5"
          >
            <button
              type="button"
              aria-label="Fewer guests"
              disabled={guests <= 1}
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              className="grid size-9 place-items-center rounded-lg transition duration-200 hover:bg-[#FAF5EE]/20 active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-[#C88A55]"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span
              key={guests}
              aria-live="polite"
              className="font-display text-xl tabular-nums"
            >
              {guests}
            </span>
            <button
              type="button"
              aria-label="More guests"
              disabled={guests >= MAX_GUESTS}
              onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
              className="grid size-9 place-items-center rounded-lg transition duration-200 hover:bg-[#FAF5EE]/20 active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-[#C88A55]"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm">Time</legend>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {timeSlots.map((slot) => {
            const selected = time === slot;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setTime(slot);
                  clearError("time");
                }}
                className={`rounded-lg border px-2 py-2 text-sm tabular-nums transition duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A55] motion-reduce:transform-none ${
                  selected
                    ? "border-[#C88A55] bg-[#C88A55] text-[#2C1A12]"
                    : "border-[#FAF5EE]/25 hover:border-[#C88A55] hover:bg-[#FAF5EE]/10"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
        {errorText("time")}
      </fieldset>

      <div>
        <label htmlFor={`${uid}-note`} className="mb-1.5 block text-sm">
          Note <span className="text-[#FAF5EE]/60">(optional)</span>
        </label>
        <textarea
          id={`${uid}-note`}
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Allergies, a pram, a birthday"
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group relative w-full overflow-hidden rounded-full bg-[#C88A55] px-6 py-3.5 font-medium text-[#2C1A12] transition duration-300 hover:bg-[#D69A66] hover:shadow-lg hover:shadow-black/30 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF5EE] motion-reduce:transform-none"
      >
        <span
          className={`inline-flex items-center justify-center gap-2 transition duration-300 ${
            status === "sending" ? "opacity-0" : "opacity-100"
          }`}
        >
          Reserve a table
        </span>
        {status === "sending" && (
          <span className="absolute inset-0 grid place-items-center">
            <span
              className="size-5 animate-spin rounded-full border-2 border-[#2C1A12]/25 border-t-[#2C1A12] motion-reduce:animate-none"
              role="status"
              aria-label="Sending your reservation"
            />
          </span>
        )}
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function Menu() {
  return (
    <section
      id="menu"
      className="relative isolate overflow-hidden bg-[#F3E9DC] px-5 py-20 sm:px-8 sm:py-28"
      style={{
        // Soft parchment highlight and a faint caramel glow; both fade out
        // well before the section edges so the dividers stay seamless.
        backgroundImage:
          "radial-gradient(ellipse 70% 40% at 25% 45%, rgba(250,245,238,0.9), transparent), radial-gradient(ellipse 50% 35% at 85% 60%, rgba(200,138,85,0.10), transparent)",
      }}
    >
      {/* Decorative beans and sprig — behind content, never clickable */}
      <FloatingBean
        className="absolute -left-8 top-6 size-28 text-[#2C1A12] opacity-[0.12]"
        rotate={-28}
        duration={11}
        delay={-3}
      />
      <FloatingBean
        className="absolute right-6 top-28 hidden size-16 text-[#9E472A] opacity-[0.14] sm:block"
        rotate={40}
        duration={8}
        delay={-6}
      />
      <FloatingBean
        className="absolute -bottom-6 -right-6 size-36 text-[#2C1A12] opacity-[0.10]"
        rotate={-62}
        duration={13}
        delay={-1}
      />
      <FloatingBean
        className="absolute bottom-24 left-[3%] hidden size-12 text-[#C88A55] opacity-[0.15] md:block"
        rotate={75}
        duration={9}
        delay={-4}
      />
      <CoffeeBranch className="pointer-events-none absolute -bottom-2 left-0 hidden h-52 w-40 text-[#2C1A12] opacity-[0.10] xl:block" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl tracking-tight text-[#2C1A12] sm:text-6xl">
              Coffee & pastries
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#2C1A12]/70">
              Roasted in small lots and baked before opening. Prices in euro.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <MenuList />

          <Reveal delay={200}>
            <aside
              id="book"
              aria-labelledby="book-title"
              className="relative rounded-[2rem] bg-[#2C1A12] p-6 text-[#FAF5EE] shadow-xl shadow-amber-950/25 outline outline-1 outline-offset-4 outline-[#C88A55]/50 before:pointer-events-none before:absolute before:inset-3 before:rounded-[1.5rem] before:border before:border-dashed before:border-[#C88A55]/35 before:content-[''] sm:p-9 lg:sticky lg:top-24"
            >
              <RoasteryStamp className="pointer-events-none absolute -right-3 -top-9 size-24 rotate-12 text-[#C88A55] opacity-90" />

              <div className="relative">
                <h3
                  id="book-title"
                  className="font-display text-3xl sm:text-4xl"
                >
                  Book a table
                </h3>
                <p className="mb-7 mt-2 max-w-sm text-sm leading-relaxed text-[#FAF5EE]/75">
                  Pick a day and time, and we’ll set a table aside for you.
                </p>
                <BookingForm />
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
