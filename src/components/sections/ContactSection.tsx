import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
} from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ProfileCard } from '@/components/motion/ProfileCard';
import { AuroraFlow } from '@/components/ui/aurora-flow';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/data/profile';
import { useCopyEmail } from '@/hooks/useCopyEmail';
import { useLanguage } from '@/i18n/LanguageContext';
import { submitContactForm } from '@/lib/contact';
import { scrollToTarget } from '@/lib/scroll';
import type { ContactTopic } from '@/lib/types';
import { cn } from '@/lib/utils';

const TOPICS: ContactTopic[] = ['internship', 'freelance'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormValues {
  topic: ContactTopic;
  name: string;
  email: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

interface ClockParts {
  hm: string;
  sec: string;
}

function getJakartaClockParts(): ClockParts {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const hour = parts.find((p) => p.type === 'hour')?.value ?? '00';
    const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
    const second = parts.find((p) => p.type === 'second')?.value ?? '00';
    return { hm: `${hour}:${minute}`, sec: second };
  } catch {
    return { hm: '--:--', sec: '--' };
  }
}

export function ContactSection() {
  const { copy, pick } = useLanguage();
  const { copied, copyEmail } = useCopyEmail(PROFILE.email);
  const headingId = useId();

  const [clock, setClock] = useState<ClockParts>(getJakartaClockParts);

  const [values, setValues] = useState<FormValues>({
    topic: 'internship',
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<'name' | 'email' | 'message', boolean>>>(
    {},
  );
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Live Jakarta time (Asia/Jakarta, GMT+7)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(getJakartaClockParts());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleFocusContactForm = () => {
    setSubmitState('idle');
    window.setTimeout(() => {
      const target = nameRef.current;
      if (!target) return;
      scrollToTarget(target, { offset: -140 });
      target.focus({ preventScroll: true });
    }, 60);
  };

  const validateField = (field: 'name' | 'email' | 'message', raw: string): string | undefined => {
    const trimmed = raw.trim();
    if (field === 'name') {
      return trimmed.length < 2 ? copy.contact.validation.nameRequired : undefined;
    }
    if (field === 'email') {
      return !EMAIL_REGEX.test(trimmed) ? copy.contact.validation.emailInvalid : undefined;
    }
    if (trimmed.length < 10) return copy.contact.validation.messageShort;
    if (trimmed.length > 2000) return copy.contact.validation.messageLong;
    return undefined;
  };

  const handleFieldChange = (field: 'name' | 'email' | 'message', nextVal: string) => {
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field]) {
      const nextErr = validateField(field, nextVal);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleFieldBlur = (field: 'name' | 'email' | 'message') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (values[field].trim().length > 0 || touched[field]) {
      const err = validateField(field, values[field]);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    setSubmitState('submitting');
    const result = await submitContactForm({
      topic: values.topic,
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
      website: values.website,
    });

    if (result.ok) {
      setSubmitState('success');
      setValues((prev) => ({ ...prev, name: '', email: '', message: '', website: '' }));
      setErrors({});
      setTouched({});
    } else {
      setSubmitState('error');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby={headingId}
      className="relative w-full bg-bg-canvas"
    >
      <div className="grid w-full grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN: Sticky 100svh Atmospheric Cobalt Aurora + 3D Profile Card + Monumental "Contact" Wordmark */}
        <div className="relative lg:col-span-5">
          <div className="lg:sticky lg:top-0 lg:h-[100svh]">
            <AuroraFlow
              background="var(--color-bg-canvas)"
              color1="var(--color-aurora-haze)"
              color2="var(--color-aurora-core)"
              speed={32}
              size={130}
              angle={24}
              hover={85}
              reach={240}
              resolution={45}
              reduceMotion
              pauseOffscreen
              className="h-full w-full lg:min-h-[100svh]"
              contentClassName="flex h-full w-full flex-col justify-between gap-8 px-4 pt-20 pb-8 sm:px-6 sm:pt-24 sm:pb-10 lg:min-h-[100svh] lg:gap-5 lg:px-10 lg:pt-24 lg:pb-10 xl:px-14"
            >
              {/* Soft edge feathering so the Cobalt Aurora breathes out of the unified #F8FAFC canvas seamlessly */}
              <div
                aria-hidden="true"
                className="contact-aurora-feather pointer-events-none absolute inset-0 z-0"
              />

              {/* Centered Holographic 3D Profile Card */}
              <div className="relative z-10 my-auto flex w-full items-center justify-center py-2">
                <ProfileCard
                  name={PROFILE.displayName}
                  title={pick(PROFILE.role)}
                  handle={PROFILE.handle}
                  status={copy.hero.profileStatus}
                  contactText={copy.hero.profileContact}
                  avatarUrl={PROFILE.portraitUrl}
                  placeholderBadge={copy.hero.portraitBadge}
                  placeholderCaption={copy.hero.portraitCaption}
                  tiltStrength={12}
                  onContactClick={handleFocusContactForm}
                  className="max-w-[285px] sm:max-w-[305px] lg:max-w-[min(325px,39svh)] xl:max-w-[min(340px,40svh)]"
                />
              </div>

              <div className="relative z-10 space-y-3">
                <p className="max-w-xs text-sm leading-relaxed font-medium text-text-secondary">
                  {copy.contact.panelCaption}
                </p>
                <h2
                  id={headingId}
                  className="font-display text-[clamp(3rem,6.8vw,6rem)] leading-[0.9] font-normal tracking-[-0.03em] text-accent"
                >
                  {copy.contact.wordmark}
                </h2>
              </div>
            </AuroraFlow>
          </div>
        </div>

        {/* RIGHT COLUMN: Calm Scrollable Editorial Intro, Accessible Tabs, Live Jakarta Clock, Direct Email & Socials */}
        <div className="px-4 py-14 sm:px-6 sm:py-16 lg:col-span-7 lg:px-14 lg:pt-28 lg:pb-24 xl:px-20">
          <div className="max-w-2xl">
            {/* Editorial Intro Paragraphs */}
            <div className="space-y-5">
              <p className="text-xl leading-[1.45] font-normal tracking-[-0.015em] text-text-primary sm:text-2xl">
                {copy.contact.introLead}
              </p>
              <p className="text-base leading-[1.6] text-text-secondary sm:text-lg">
                {copy.contact.introBody}
              </p>
            </div>

            {/* Editorial Serverless Contact Form */}
            <div className="mt-10">
              {submitState === 'success' ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="space-y-5 rounded-2xl border border-border-hairline bg-bg-surface px-6 py-10 text-center"
                    >
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success-bg text-success">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-text-primary">
                          {copy.contact.successTitle}
                        </h3>
                        <p className="mx-auto max-w-md text-sm leading-relaxed text-text-secondary">
                          {copy.contact.successBody}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => setSubmitState('idle')}
                      >
                        {copy.contact.sendAnother}
                      </Button>
                    </div>
                  ) : (
                    <form
                      action="/api/contact"
                      method="POST"
                      noValidate
                      aria-labelledby={headingId}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      {/* Topic selector — semantic radio fieldset styled as crisp chips */}
                      <fieldset className="space-y-3">
                        <legend className="text-sm font-semibold text-text-primary">
                          {copy.contact.topicLegend}
                        </legend>
                        <div className="flex flex-wrap gap-2">
                          {TOPICS.map((topic) => {
                            const selected = values.topic === topic;
                            const chipId = `contact-topic-${topic}`;
                            return (
                              <label
                                key={topic}
                                htmlFor={chipId}
                                className={cn(
                                  'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-[2.5px] has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-accent',
                                  selected
                                    ? 'border-accent bg-accent-soft text-accent'
                                    : 'border-border-input bg-bg-surface text-text-secondary hover:border-text-primary hover:text-text-primary',
                                )}
                              >
                                <input
                                  id={chipId}
                                  type="radio"
                                  name="topic"
                                  value={topic}
                                  checked={selected}
                                  onChange={() => setValues((prev) => ({ ...prev, topic }))}
                                  className="sr-only"
                                />
                                <span>{copy.contact.topics[topic]}</span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>

                      {/* Honeypot anti-spam field */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
                      >
                        <label htmlFor="contact-website">Website</label>
                        <input
                          id="contact-website"
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          value={values.website}
                          onChange={(e) =>
                            setValues((prev) => ({ ...prev, website: e.target.value }))
                          }
                        />
                      </div>

                      {/* Name + Email side-by-side on sm+ */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-semibold text-text-primary"
                          >
                            {copy.contact.fields.nameLabel}{' '}
                            <span className="text-accent" aria-hidden="true">
                              *
                            </span>
                            <span className="sr-only">({copy.contact.fields.requiredMark})</span>
                          </label>
                          <input
                            ref={nameRef}
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            minLength={2}
                            maxLength={100}
                            autoComplete="name"
                            enterKeyHint="next"
                            placeholder={copy.contact.fields.namePlaceholder}
                            value={values.name}
                            onChange={(e) => handleFieldChange('name', e.target.value)}
                            onBlur={() => handleFieldBlur('name')}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'contact-name-error' : undefined}
                            className={cn(
                              'min-h-12 w-full rounded-xl border bg-bg-surface px-4 py-3 text-text-primary placeholder:text-text-muted transition-colors',
                              errors.name
                                ? 'border-error'
                                : 'border-border-input focus:border-accent',
                            )}
                          />
                          {errors.name ? (
                            <p
                              id="contact-name-error"
                              role="alert"
                              className="flex items-center gap-1.5 text-xs font-medium text-error"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.name}</span>
                            </p>
                          ) : null}
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-semibold text-text-primary"
                          >
                            {copy.contact.fields.emailLabel}{' '}
                            <span className="text-accent" aria-hidden="true">
                              *
                            </span>
                            <span className="sr-only">({copy.contact.fields.requiredMark})</span>
                          </label>
                          <input
                            ref={emailRef}
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            maxLength={160}
                            autoComplete="email"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            enterKeyHint="next"
                            placeholder={copy.contact.fields.emailPlaceholder}
                            value={values.email}
                            onChange={(e) => handleFieldChange('email', e.target.value)}
                            onBlur={() => handleFieldBlur('email')}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            className={cn(
                              'min-h-12 w-full rounded-xl border bg-bg-surface px-4 py-3 text-text-primary placeholder:text-text-muted transition-colors',
                              errors.email
                                ? 'border-error'
                                : 'border-border-input focus:border-accent',
                            )}
                          />
                          {errors.email ? (
                            <p
                              id="contact-email-error"
                              role="alert"
                              className="flex items-center gap-1.5 text-xs font-medium text-error"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.email}</span>
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {/* Message */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-semibold text-text-primary"
                        >
                          {copy.contact.fields.messageLabel}{' '}
                          <span className="text-accent" aria-hidden="true">
                            *
                          </span>
                          <span className="sr-only">({copy.contact.fields.requiredMark})</span>
                        </label>
                        <textarea
                          ref={messageRef}
                          id="contact-message"
                          name="message"
                          rows={4}
                          required
                          minLength={10}
                          maxLength={2000}
                          placeholder={copy.contact.fields.messagePlaceholder}
                          value={values.message}
                          onChange={(e) => handleFieldChange('message', e.target.value)}
                          onBlur={() => handleFieldBlur('message')}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'contact-message-error' : undefined}
                          className={cn(
                            'w-full resize-y rounded-xl border bg-bg-surface px-4 py-3 text-text-primary placeholder:text-text-muted transition-colors',
                            errors.message
                              ? 'border-error'
                              : 'border-border-input focus:border-accent',
                          )}
                        />
                        {errors.message ? (
                          <p
                            id="contact-message-error"
                            role="alert"
                            className="flex items-center gap-1.5 text-xs font-medium text-error"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.message}</span>
                          </p>
                        ) : null}
                      </div>

                      {/* Error Banner with direct mailto fallback */}
                      {submitState === 'error' ? (
                        <div
                          role="alert"
                          className="flex items-start gap-3 rounded-xl border border-error/30 bg-error-bg p-4 text-sm text-error"
                        >
                          <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <div className="space-y-1">
                            <p className="font-semibold">{copy.contact.errorTitle}</p>
                            <p className="text-xs leading-relaxed">
                              {copy.contact.errorFallback}{' '}
                              <a
                                href={`mailto:${PROFILE.email}`}
                                className="font-semibold underline underline-offset-2"
                              >
                                {PROFILE.email}
                              </a>
                              .
                            </p>
                          </div>
                        </div>
                      ) : null}

                      <Button
                        type="submit"
                        size="lg"
                        loading={submitState === 'submitting'}
                        className="w-full sm:w-auto"
                      >
                        {submitState === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>{copy.contact.submitting}</span>
                          </>
                        ) : (
                          <>
                            <span>{copy.contact.submit}</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </Button>
                    </form>
                  )}
            </div>

            {/* 3-Column Utility Metadata Row (Response · Based in · Live Jakarta Time) */}
            <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-border-hairline pt-8 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
                  {copy.contact.metaResponseLabel}
                </dt>
                <dd className="mt-1.5 text-lg font-medium text-text-primary">
                  {copy.contact.metaResponseValue}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
                  {copy.contact.metaLocationLabel}
                </dt>
                <dd className="mt-1.5 text-lg font-medium text-text-primary">
                  {copy.contact.metaLocationValue}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
                  {copy.contact.metaTimeLabel}
                </dt>
                <dd className="mt-1.5 flex items-baseline font-mono text-lg font-medium text-text-primary">
                  <span>{clock.hm}</span>
                  <span className="text-text-muted">:{clock.sec}</span>
                  <span className="ml-2 text-xs font-normal text-text-muted">GMT+7</span>
                </dd>
              </div>
            </dl>

            {/* Prefer Email? Giant Underlined Email + Inline Copy Pill */}
            <div className="mt-10 space-y-2.5">
              <p className="text-sm font-medium text-text-muted">{copy.contact.preferEmail}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all text-2xl font-medium tracking-[-0.02em] text-text-primary underline decoration-border-input/70 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent sm:text-3xl"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-border-input bg-bg-surface px-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? copy.contact.copiedEmail : copy.contact.copyEmail}</span>
                </button>
              </div>
              <div role="status" aria-live="polite" className="sr-only">
                {copied ? copy.contact.copiedEmail : ''}
              </div>
            </div>

            {/* Socials Row */}
            <div className="mt-10 space-y-2.5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
                {copy.contact.socialsLabel}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-text-primary underline decoration-border-input/70 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {PROFILE.links.github ? (
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-text-primary underline decoration-border-input/70 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-text-primary underline decoration-border-input/70 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  <span>CV PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
