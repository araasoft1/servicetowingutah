"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "@formspree/react";
import {
  ArrowClockwise,
  ArrowLeft,
  ArrowRight,
  Car,
  Check,
  Package,
  Phone,
  WarningCircle,
} from "@phosphor-icons/react";
import { business } from "@/lib/business";
import "./TransportQuoteForm.css";

const STORAGE_KEY = "stut-transport-quote-draft-v2";
const TOTAL_STEPS = 3;

const EMPTY = {
  haulType: "",
  tripType: "",
  haulDetails: "",
  routeMode: "locations",
  pickup: "",
  dropoff: "",
  distance: "",
  distanceUnit: "mi",
  contact: "",
};

const HAUL_LABELS = {
  vehicle: "Vehicle",
  other: "Equipment, cargo or other",
};

const TRIP_LABELS = {
  local: "In-city / nearby",
  long: "Long distance / long haul",
};

const labelClass = "block text-sm font-bold leading-tight text-black/80";
const fieldBase =
  "w-full rounded-xl border border-black/25 bg-white px-4 py-3 text-left text-[1rem] leading-snug text-black transition-colors placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 sm:text-sm";
const fieldClass = `${fieldBase} mt-1.5`;
const stepTitleClass =
  "text-[clamp(1.6rem,1.25rem+1vw,2.35rem)] font-black uppercase leading-[0.95] tracking-tight focus:outline-none";
const optionBase =
  "flex items-center gap-3 rounded-2xl border p-5 text-left transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 sm:p-6";
const optionActive = "border-secondary bg-secondary/10 ring-1 ring-secondary";
const optionIdle = "border-black/15 bg-paper hover:border-black/35";

