"use client";

import { useForm, ValidationError } from "@formspree/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { business } from "@/lib/business";

const labelClass = "text-body-sm font-bold uppercase tracking-wide";

const fieldClass =
  "mt-2 w-full rounded-xl border border-black/25 bg-transparent px-4 py-3 text-left text-body text-black transition-colors placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const errorClass = "mt-2 border-l-2 border-secondary pl-2 text-body-sm text-black";

export function ContactForm() {
  const [state, handleSubmit] = useForm(business.formspreeId);

  if (state.succeeded) {
    return (
      <div role="status" className="rounded-panel border border-black/15 bg-paper p-8">
        <p className="text-body font-black uppercase">Message sent</p>
        <p className="mt-3 text-body text-black/75">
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-center md:text-left">
      <input type="hidden" name="_subject" value="New contact request from servicetowingutah.com" />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div>
        <label htmlFor="name" className={labelClass}>
          Name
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
          placeholder="(801) 000-0000"
          className={fieldClass}
        />
        <ValidationError field="phone" errors={state.errors} className={errorClass} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Where are you, and what do you need?"
          className={`${fieldClass} resize-y`}
        />
        <ValidationError field="message" errors={state.errors} className={errorClass} />
      </div>

      <ValidationError errors={state.errors} className={errorClass} />

      <button
        type="submit"
        disabled={state.submitting}
        className="group mx-auto inline-flex w-fit items-center gap-3 rounded-xl bg-secondary px-8 py-3 text-body font-bold text-black transition-colors duration-200 hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-60 md:mx-0"
      >
        {state.submitting ? "Sending…" : "Send message"}
        <ArrowUpRight
          size={18}
          weight="bold"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </button>
    </form>
  );
}
