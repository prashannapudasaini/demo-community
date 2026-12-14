import { useState } from 'react';
import { CheckCircle2, Info, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CONTACT_DATA } from '../data/contact';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const INITIAL_FORM = {
  fullName: '',
  organization: '',
  email: '',
  topic: CONTACT_DATA.inquiryTopics[0],
  message: '',
};

export default function ContactPage() {
  useDocumentTitle(
    'Contact — AURORA GROUP',
    'Corporate communications desk, inquiry validation form (frontend-only), and office location placeholders.'
  );

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      nextErrors.message = 'Please include a brief summary (minimum 12 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedPayload({
      ...form,
      referenceCode: `LOCAL-PREVIEW-${String(Date.now()).slice(-5)}`,
    });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedPayload(null);
  };

  return (
    <div>
      <PageHeader
        number="06"
        eyebrow={CONTACT_DATA.intro.eyebrow}
        title={CONTACT_DATA.intro.title}
        subtitle={CONTACT_DATA.intro.subtitle}
      />

      <section className="py-section bg-surface-white">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Clean Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 bg-white border border-azure-border/75 shadow-editorial rounded-xl">
              <div className="flex items-start gap-3 p-4 mb-7 bg-surface-sky/80 border border-azure-border/65 text-xs text-ink-muted leading-relaxed rounded-lg">
                <Info className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Frontend-Only Disclosure:</strong> This contact form performs client-side validation and local confirmation preview only. No data is transmitted to a server.
                </span>
              </div>

              {submittedPayload ? (
                <div className="space-y-5 py-6" role="status" aria-live="polite">
                  <div className="inline-flex items-center gap-2.5 text-azure">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    <span className="eyebrow-label text-azure">
                      Local Validation Preview Complete
                    </span>
                  </div>
                  <h2 className="text-3xl font-serif text-ink">
                    Inquiry Formatted Locally ({submittedPayload.referenceCode})
                  </h2>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    Thank you, <strong>{submittedPayload.fullName}</strong>. Because this site operates strictly frontend-only, your inquiry for <em>{submittedPayload.topic}</em> was validated locally and was not sent over a network.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full btn-glacier-dark px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    Compose Another Preview
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-err' : undefined}
                        className="w-full border border-azure-border bg-surface-ice px-4 py-3 text-sm text-ink focus:border-azure focus:outline-none rounded-lg"
                        placeholder="Your name"
                      />
                      {errors.fullName && (
                        <p id="fullName-err" className="mt-1.5 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
                      >
                        Organization (Optional)
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        className="w-full border border-azure-border bg-surface-ice px-4 py-3 text-sm text-ink focus:border-azure focus:outline-none rounded-lg"
                        placeholder="Institution or company"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-err' : undefined}
                        className="w-full border border-azure-border bg-surface-ice px-4 py-3 text-sm text-ink focus:border-azure focus:outline-none rounded-lg"
                        placeholder="name@organization.com"
                      />
                      {errors.email && (
                        <p id="email-err" className="mt-1.5 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="topic"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
                      >
                        Inquiry Subject
                      </label>
                      <select
                        id="topic"
                        name="topic"
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full border border-azure-border bg-surface-ice px-4 py-3 text-sm text-ink focus:border-azure focus:outline-none rounded-lg"
                      >
                        {CONTACT_DATA.inquiryTopics.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
                    >
                      Inquiry Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-err' : undefined}
                      className="w-full border border-azure-border bg-surface-ice px-4 py-3 text-sm text-ink focus:border-azure focus:outline-none rounded-lg"
                      placeholder="Describe your inquiry or community dossier request"
                    />
                    {errors.message && (
                      <p id="message-err" className="mt-1.5 text-xs text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full btn-glacier-dark px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    Validate Inquiry Preview
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Office Placeholders & Map Schematic */}
          <div className="lg:col-span-5 space-y-5">
            {CONTACT_DATA.offices.map((office) => (
              <div
                key={office.id}
                className="p-6 bg-white border border-azure-border/65 space-y-2.5 rounded-xl"
              >
                <span className="eyebrow-label text-azure block">{office.label}</span>
                <h2 className="text-2xl font-serif text-ink">{office.city}</h2>
                <div className="space-y-1.5 text-xs text-ink-muted pt-1">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{office.address}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-azure shrink-0" aria-hidden="true" />
                    <span>{office.email}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-azure shrink-0" aria-hidden="true" />
                    <span>{office.phone}</span>
                  </p>
                </div>
              </div>
            ))}

            <div className="p-6 bg-surface-ice border border-azure-border space-y-3 rounded-xl">
              <span className="eyebrow-label block">Regional Coordinates · Map Slot</span>
              <div className="aspect-[16/9] border border-azure-border bg-surface-white flex flex-col items-center justify-center text-center p-6 space-y-2 rounded-lg">
                <MapPin className="w-6 h-6 text-azure" aria-hidden="true" />
                <p className="font-serif text-xl text-ink">
                  Interactive Geographic Map Slot
                </p>
                <p className="text-xs text-ink-muted max-w-xs">
                  Verified headquarters and 14 community coordinates populate here once spatial GIS data is provided.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
