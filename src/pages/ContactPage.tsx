import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactPage() {
  useSEO({
    title: 'Contact RajInvestBox | Feedback & Inquiries',
    description:
      'Get in touch with RajInvestBox.online and founder Raj Singh Sengar regarding calculator suggestions, formula feedback, or RajInvestBox Finance inquiries.',
    path: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Calculator Feedback');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedPreview, setValidatedPreview] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please enter at least 15 characters describing your inquiry.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setValidatedPreview(true);
    } else {
      setValidatedPreview(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Calculator Feedback');
    setMessage('');
    setErrors({});
    setValidatedPreview(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5]">
          <li>
            <Link to="/" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-[#152D27] dark:text-[#ECF6F2]">Contact</li>
        </ol>
      </nav>

      <header className="space-y-2 max-w-2xl">
        <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A]">
          RajInvestBox Finance · RajInvestBox.online
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2]">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base text-[#5A6E66] dark:text-[#97AFA5]">
          Have a suggestion for formula clarity, currency formatting, or bug reports? Use the validated contact form below.
        </p>
      </header>

      {/* Transparent Demo Notice */}
      <div className="p-4 rounded-xl bg-[#FBF8EE] dark:bg-[#1B251B] border border-[#E6D6A3] dark:border-[#3D3C25] flex items-start gap-3 text-xs sm:text-sm text-[#4D4428] dark:text-[#D5CFAF]">
        <Info className="w-5 h-5 text-[#9A7120] dark:text-[#F1D58A] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold text-[#152D27] dark:text-[#F1D58A]">
            Interactive Demo Form Notice
          </p>
          <p className="mt-1 leading-relaxed">
            This contact form runs strictly on the client side as a validated frontend demonstration. No backend mail server is connected, so submitting this form validates your input locally and does not transmit a message over the internet. Please do not enter sensitive financial account numbers or passwords.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
        >
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-1.5">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Priya Sharma"
              className={`w-full h-11 px-3.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border text-sm text-[#152D27] dark:text-[#ECF6F2] focus:outline-none ${
                errors.name
                  ? 'border-red-500'
                  : 'border-[#DCE8E1] dark:border-[#244337] focus:border-[#087F5B]'
              }`}
            />
            {errors.name && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-1.5">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={`w-full h-11 px-3.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border text-sm text-[#152D27] dark:text-[#ECF6F2] focus:outline-none ${
                errors.email
                  ? 'border-red-500'
                  : 'border-[#DCE8E1] dark:border-[#244337] focus:border-[#087F5B]'
              }`}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-topic" className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-1.5">
              Inquiry Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-sm text-[#152D27] dark:text-[#ECF6F2]"
            >
              <option value="Calculator Feedback">Calculator Feedback</option>
              <option value="Formula Verification">Formula Verification</option>
              <option value="Bug Report">Bug Report</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about the calculator or topic..."
              className={`w-full p-3.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border text-sm text-[#152D27] dark:text-[#ECF6F2] focus:outline-none ${
                errors.message
                  ? 'border-red-500'
                  : 'border-[#DCE8E1] dark:border-[#244337] focus:border-[#087F5B]'
              }`}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
            )}
          </div>

          {validatedPreview && (
            <div className="p-4 rounded-xl bg-[#087F5B]/10 dark:bg-[#10A37F]/15 border border-[#087F5B]/30 text-sm text-[#152D27] dark:text-[#ECF6F2] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#087F5B] dark:text-[#10A37F] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold">Form Validated Locally (Demo Only)</p>
                <p className="text-xs sm:text-sm text-[#39524A] dark:text-[#B9CFC5]">
                  Your inputs passed all validation checks. Because this is a client-only demo form without a connected mail server, no message was transmitted.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#087F5B] hover:bg-[#06694B] dark:bg-[#10A37F] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Validate Demo Form
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-3 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] cursor-pointer"
            >
              Clear Form
            </button>
          </div>
        </form>

        <aside className="lg:col-span-4 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-4 text-sm">
          <h2 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2]">
            Platform Information
          </h2>
          <div className="space-y-2.5 text-[#5A6E66] dark:text-[#97AFA5]">
            <p>
              <span className="block text-xs font-semibold text-[#152D27] dark:text-[#ECF6F2]">Website</span>
              RajInvestBox (<span className="font-financial">rajinvestbox.online</span>)
            </p>
            <p>
              <span className="block text-xs font-semibold text-[#152D27] dark:text-[#ECF6F2]">Founder</span>
              Raj Singh Sengar
            </p>
            <p>
              <span className="block text-xs font-semibold text-[#152D27] dark:text-[#ECF6F2]">Finance Division</span>
              RajInvestBox Finance
            </p>
          </div>
          <div className="pt-4 border-t border-[#E0EBE4] dark:border-[#213D32] text-xs text-[#5A6E66] dark:text-[#97AFA5] leading-relaxed">
            Note: We cannot provide individualized investment recommendations, stock tips, or tax advice.
          </div>
        </aside>
      </div>
    </div>
  );
}
