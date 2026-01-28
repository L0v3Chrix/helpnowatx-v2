"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export default function SubmitPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    resourceName: "",
    category: "",
    description: "",
    phone: "",
    address: "",
    website: "",
    submitterEmail: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    console.log("Submitted:", formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-hf py-12 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-8 sm:p-12 text-center">
            <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
            <h1 className="font-heading text-2xl sm:text-3xl text-cream mb-4">
              Thank You!
            </h1>
            <p className="text-[var(--hf-text-secondary)] mb-8">
              Your resource submission has been received. Our team will review it 
              and add it to the database if it meets our verification criteria.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  resourceName: "",
                  category: "",
                  description: "",
                  phone: "",
                  address: "",
                  website: "",
                  submitterEmail: "",
                  notes: "",
                });
              }}
              className="btn btn-ghost"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-hf py-12 sm:py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sky-600/20 mb-6">
            <Send className="w-8 h-8 text-sky-400" />
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl text-cream mb-4">
            Submit a Resource
          </h1>
          <p className="text-lg text-[var(--hf-text-secondary)]">
            Know a resource that should be listed? Help us grow our database.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 sm:p-8">
          <div className="space-y-6">
            {/* Resource Name */}
            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                Resource Name *
              </label>
              <input
                type="text"
                required
                value={formData.resourceName}
                onChange={(e) => setFormData({ ...formData, resourceName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream placeholder:text-[var(--hf-text-muted)] focus:outline-none focus:border-[var(--hf-accent)]"
                placeholder="Organization or service name"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream focus:outline-none focus:border-[var(--hf-accent)]"
              >
                <option value="">Select a category</option>
                <option value="crisis">Crisis Support</option>
                <option value="food">Food Assistance</option>
                <option value="housing">Housing & Shelter</option>
                <option value="healthcare">Healthcare</option>
                <option value="recovery">Recovery</option>
                <option value="legal">Legal Aid</option>
                <option value="employment">Employment</option>
                <option value="transportation">Transportation</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                Description *
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream placeholder:text-[var(--hf-text-muted)] focus:outline-none focus:border-[var(--hf-accent)]"
                placeholder="What services does this resource provide?"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream placeholder:text-[var(--hf-text-muted)] focus:outline-none focus:border-[var(--hf-accent)]"
                placeholder="(512) 555-1234"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream placeholder:text-[var(--hf-text-muted)] focus:outline-none focus:border-[var(--hf-accent)]"
                placeholder="123 Main St, Austin, TX 78701"
              />
            </div>

            {/* Website */}
            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                Website
              </label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream placeholder:text-[var(--hf-text-muted)] focus:outline-none focus:border-[var(--hf-accent)]"
                placeholder="https://example.org"
              />
            </div>

            {/* Your Email */}
            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                Your Email (optional)
              </label>
              <input
                type="email"
                value={formData.submitterEmail}
                onChange={(e) => setFormData({ ...formData, submitterEmail: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream placeholder:text-[var(--hf-text-muted)] focus:outline-none focus:border-[var(--hf-accent)]"
                placeholder="For follow-up questions"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                Additional Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream placeholder:text-[var(--hf-text-muted)] focus:outline-none focus:border-[var(--hf-accent)]"
                placeholder="Hours, eligibility requirements, etc."
              />
            </div>

            <button type="submit" className="btn btn-accent w-full">
              Submit Resource
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
