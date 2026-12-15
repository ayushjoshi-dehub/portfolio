import { lazy, Suspense, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "motion/react";
import Alert from "../components/Alert";
import CopyEmailButton from "../components/CopyEmailButton";
import MagneticButton from "../components/MagneticButton";
import SectionHeader from "../components/SectionHeader";
import { mySocials, SITE_META } from "../constants";
import { MOTION_EASE } from "../lib/motion";

const Particles = lazy(() =>
  import("../components/Particles").then((mod) => ({ default: mod.Particles }))
);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateContact = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim() || name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_RE.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!message.trim() || message.trim().length < 10) {
    errors.message = "Please share a few details (at least 10 characters).";
  }
  return errors;
};

const Contact = ({
  onBackToTop,
  enableMagnetic = true,
  enableHeavyEffects = true,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const showAlertMessage = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContact(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      await emailjs.send(
        "service_79b0nyj",
        "template_17us8im",
        {
          from_name: formData.name.trim(),
          to_name: "Ayush",
          from_email: formData.email.trim(),
          to_email: SITE_META.email,
          message: formData.message.trim(),
        },
        "pn-Bw_mS1_QQdofuV"
      );
      setIsLoading(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      showAlertMessage("success", "Your message has been sent!");
    } catch (error) {
      setIsLoading(false);
      console.error(error);
      showAlertMessage(
        "danger",
        "Could not send right now. Please reach out via email or WhatsApp."
      );
    }
  };

  return (
    <section className="relative c-space mt-24 pb-16 md:mt-32" id="contact">
      {enableHeavyEffects && (
        <Suspense fallback={null}>
          <Particles
            className="pointer-events-none absolute inset-0 -z-50"
            quantity={75}
            ease={80}
            color="#ffffff"
            refresh
          />
        </Suspense>
      )}

      {showAlert && <Alert type={alertType} text={alertMessage} />}

      <SectionHeader
        index="05"
        eyebrow="Contact"
        title="Ready to Ship Your Next Product?"
        subtitle="Tell me what you're building and your timeline. I typically reply within 24 hours."
        action={
          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-midnight px-4 py-2 font-mono text-xs uppercase tracking-wider text-neutral-200 transition hover:border-aqua hover:text-white"
          >
            <span>Back to top / Begin again</span>
            <img src="/assets/arrow-up.svg" alt="" className="size-3.5" />
          </button>
        }
      />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Contact, WhatsApp & Socials */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-midnight/90 p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-mint">
              <span className="size-1.5 rounded-full bg-mint" />
              <span>{SITE_META.availability}</span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
              Let&apos;s turn your idea into fast, reliable software.
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              Startups, SaaS teams, and local businesses: reach out directly by
              email, WhatsApp, or the form.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-aqua/50 bg-aqua/10 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-white transition hover:bg-aqua hover:text-primary"
              >
                <span>Email</span>
                <img src="/assets/arrow-up.svg" alt="" className="size-3.5" />
              </a>

              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-mint transition hover:bg-mint hover:text-primary"
              >
                <span>WhatsApp</span>
                <img src="/assets/arrow-up.svg" alt="" className="size-3.5" />
              </a>

              <CopyEmailButton />
            </div>
          </div>

          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              Socials
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {mySocials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-neutral-300 transition hover:border-aqua/50 hover:text-white"
                >
                  <img
                    src={social.icon}
                    alt=""
                    loading="lazy"
                    width="16"
                    height="16"
                    className="size-4"
                  />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Validated Form + Animated Success State */}
        <div className="rounded-2xl border border-white/[0.08] bg-midnight/90 p-6 sm:p-8 lg:col-span-7">
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: MOTION_EASE }}
              className="flex min-h-[20rem] flex-col items-center justify-center text-center"
            >
              <div className="grid size-16 place-items-center rounded-full border border-mint/40 bg-mint/15">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-8 text-mint"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, ease: MOTION_EASE }}
                  />
                </svg>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Message received!
              </h3>
              <p className="mt-2 max-w-md text-sm text-neutral-400">
                Thanks for reaching out. I&apos;ll review your project details
                and get back to you within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setIsSuccess(false)}
                className="mt-6 cursor-pointer rounded-full border border-white/15 px-5 py-2 font-mono text-xs uppercase tracking-wider text-neutral-200 transition hover:border-aqua hover:text-white"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form className="w-full" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="field-label">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="field-input field-input-focus"
                    placeholder="Your name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    required
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 font-mono text-xs text-coral"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="field-label">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="field-input field-input-focus"
                    placeholder="you@company.com"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    required
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 font-mono text-xs text-coral"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 mb-6">
                <label htmlFor="message" className="field-label">
                  Project Brief
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="field-input field-input-focus"
                  placeholder="Tell me about your project, goals, and timeline..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  required
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-1.5 font-mono text-xs text-coral"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <MagneticButton
                type="submit"
                disabled={!enableMagnetic || isLoading}
                data-cursor="OPEN"
                className="w-full cursor-pointer rounded-xl border border-aqua/50 bg-aqua px-5 py-3.5 text-center font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary transition hover:bg-white disabled:opacity-60"
              >
                {!isLoading ? "Send Message" : "Sending..."}
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
