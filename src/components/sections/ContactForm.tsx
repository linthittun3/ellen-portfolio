'use client';

import {
  AlertCircle,
  CheckCircle2,
  Send,
} from 'lucide-react';
import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { buttonClasses } from '@/components/ui/Button';
import { PROFILE } from '@/data/profile';
import { cn } from '@/lib/utils';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const FIELD_ORDER: Array<keyof FormValues> = [
  'name',
  'email',
  'subject',
  'message',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return errors;
}

const fieldClasses = (hasError: boolean) =>
  cn(
    'w-full rounded-xl border bg-background px-4 py-3 text-[14.5px] text-foreground shadow-[inset_0_1px_2px_rgb(0_0_0_/_0.03)] transition-colors duration-200 placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/30',
    hasError
      ? 'border-[#C0573F] focus:border-[#C0573F] dark:border-[#DE8C79]'
      : 'border-border focus:border-accent',
  );

const labelClasses =
  'mb-2 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-2 flex items-center gap-1.5 text-[12px] font-medium text-[#A8432D] dark:text-[#F0A18F]"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

/**
 * Client-side validated contact form.
 * With no backend required, a valid submission opens the visitor's email app
 * with the message pre-filled — swap `handleSubmit` for a form service later
 * if server-side delivery is preferred.
 */
export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'ready'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange =
    (field: keyof FormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((previous) => ({ ...previous, [field]: event.target.value }));
      setErrors((previous) => ({ ...previous, [field]: undefined }));
      if (status === 'ready') setStatus('idle');
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const field = formRef.current?.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('ready');
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8 md:p-9"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-[1.6rem] font-medium leading-tight text-foreground">
            Send a message
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            Fill in the form and your email app will open with the message
            ready to send.
          </p>
        </div>
        <span
          aria-hidden="true"
          className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong sm:inline-flex"
        >
          <Send className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={handleChange('name')}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={fieldClasses(Boolean(errors.name))}
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange('email')}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={fieldClasses(Boolean(errors.email))}
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subject" className={labelClasses}>
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="What would you like to talk about?"
          value={values.subject}
          onChange={handleChange('subject')}
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          className={fieldClasses(Boolean(errors.subject))}
        />
        <FieldError id="contact-subject-error" message={errors.subject} />
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tell me a little about the opportunity, collaboration or project…"
          value={values.message}
          onChange={handleChange('message')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={cn(fieldClasses(Boolean(errors.message)), 'resize-y')}
        />
        <FieldError id="contact-message-error" message={errors.message} />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11.5px] text-muted">All fields are required.</p>
        <button
          type="submit"
          className={buttonClasses('primary', 'md', 'group w-full sm:w-auto')}
        >
          Send Message
          <Send
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      <div aria-live="polite">
        {status === 'ready' && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent-soft/70 p-4 text-[13px] leading-relaxed text-foreground">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong"
              aria-hidden="true"
            />
            <p>
              Your email app should now be open with your message ready to
              send. If nothing happened, email directly at{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-semibold underline decoration-accent underline-offset-2 transition-colors hover:text-accent-strong"
              >
                {PROFILE.email}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