function Choice({ selected, onClick, icon: Icon, title }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`${optionBase} ${selected ? optionActive : optionIdle}`}
    >
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors ${
          selected ? "bg-secondary text-black" : "bg-black/5 text-black/70"
        }`}
        aria-hidden="true"
      >
        <Icon size={22} weight="bold" />
      </span>
      <span className="text-base font-black leading-tight text-black sm:text-lg">{title}</span>
    </button>
  );
}

function Segmented({ label, value, onChange, options }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-xl bg-black/[0.06] p-1">
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-colors duration-200 ${
              selected ? "bg-paper text-black shadow-sm" : "text-black/55 hover:text-black"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function normalizeData(value) {
  const source = value && typeof value === "object" ? value : {};
  return {
    ...EMPTY,
    haulType: source.haulType === "other" || source.haulType === "vehicle" ? source.haulType : "",
    tripType: source.tripType === "local" || source.tripType === "long" ? source.tripType : "",
    haulDetails: typeof source.haulDetails === "string" ? source.haulDetails : "",
    routeMode: source.routeMode === "distance" ? "distance" : "locations",
    pickup: typeof source.pickup === "string" ? source.pickup : "",
    dropoff: typeof source.dropoff === "string" ? source.dropoff : "",
    distance: typeof source.distance === "string" ? source.distance : "",
    distanceUnit: source.distanceUnit === "km" ? "km" : "mi",
    contact: typeof source.contact === "string" ? source.contact : "",
  };
}

function validateContact(contact) {
  const value = (typeof contact === "string" ? contact : "").trim();
  if (!value) return "Add your phone number or email so we can send your quote.";
  if (value.includes("@")) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
    return "";
  }
  if (!/^[0-9+()\-.\s]{7,}$/.test(value)) return "Enter a valid phone number or email.";
  return "";
}

function buildPayload(data) {
  const routeParts = [];
  if (data.routeMode === "locations") {
    if (data.pickup.trim()) routeParts.push(`Pickup: ${data.pickup.trim()}`);
    if (data.dropoff.trim()) routeParts.push(`Drop-off: ${data.dropoff.trim()}`);
  } else if (data.distance.trim()) {
    routeParts.push(
      `Distance: ${data.distance.trim()} ${data.distanceUnit === "mi" ? "miles" : "km"}`,
    );
  }

  const contact = data.contact.trim();
  const isEmail = contact.includes("@");

  return {
    _subject: "New transport quote request from servicetowingutah.com",
    _gotcha: "",
    form_name: "Transport hero quote",
    haul_type: HAUL_LABELS[data.haulType] || "",
    trip_type: TRIP_LABELS[data.tripType] || "",
    haul_details: data.haulDetails.trim(),
    route_mode: data.routeMode === "distance" ? "Distance only" : "Pickup & drop-off",
    pickup: data.routeMode === "locations" ? data.pickup.trim() : "",
    dropoff: data.routeMode === "locations" ? data.dropoff.trim() : "",
    distance:
      data.routeMode === "distance" && data.distance.trim()
        ? `${data.distance.trim()} ${data.distanceUnit === "mi" ? "miles" : "km"}`
        : "",
    location_distance: routeParts.join(" | "),
    contact_mode: isEmail ? "Email" : "Phone",
    phone: isEmail ? "" : contact,
    email: isEmail ? contact : "",
    contact_details: contact,
  };
}

function summaryRows(data) {
  const rows = [];
  if (HAUL_LABELS[data.haulType]) rows.push({ label: "Moving", value: HAUL_LABELS[data.haulType] });
  if (TRIP_LABELS[data.tripType]) rows.push({ label: "Distance", value: TRIP_LABELS[data.tripType] });
  if (data.haulDetails.trim()) rows.push({ label: "Load", value: data.haulDetails.trim() });
  if (data.routeMode === "locations") {
    if (data.pickup.trim()) rows.push({ label: "Pickup", value: data.pickup.trim() });
    if (data.dropoff.trim()) rows.push({ label: "Drop-off", value: data.dropoff.trim() });
  } else if (data.distance.trim()) {
    rows.push({
      label: "Approx. distance",
      value: `${data.distance.trim()} ${data.distanceUnit === "mi" ? "miles" : "km"}`,
    });
  }
  if (data.contact.trim()) {
    rows.push({
      label: data.contact.includes("@") ? "Email" : "Phone",
      value: data.contact.trim(),
    });
  }
  return rows;
}

export default function TransportQuoteForm() {
  const [state, handleSubmit, resetFormspree] = useForm(business.formspreeId);
  const [data, setData] = useState(EMPTY);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [hydrated, setHydrated] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const headingRef = useRef(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved && typeof saved === "object") {
          if (saved.data) setData(normalizeData(saved.data));
          if (Number.isInteger(saved.step) && saved.step >= 0 && saved.step < TOTAL_STEPS) {
            setStep(saved.step);
          }
        }
      }
    } catch {
      // Ignore unreadable drafts - the form still works without storage.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || state.succeeded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, step }));
    } catch {
      // Storage can be unavailable in private browsing; never block the form.
    }
  }, [data, step, hydrated, state.succeeded]);

  useEffect(() => {
    if (state.succeeded) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Nothing to clean up.
      }
    }
  }, [state.succeeded]);

  useEffect(() => {
    if (!hydrated) return;
    headingRef.current?.focus({ preventScroll: true });
  }, [step, hydrated]);

  const update = (field, value) => {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => (Object.keys(current).length ? {} : current));
  };

  const chooseAndAdvance = (field, value) => {
    setData((current) => ({ ...current, [field]: value }));
    setErrors({});
    setStep((current) => Math.min(TOTAL_STEPS - 1, current + 1));
  };

  const back = () => {
    setErrors({});
    setStep((current) => Math.max(0, current - 1));
  };

  const submit = (event) => {
    event.preventDefault();
    const snapshot = normalizeData(data);
    const contactError = validateContact(snapshot.contact);
    if (contactError) {
      setErrors({ contact: contactError });
      return;
    }
    setErrors({});
    setSubmittedData(snapshot);
    handleSubmit(buildPayload(snapshot));
  };

  const startAnother = () => {
    setData(EMPTY);
    setStep(0);
    setErrors({});
    setSubmittedData(null);
    resetFormspree();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to clean up.
    }
  };

  const retry = () => {
    resetFormspree();
  };

  if (state.succeeded) {
    const rows = summaryRows(submittedData || data);
    return (
      <div className="tq-card w-full rounded-[28px] border border-white/15 bg-paper p-6 text-black sm:p-8 lg:p-10">
        <div role="status" className="tq-step">
          <span className="grid size-12 place-items-center rounded-full bg-secondary text-black">
            <Check size={24} weight="bold" aria-hidden="true" />
          </span>
          <h2 className={`mt-4 ${stepTitleClass}`}>We&apos;ve got your transport request.</h2>
          <p className="mt-3 text-sm leading-relaxed text-black/70">
            Dispatch will review the details and get back to you. If the move is urgent, call{" "}
            <a href={business.phoneHref} className="font-bold text-primary hover:underline">
              {business.phoneDisplay}
            </a>
            .
          </p>

          {rows.length > 0 && (
            <dl className="mt-5 grid gap-2.5 rounded-xl border border-black/10 bg-black/[0.03] p-4 sm:grid-cols-2">
              {rows.map((row) => (
                <div key={row.label}>
                  <dt className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-black/45">
                    {row.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium leading-snug text-black">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={business.phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-black hover:text-white sm:flex-none"
            >
              <Phone size={18} weight="bold" aria-hidden="true" />
              Call dispatch
            </a>
            <button
              type="button"
              onClick={startAnother}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-black/20 px-5 py-3 text-sm font-bold text-black transition-colors hover:border-black hover:bg-black hover:text-white sm:flex-none"
            >
              <ArrowClockwise size={18} weight="bold" aria-hidden="true" />
              Request another
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (state.errors) {
    return (
      <div className="tq-card w-full rounded-[28px] border border-white/15 bg-paper p-6 text-black sm:p-8 lg:p-10">
        <div role="alert" className="tq-step">
          <span className="grid size-12 place-items-center rounded-full bg-secondary text-black">
            <WarningCircle size={26} weight="bold" aria-hidden="true" />
          </span>
          <h2 className={`mt-4 ${stepTitleClass}`}>Your request didn&apos;t go through.</h2>
          <p className="mt-3 text-sm leading-relaxed text-black/70">
            Something went wrong while sending your details. Nothing was lost - you can try again
            or call dispatch at{" "}
            <a href={business.phoneHref} className="font-bold text-primary hover:underline">
              {business.phoneDisplay}
            </a>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={retry}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-black hover:text-white sm:flex-none"
            >
              <ArrowClockwise size={18} weight="bold" aria-hidden="true" />
              Try again
            </button>
            <a
              href={business.phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-black/20 px-5 py-3 text-sm font-bold text-black transition-colors hover:border-black hover:bg-black hover:text-white sm:flex-none"
            >
              <Phone size={18} weight="bold" aria-hidden="true" />
              Call now
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tq-card mx-auto w-full rounded-[28px] border border-white/15 bg-paper p-5 text-black sm:p-7 lg:p-9">
      <form noValidate onSubmit={submit} aria-label="Transport quote request">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            {step > 0 && (
              <button
                type="button"
                onClick={back}
                aria-label="Previous question"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-black/55 transition-colors hover:text-black"
              >
                <ArrowLeft size={18} weight="bold" aria-hidden="true" />
                Back
              </button>
            )}
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            {Array.from({ length: TOTAL_STEPS }).map((_, index) => (
              <span
                key={index}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  index === step
                    ? "w-8 bg-secondary"
                    : index < step
                      ? "w-4 bg-black"
                      : "w-4 bg-black/15"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 min-h-[240px] sm:min-h-[260px]">
          {step === 0 && (
            <div key="step-0" className="tq-step">
              <h3 ref={headingRef} tabIndex={-1} className={stepTitleClass}>
                What are we moving?
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Choice
                  selected={data.haulType === "vehicle"}
                  onClick={() => chooseAndAdvance("haulType", "vehicle")}
                  icon={Car}
                  title="A vehicle"
                />
                <Choice
                  selected={data.haulType === "other"}
                  onClick={() => chooseAndAdvance("haulType", "other")}
                  icon={Package}
                  title="Equipment or cargo"
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div key="step-1" className="tq-step">
              <h3 ref={headingRef} tabIndex={-1} className={stepTitleClass}>
                How far?
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Choice
                  selected={data.tripType === "local"}
                  onClick={() => chooseAndAdvance("tripType", "local")}
                  icon={Car}
                  title="In-city / nearby"
                />
                <Choice
                  selected={data.tripType === "long"}
                  onClick={() => chooseAndAdvance("tripType", "long")}
                  icon={Package}
                  title="Long distance / long haul"
                />
              </div>
              <div className="mt-5">
                <label htmlFor="tq-haul" className={labelClass}>
                  Vehicle or load details
                </label>
                <textarea
                  id="tq-haul"
                  name="haul_details"
                  rows={3}
                  maxLength={400}
                  value={data.haulDetails}
                  onChange={(event) => update("haulDetails", event.target.value)}
                  placeholder="e.g. 2019 Ford F-350 pickup, 7,000 lb - or skid steer, pallet, equipment..."
                  className={`${fieldClass} resize-none`}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div key="step-2" className="tq-step">
              <h3 ref={headingRef} tabIndex={-1} className={stepTitleClass}>
                Where is it going?
              </h3>

              <div className="mt-5">
                <Segmented
                  label="Route details"
                  value={data.routeMode}
                  onChange={(value) => update("routeMode", value)}
                  options={[
                    { value: "locations", label: "Pickup & drop-off" },
                    { value: "distance", label: "Distance only" },
                  ]}
                />
              </div>

              {data.routeMode === "locations" ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="tq-pickup" className={labelClass}>
                      Pickup location
                    </label>
                    <input
                      id="tq-pickup"
                      name="pickup"
                      type="text"
                      maxLength={140}
                      value={data.pickup}
                      onChange={(event) => update("pickup", event.target.value)}
                      placeholder="Address or city"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="tq-dropoff" className={labelClass}>
                      Drop-off location
                    </label>
                    <input
                      id="tq-dropoff"
                      name="dropoff"
                      type="text"
                      maxLength={140}
                      value={data.dropoff}
                      onChange={(event) => update("dropoff", event.target.value)}
                      placeholder="Address or city"
                      className={fieldClass}
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-4">
                  <label htmlFor="tq-distance" className={labelClass}>
                    Approximate distance
                  </label>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <input
                      id="tq-distance"
                      name="distance"
                      type="number"
                      min="0"
                      inputMode="numeric"
                      value={data.distance}
                      onChange={(event) => update("distance", event.target.value)}
                      placeholder="e.g. 120"
                      className={`${fieldBase} min-w-0 flex-1`}
                    />
                    <div
                      role="group"
                      aria-label="Distance unit"
                      className="inline-flex rounded-xl border border-black/25 bg-white p-0.5"
                    >
                      {[
                        { value: "mi", label: "Miles" },
                        { value: "km", label: "Km" },
                      ].map((unit) => (
                        <button
                          key={unit.value}
                          type="button"
                          aria-pressed={data.distanceUnit === unit.value}
                          onClick={() => update("distanceUnit", unit.value)}
                          className={`rounded-lg px-3.5 py-2.5 text-xs font-bold transition-colors ${
                            data.distanceUnit === unit.value
                              ? "bg-secondary text-black"
                              : "text-black/55 hover:text-black"
                          }`}
                        >
                          {unit.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-black/10 pt-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
            <div className="min-w-0 flex-1">
              <label htmlFor="tq-contact" className="sr-only">
                Phone number or email
              </label>
              <input
                id="tq-contact"
                name="contact"
                type="text"
                inputMode="email"
                autoComplete="email"
                maxLength={160}
                value={data.contact}
                onChange={(event) => update("contact", event.target.value)}
                placeholder="Cut the chitchat, type your contact details and we will get to you right away"
                aria-invalid={Boolean(errors.contact)}
                className={`${fieldBase} ${
                  errors.contact ? "border-secondary ring-1 ring-secondary" : ""
                }`}
              />
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="submit"
                disabled={state.submitting}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-black text-black transition-colors hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
              >
                {state.submitting ? "Sending..." : "Book transport"}
                <ArrowRight size={17} weight="bold" aria-hidden="true" />
              </button>
              <a
                href={business.phoneHref}
                aria-label={`Call ${business.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/20 px-4 py-3 text-sm font-bold text-black transition-colors hover:border-black hover:bg-black hover:text-white"
              >
                <Phone size={17} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Call</span>
              </a>
            </div>
          </div>
          {errors.contact && (
            <p role="alert" className="mt-2 flex items-start gap-1.5 text-xs font-medium text-black">
              <WarningCircle size={15} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-secondary" />
              {errors.contact}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
