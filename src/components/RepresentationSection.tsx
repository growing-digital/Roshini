
import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, FileText, Mail, MapPin } from 'lucide-react';

import {
  ACTING_CREDENTIALS,
  MEASUREMENTS,
} from '../data/portfolioData';

interface RepresentationSectionProps {
  onOpenCompCard: () => void;
}

export default function RepresentationSection({
  onOpenCompCard,
}: RepresentationSectionProps) {
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>(
    'metric'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Editorial Campaign');
  const [dates, setDates] = useState('');
  const [notes, setNotes] = useState('');

  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    projectType: string;
    dates: string;
  } | null>(null);

  const [formError, setFormError] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setFormError(
        'Please provide your name and contact email address.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');

    setSubmittedSummary({
      name: name.trim(),
      projectType,
      dates: dates.trim() || 'Flexible / To be confirmed',
    });
  };

  const resetForm = () => {
    setSubmittedSummary(null);
    setName('');
    setEmail('');
    setProjectType('Editorial Campaign');
    setDates('');
    setNotes('');
    setFormError('');
  };

  return (
    <section
      id="representation"
      className="relative overflow-hidden bg-[#070709] py-20 text-white lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-rose-600/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">

          {/* LEFT COLUMN */}
          <div
            id="comp-card"
            className="space-y-8 lg:col-span-5"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-800/80 pb-6">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-rose-400">
                  03. Specifications
                </p>

                <h2 className="font-serif text-3xl font-normal tracking-tight text-zinc-50 sm:text-4xl">
                  Model Comp Card
                </h2>
              </div>

              {/* Measurement toggle */}
              <div
                role="group"
                aria-label="Measurement unit system"
                className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#111114] p-1"
              >
                <button
                  type="button"
                  onClick={() => setUnitSystem('metric')}
                  aria-pressed={unitSystem === 'metric'}
                  className={`min-h-[36px] rounded-md px-3 py-2 text-xs font-medium transition-all ${
                    unitSystem === 'metric'
                      ? 'bg-rose-600 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Metric (cm)
                </button>

                <button
                  type="button"
                  onClick={() => setUnitSystem('imperial')}
                  aria-pressed={unitSystem === 'imperial'}
                  className={`min-h-[36px] rounded-md px-3 py-2 text-xs font-medium transition-all ${
                    unitSystem === 'imperial'
                      ? 'bg-rose-600 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Imperial (in)
                </button>
              </div>
            </div>

            {/* Measurements */}
            <dl className="divide-y divide-zinc-800/80 border-b border-zinc-800/80">
              {MEASUREMENTS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 py-4 text-sm"
                >
                  <dt className="text-zinc-400">{item.label}</dt>

                  <dd className="font-mono font-medium tabular-nums text-zinc-100">
                    {unitSystem === 'metric'
                      ? item.metric
                      : item.imperial}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Skills */}
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-rose-400">
                  Profile
                </p>

                <h3 className="mt-2 font-serif text-2xl text-white">
                  Skills & Specialties
                </h3>
              </div>

              <ul className="space-y-3">
                {ACTING_CREDENTIALS.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-rose-500"
                    />

                    {line}
                  </li>
                ))}
              </ul>
            </div>

            {/* Comp card button */}
            <button
              type="button"
              onClick={onOpenCompCard}
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-lg border border-zinc-700 bg-[#111114] px-5 py-3 text-sm font-medium text-zinc-100 transition-all duration-300 hover:border-rose-500 hover:bg-rose-600"
            >
              <FileText
                size={17}
                className="text-rose-400 transition-colors group-hover:text-white"
              />

              Preview & Print Comp Card

              <span className="ml-auto text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-8 lg:col-span-7">

            {/* Booking heading */}
            <div className="space-y-3 border-b border-zinc-800/80 pb-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-rose-400">
                04. Direct Representation
              </p>

              <h2 className="font-serif text-3xl font-normal tracking-tight text-zinc-50 sm:text-4xl">
                Representation & Booking
              </h2>

              <p className="max-w-xl text-sm leading-7 text-zinc-400">
                For fashion campaigns, editorial photography, beauty
                projects and commercial collaborations, get in touch
                with Roshini directly.
              </p>
            </div>

            {/* Contact information */}
            <div className="grid grid-cols-1 gap-5 border-b border-zinc-800/80 pb-8 sm:grid-cols-2">
              <div className="flex gap-4 rounded-xl border border-zinc-800 bg-[#111114] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-500/10">
                  <MapPin className="text-rose-400" size={20} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">
                    Based in
                  </p>

                  <h3 className="mt-1 font-serif text-xl text-white">
                    Tamil Nadu, India
                  </h3>

                  <p className="mt-1 text-xs text-zinc-400">
                    Available for project enquiries
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-xl border border-zinc-800 bg-[#111114] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-500/10">
                  <Mail className="text-rose-400" size={20} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">
                    Booking enquiries
                  </p>

                  <h3 className="mt-1 font-serif text-xl text-white">
                    Direct Contact
                  </h3>

                  <p className="mt-1 text-xs text-zinc-400">
                    Fashion · Editorial · Commercial
                  </p>
                </div>
              </div>
            </div>

            {/* Booking form */}
            <div className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-6 sm:p-8">
              <div className="mb-7">
                <p className="text-xs uppercase tracking-[0.2em] text-rose-400">
                  Work With Roshini
                </p>

                <h3 className="mt-2 font-serif text-2xl text-zinc-50 sm:text-3xl">
                  Direct Casting & Editorial Inquiry
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  Share your project details, preferred dates and
                  creative brief for booking consideration.
                </p>
              </div>

              {submittedSummary ? (
                <div className="space-y-4 rounded-xl border border-zinc-700 bg-[#0A0A0D] p-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={22}
                      className="text-rose-500"
                    />

                    <h4 className="font-serif text-xl text-white">
                      Inquiry Submitted
                    </h4>
                  </div>

                  <p className="text-sm leading-7 text-zinc-300">
                    Thank you, {submittedSummary.name}. Your{' '}
                    <span className="text-white">
                      {submittedSummary.projectType}
                    </span>{' '}
                    enquiry has been recorded in this session.
                  </p>

                  <p className="text-xs text-zinc-500">
                    Project dates: {submittedSummary.dates}
                  </p>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-2 rounded-lg border border-zinc-700 px-5 py-2.5 text-xs text-zinc-200 transition-colors hover:border-rose-500 hover:text-white"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
                    >
                      {formError}
                    </p>
                  )}

                  {/* Name and email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-zinc-300">
                        Name / Production House *
                      </span>

                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name or company"
                        className="w-full rounded-lg border border-zinc-800 bg-[#070709] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-rose-500"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-zinc-300">
                        Contact Email *
                      </span>

                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder=""
                        className="w-full rounded-lg border border-zinc-800 bg-[#070709] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-rose-500"
                      />
                    </label>
                  </div>

                  {/* Project and date */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-zinc-300">
                        Project Type
                      </span>

                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full rounded-lg border border-zinc-800 bg-[#070709] px-4 py-3 text-sm text-white outline-none focus:border-rose-500"
                      >
                        <option value="Editorial Campaign">
                          Editorial Campaign
                        </option>

                        <option value="Fashion Photography">
                          Fashion Photography
                        </option>

                        <option value="Commercial Advertisement">
                          Commercial Advertisement
                        </option>

                        <option value="Beauty & Lifestyle">
                          Beauty & Lifestyle
                        </option>

                        <option value="Runway & Fashion Show">
                          Runway & Fashion Show
                        </option>

                        <option value="Film & Television">
                          Film & Television
                        </option>

                        <option value="Brand Collaboration">
                          Brand Collaboration
                        </option>
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-zinc-300">
                        Target Dates & Location
                      </span>

                      <input
                        type="text"
                        value={dates}
                        onChange={(e) => setDates(e.target.value)}
                        placeholder="e.g. December · Chennai"
                        className="w-full rounded-lg border border-zinc-800 bg-[#070709] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-rose-500"
                      />
                    </label>
                  </div>

                  {/* Notes */}
                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-zinc-300">
                      Project Brief / Additional Details
                    </span>

                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your project, brand, shoot concept, requirements and usage..."
                      className="w-full resize-y rounded-lg border border-zinc-800 bg-[#070709] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-rose-500"
                    />
                  </label>

                  {/* Submit */}
                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-xs text-xs leading-5 text-zinc-500">
                      Please provide accurate project details for
                      booking consideration.
                    </p>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-lg bg-rose-600 px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-rose-700 hover:shadow-lg hover:shadow-rose-900/20"
                    >
                      Submit Booking Inquiry

                      <span className="text-lg">↗</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
