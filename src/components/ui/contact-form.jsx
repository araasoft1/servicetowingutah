"use client";

import Link from "next/link";
import { useForm, ValidationError } from "@formspree/react";
import { business } from "@/lib/business";

const labelClass = "block text-[0.8125rem] font-bold leading-tight text-black/80";

const fieldClass =
  "mt-1 w-full rounded-lg border border-black/25 bg-transparent px-3 py-2 text-left text-[1rem] leading-snug text-black transition-colors placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 sm:text-sm";

const errorClass = "mt-1.5 border-l-2 border-secondary pl-2 text-xs text-black";

const transportationTypes = [
  "Luxury & exotic vehicle",
  "Classic & collector car",
  "Electric vehicle / Tesla",
  "Long-distance transportation",
  "Dealership transfer",
  "Commercial fleet transportation",
  "Auto transport carrier / logistics",
  "Other vehicle transportation",
];

export function ContactForm() {
  const [state, handleSubmit] = useForm(business.formspreeId);

  if (state.succeeded) {
    return (
      <div role="status" className="rounded-panel border border-black/15 bg-paper p-5">
        <p className="text-body-sm font-black uppercase">Request sent</p>
        <p className="mt-2 text-body-sm text-black/75">
          Thanks, we have your details and will call you back shortly. If it is urgent, call{" "}
          <a href={business.phoneHref} className="font-bold text-primary hover:underline">
            {business.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 text-left">
      <input type="hidden" name="_subject" value="New quote request from servicetowingutah.com" />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name or company
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className={fieldClass}
          />
          <ValidationError field="name" errors={state.errors} className={errorClass} />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            placeholder="(555) 123-4567"
            className={fieldClass}
          />
          <ValidationError field="phone" errors={state.errors} className={errorClass} />
        </div>
      </div>

      <div>
        <label htmlFor="transportation_type" className={labelClass}>
          Transportation type
        </label>
        <select
          id="transportation_type"
          name="transportation_type"
          required
          defaultValue=""
          className={fieldClass}
        >
          <option value="" disabled>
            Select a service
          </option>
          {transportationTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <ValidationError field="transportation_type" errors={state.errors} className={errorClass} />
      </div>

      <div>
        <label htmlFor="vehicle" className={labelClass}>
          Vehicle year, make and model
        </label>
        <input
          id="vehicle"
          name="vehicle"
          type="text"
          required
          placeholder="e.g. 2025 Tesla Model Y"
          className={fieldClass}
        />
        <ValidationError field="vehicle" errors={state.errors} className={errorClass} />
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div>
          <label htmlFor="pickup_location" className={labelClass}>
            Pickup location
          </label>
          <input
            id="pickup_location"
            name="pickup_location"
            type="text"
            required
            placeholder="Address or city"
            className={fieldClass}
          />
          <ValidationError field="pickup_location" errors={state.errors} className={errorClass} />
        </div>

        <div>
          <label htmlFor="delivery_destination" className={labelClass}>
            Delivery destination
          </label>
          <input
            id="delivery_destination"
            name="delivery_destination"
            type="text"
            required
            placeholder="Address or city"
            className={fieldClass}
          />
          <ValidationError field="delivery_destination" errors={state.errors} className={errorClass} />
        </div>
      </div>

      <div>
        <label htmlFor="details" className={labelClass}>
          Additional details (optional)
        </label>
        <textarea
          id="details"
          name="details"
          rows={3}
          placeholder="Vehicle condition, requested date, carrier pickup, storage needs..."
          className={`${fieldClass} resize-y`}
        />
        <ValidationError field="details" errors={state.errors} className={errorClass} />
      </div>

      <div>
        <div className="flex items-start gap-2.5">
          <input
            id="agree"
            name="agree"
            type="checkbox"
            required
            className="mt-0.5 size-4 shrink-0 rounded border-black/30 accent-secondary"
          />
          <label htmlFor="agree" className="text-xs leading-snug text-black/70">
            I agree to the{" "}
            <Link
              href="/terms-of-service"
              className="font-bold text-black underline decoration-secondary decoration-2 underline-offset-2 hover:text-secondary"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              className="font-bold text-black underline decoration-secondary decoration-2 underline-offset-2 hover:text-secondary"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>
        <ValidationError field="agree" errors={state.errors} className={errorClass} />
      </div>

      <ValidationError errors={state.errors} className={errorClass} />

      <button
        type="submit"
        disabled={state.submitting}
        className="w-full rounded-xl bg-secondary px-8 py-3 text-sm font-bold text-black transition-colors duration-200 hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state.submitting ? "Preparing." : "Prepare quote request email"}
      </button>
    </form>
  );
}
