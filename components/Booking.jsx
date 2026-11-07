"use client";

import { useEffect, useMemo, useState } from "react";
import siteConfig from "@/data/siteConfig";
import { serviceCategories } from "@/data/services";
import { formatPrice, formatDuration, formatTime } from "@/lib/format";
import {
  getMonthGrid,
  getSlotsForDate,
  isClosedOn,
  isSameDay,
  startOfDay,
} from "@/lib/hours";
import { submitBooking, formatLongDate, isValidPhone, isValidEmail } from "@/lib/booking";
import { useBooking } from "@/components/BookingContext";
import Icon from "@/components/ui/Icon";

const STEPS = [
  { id: 1, label: "Service" },
  { id: 2, label: "Date" },
  { id: 3, label: "Details" },
];

const CHANNEL_COPY = {
  whatsapp: "We'll open WhatsApp with your request ready to send.",
  email: "We'll open your email app with your request ready to send.",
  phone: "We'll start a call so you can confirm with us directly.",
  external: "We'll take you to our booking tool to finish up.",
};

export default function Booking() {
  const {
    services,
    selectedIds,
    toggleService,
    totalPrice,
    totalDuration,
    hasFromPricing,
  } = useBooking();

  const [step, setStep] = useState(1);
  const [monthOffset, setMonthOffset] = useState(0);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [details, setDetails] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
    agreed: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  // "Today" is read on the client only, so the server and client renders match.
  const [today, setToday] = useState(null);
  useEffect(() => setToday(startOfDay(new Date())), []);

  // A service added from the menu should bring the visitor to the date step.
  useEffect(() => {
    if (selectedIds.length && step === 1 && result) setResult(null);
  }, [selectedIds, step, result]);

  // Changing the services can invalidate a slot that no longer fits.
  useEffect(() => {
    setTime(null);
  }, [totalDuration]);

  const viewDate = useMemo(() => {
    const base = today || new Date();
    return new Date(base.getFullYear(), base.getMonth() + monthOffset, 1);
  }, [today, monthOffset]);

  const monthGrid = useMemo(
    () => getMonthGrid(viewDate.getFullYear(), viewDate.getMonth()),
    [viewDate]
  );

  const slots = useMemo(() => {
    if (!date) return [];
    return getSlotsForDate(date, totalDuration || 30, new Date());
  }, [date, totalDuration]);

  const canLeaveStep1 = services.length > 0;
  const canLeaveStep2 = Boolean(date && time);

  function validateDetails() {
    const next = {};
    if (!details.name.trim()) next.name = "Please tell us your name.";
    if (!details.phone.trim()) {
      next.phone = "We need a phone number to confirm your appointment.";
    } else if (!isValidPhone(details.phone)) {
      next.phone = "That doesn't look like a valid phone number.";
    }
    if (details.email.trim() && !isValidEmail(details.email)) {
      next.email = "That doesn't look like a valid email address.";
    }
    if (!details.agreed) {
      next.agreed = "Please accept the deposit and cancellation policy.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onConfirm() {
    setSubmitting(true);
    const response = await submitBooking({
      services,
      date,
      time,
      name: details.name.trim(),
      phone: details.phone.trim(),
      email: details.email.trim(),
      notes: details.notes.trim(),
      agreed: details.agreed,
    });
    setSubmitting(false);
    setResult(response);
  }

  function restart() {
    setResult(null);
    setStep(1);
    setDate(null);
    setTime(null);
    setErrors({});
  }

  const priceLabel = formatPrice(totalPrice, { from: hasFromPricing });

  return (
    <section
      id="booking"
      className="py-24 px-6 bg-espresso-900 text-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 flex flex-col justify-center reveal-on-scroll">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">
              Secure Your <br />
              <span className="text-brand-400 italic">Spot</span>
            </h2>
            <p className="text-stone-300 mb-8 font-light">
              Pick your treatments and a time that suits you. It takes about a
              minute.
            </p>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-stone-300">
                <span className="p-2 rounded-full bg-white/5 border border-white/10 shrink-0">
                  <Icon name="whatsapp" className="w-4 h-4" />
                </span>
                <span>{CHANNEL_COPY[siteConfig.booking.method]}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-300">
                <span className="p-2 rounded-full bg-white/5 border border-white/10 shrink-0">
                  <Icon name="calendar" className="w-4 h-4" />
                </span>
                <span>{siteConfig.booking.cancellationPolicy}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-300">
                <span className="p-2 rounded-full bg-white/5 border border-white/10 shrink-0">
                  <Icon name="check" className="w-4 h-4" />
                </span>
                <span>{siteConfig.booking.depositPolicy}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-8 bg-white rounded-3xl p-5 sm:p-6 md:p-8 shadow-2xl text-espresso-900 reveal-on-scroll delay-200">
            {result ? (
              <SuccessPanel result={result} onRestart={restart} />
            ) : (
              <>
                <ol className="flex items-center gap-2 sm:gap-4 mb-8 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-stone-400">
                  {STEPS.map((item, index) => (
                    <li key={item.id} className="flex items-center gap-2 sm:gap-4">
                      <button
                        type="button"
                        onClick={() => item.id < step && setStep(item.id)}
                        disabled={item.id >= step}
                        aria-current={item.id === step ? "step" : undefined}
                        className={`transition-colors ${
                          item.id === step
                            ? "text-brand-700"
                            : item.id < step
                              ? "text-espresso-900 hover:text-brand-700"
                              : "text-stone-400"
                        } disabled:cursor-default`}
                      >
                        {String(item.id).padStart(2, "0")}. {item.label}
                      </button>
                      {index < STEPS.length - 1 ? (
                        <span className="w-6 sm:w-8 h-px bg-stone-200" aria-hidden="true" />
                      ) : null}
                    </li>
                  ))}
                </ol>

                {step === 1 ? (
                  <StepServices
                    selectedIds={selectedIds}
                    onToggle={toggleService}
                  />
                ) : null}

                {step === 2 ? (
                  <StepDateTime
                    today={today}
                    viewDate={viewDate}
                    monthGrid={monthGrid}
                    monthOffset={monthOffset}
                    setMonthOffset={setMonthOffset}
                    date={date}
                    setDate={(value) => {
                      setDate(value);
                      setTime(null);
                    }}
                    time={time}
                    setTime={setTime}
                    slots={slots}
                    totalDuration={totalDuration}
                  />
                ) : null}

                {step === 3 ? (
                  <StepDetails
                    details={details}
                    setDetails={setDetails}
                    errors={errors}
                    services={services}
                    date={date}
                    time={time}
                    priceLabel={priceLabel}
                    totalDuration={totalDuration}
                  />
                ) : null}

                <div className="mt-8 pt-6 border-t border-stone-200">
                  {services.length ? (
                    <p className="text-xs text-stone-500 mb-4">
                      {services.length} service{services.length > 1 ? "s" : ""} ·{" "}
                      <span className="text-espresso-900 font-medium">{priceLabel}</span>{" "}
                      · {formatDuration(totalDuration)}
                      {date ? ` · ${formatLongDate(date)}` : ""}
                      {time ? ` at ${formatTime(time)}` : ""}
                    </p>
                  ) : null}

                  <div className="flex flex-col-reverse sm:flex-row gap-3">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="min-h-[52px] px-6 py-4 rounded-xl border border-stone-300 text-sm font-medium hover:border-brand-500 hover:text-brand-700 transition-colors"
                      >
                        Back
                      </button>
                    ) : null}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step + 1)}
                        disabled={step === 1 ? !canLeaveStep1 : !canLeaveStep2}
                        className="flex-1 min-h-[52px] py-4 bg-espresso-900 text-white rounded-xl font-medium text-sm hover:bg-brand-600 transition-colors shadow-lg disabled:bg-stone-200 disabled:text-stone-400 disabled:shadow-none disabled:cursor-not-allowed"
                      >
                        {step === 1
                          ? canLeaveStep1
                            ? "Choose a date"
                            : "Select at least one service"
                          : canLeaveStep2
                            ? "Add your details"
                            : "Pick a date and time"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => validateDetails() && onConfirm()}
                        disabled={submitting}
                        className="flex-1 min-h-[52px] py-4 bg-brand-500 text-white rounded-xl font-medium text-sm hover:bg-brand-600 transition-colors shadow-lg disabled:opacity-60"
                      >
                        {submitting ? "Sending…" : "Confirm booking"}
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepServices({ selectedIds, onToggle }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium mb-4">
        Which treatments would you like?
      </legend>
      <div className="max-h-[22rem] overflow-y-auto pr-1 -mr-1 space-y-6">
        {serviceCategories.map((category) => (
          <div key={category.id}>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 mb-2">
              {category.name}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {category.items.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`text-left p-4 rounded-xl cursor-pointer transition-colors relative block ${
                      isSelected
                        ? "border-2 border-brand-500 bg-brand-50"
                        : "border border-stone-200 hover:border-brand-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggle(item.id)}
                      className="sr-only"
                    />
                    {isSelected ? (
                      <span className="absolute top-3 right-3 text-brand-600">
                        <Icon name="check-circle" className="w-5 h-5" />
                      </span>
                    ) : null}
                    <span className="block font-medium text-sm mb-1 pr-6">
                      {item.name}
                    </span>
                    <span className="block text-xs text-stone-500">
                      {formatDuration(item.duration)} ·{" "}
                      {formatPrice(item.price, { from: item.priceFrom })}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

function StepDateTime({
  today,
  viewDate,
  monthGrid,
  monthOffset,
  setMonthOffset,
  date,
  setDate,
  time,
  setTime,
  slots,
  totalDuration,
}) {
  const monthLabel = viewDate.toLocaleDateString(siteConfig.locale, {
    month: "long",
    year: "numeric",
  });

  return (
    <div>
      <h4 className="text-sm font-medium mb-4">Select date &amp; time</h4>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-brand-50 rounded-xl p-4">
          <div className="flex justify-between items-center mb-4 text-sm font-medium">
            <button
              type="button"
              onClick={() => setMonthOffset(Math.max(0, monthOffset - 1))}
              disabled={monthOffset === 0}
              aria-label="Previous month"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Icon name="chevron-left" className="w-4 h-4" />
            </button>
            <span aria-live="polite">{monthLabel}</span>
            <button
              type="button"
              onClick={() =>
                setMonthOffset(
                  Math.min(siteConfig.booking.monthsAhead - 1, monthOffset + 1)
                )
              }
              disabled={monthOffset >= siteConfig.booking.monthsAhead - 1}
              aria-label="Next month"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Icon name="chevron-right" className="w-4 h-4" />
            </button>
          </div>

          <div
            className="grid grid-cols-7 gap-1 text-center text-xs text-stone-400 mb-2"
            aria-hidden="true"
          >
            {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
              <span key={`${day}-${index}`}>{day}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium">
            {monthGrid.map((day, index) => {
              if (!day) return <span key={`pad-${index}`} />;

              const isPast = today ? day < today : false;
              const closed = isClosedOn(day.getDay());
              const disabled = isPast || closed || !today;
              const isSelected = date && isSameDay(day, date);

              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  disabled={disabled}
                  onClick={() => setDate(day)}
                  aria-label={`${day.toLocaleDateString(siteConfig.locale, {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}${closed ? " — closed" : ""}`}
                  aria-pressed={Boolean(isSelected)}
                  className={`h-11 w-full rounded-full flex items-center justify-center transition-colors ${
                    isSelected
                      ? "bg-brand-500 text-white shadow-lg shadow-brand-500/30"
                      : disabled
                        ? "text-stone-300 cursor-not-allowed line-through decoration-stone-200"
                        : "text-espresso-900 hover:bg-white"
                  }`}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] text-stone-400 mt-3">
            Closed on{" "}
            {siteConfig.hours
              .filter((entry) => !entry.open)
              .map((entry) => entry.label)
              .join(", ") || "no days"}
            .
          </p>
        </div>

        <div className="flex-1">
          {!date ? (
            <p className="text-xs text-stone-500">
              Pick a date to see available times.
            </p>
          ) : slots.length ? (
            <>
              <p className="text-xs text-stone-500 mb-3">
                {formatDuration(totalDuration)} appointment on{" "}
                {formatLongDate(date)}
              </p>
              <div className="grid grid-cols-2 gap-2 content-start">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    aria-pressed={time === slot}
                    className={`min-h-[44px] py-2 px-3 rounded-lg text-xs transition-colors ${
                      time === slot
                        ? "bg-espresso-900 text-white shadow-md"
                        : "border border-stone-200 hover:bg-brand-50 hover:border-brand-300"
                    }`}
                  >
                    {formatTime(slot)}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="text-xs text-stone-500">
              No times left on {formatLongDate(date)} for a{" "}
              {formatDuration(totalDuration)} appointment. Please try another
              day.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function StepDetails({
  details,
  setDetails,
  errors,
  services,
  date,
  time,
  priceLabel,
  totalDuration,
}) {
  const update = (field) => (event) => {
    const value =
      event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setDetails((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-brand-50 rounded-xl p-4">
        <h4 className="text-sm font-medium mb-3">Your appointment</h4>
        <ul className="space-y-1 text-xs text-stone-600">
          {services.map((service) => (
            <li key={service.id} className="flex justify-between gap-4">
              <span>{service.name}</span>
              <span className="whitespace-nowrap">
                {formatPrice(service.price, { from: service.priceFrom })}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 pt-3 border-t border-brand-200 text-xs font-medium text-espresso-900 flex justify-between gap-4">
          <span>
            {date ? formatLongDate(date) : ""}
            {time ? ` · ${formatTime(time)}` : ""} · {formatDuration(totalDuration)}
          </span>
          <span className="whitespace-nowrap">{priceLabel}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field
          id="booking-name"
          label="Your name"
          required
          value={details.name}
          onChange={update("name")}
          error={errors.name}
          autoComplete="name"
        />
        <Field
          id="booking-phone"
          label="Phone number"
          required
          type="tel"
          value={details.phone}
          onChange={update("phone")}
          error={errors.phone}
          autoComplete="tel"
        />
      </div>

      <Field
        id="booking-email"
        label="Email (optional)"
        type="email"
        value={details.email}
        onChange={update("email")}
        error={errors.email}
        autoComplete="email"
      />

      <div>
        <label
          htmlFor="booking-notes"
          className="block text-xs font-medium text-stone-600 mb-1.5"
        >
          Anything we should know? (optional)
        </label>
        <textarea
          id="booking-notes"
          rows={3}
          value={details.notes}
          onChange={update("notes")}
          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm focus:border-brand-500 outline-none"
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-xs text-stone-600 cursor-pointer min-h-[44px]">
          <input
            type="checkbox"
            checked={details.agreed}
            onChange={update("agreed")}
            aria-invalid={Boolean(errors.agreed)}
            aria-describedby={errors.agreed ? "booking-agreed-error" : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-stone-300 text-brand-500 accent-brand-500"
          />
          <span>
            I agree to the deposit and cancellation policy.{" "}
            <span className="text-stone-500">
              {siteConfig.booking.depositPolicy}{" "}
              {siteConfig.booking.cancellationPolicy}
            </span>
          </span>
        </label>
        {errors.agreed ? (
          <p id="booking-agreed-error" className="text-xs text-accent-600 mt-1.5">
            {errors.agreed}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function Field({ id, label, error, required, ...rest }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-stone-600 mb-1.5">
        {label}
        {required ? <span className="text-accent-600"> *</span> : null}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full min-h-[44px] rounded-xl border px-4 py-3 text-sm outline-none transition-colors ${
          error
            ? "border-accent-500 focus:border-accent-600"
            : "border-stone-200 focus:border-brand-500"
        }`}
        {...rest}
      />
      {error ? (
        <p id={`${id}-error`} className="text-xs text-accent-600 mt-1.5">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SuccessPanel({ result, onRestart }) {
  if (!result.ok) {
    return (
      <div className="text-center py-8">
        <h3 className="text-2xl font-serif mb-2">We couldn&apos;t send that</h3>
        <p className="text-sm text-stone-600 mb-6">{result.error}</p>
        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-4 rounded-xl bg-espresso-900 text-white text-sm font-medium"
        >
          <Icon name="phone" className="w-4 h-4" />
          Call us instead
        </a>
      </div>
    );
  }

  return (
    <div className="text-center py-8" role="status">
      <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-100 text-brand-700 mb-4">
        <Icon name="check" className="w-7 h-7" />
      </span>
      <h3 className="text-2xl font-serif mb-2">Almost there</h3>
      <p className="text-sm text-stone-600 max-w-sm mx-auto mb-6">
        {CHANNEL_COPY[result.channel] ||
          "Your request is ready to send."}{" "}
        Send the message and we&apos;ll confirm your slot shortly.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {result.url ? (
          <a
            href={result.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-4 rounded-xl bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors"
          >
            Open it again
          </a>
        ) : null}
        <button
          type="button"
          onClick={onRestart}
          className="min-h-[52px] px-8 py-4 rounded-xl border border-stone-300 text-sm font-medium hover:border-brand-500 hover:text-brand-700 transition-colors"
        >
          Make another booking
        </button>
      </div>
    </div>
  );
}
