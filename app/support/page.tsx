import Link from "next/link";
import { Metadata } from "next";
import { Heart, DollarSign, Share2, FileText, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Support Help Now ATX",
  description: "Help us maintain and grow Help Now ATX. Support the mission of connecting people in need to verified resources.",
};

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-hf py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-600/20 mb-6">
            <Heart className="w-8 h-8 text-emerald-400" />
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl text-cream mb-4">
            Support Help Now ATX
          </h1>
          <p className="text-lg text-[var(--hf-text-secondary)] max-w-2xl mx-auto">
            Help Now ATX is a community resource that saves lives. Every contribution 
            helps us maintain verified resources and reach more people in need.
          </p>
        </div>

        {/* Ways to Support */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          <div className="glass rounded-2xl p-6">
            <DollarSign className="w-10 h-10 text-emerald-400 mb-4" />
            <h3 className="font-semibold text-cream text-lg mb-2">Donate</h3>
            <p className="text-sm text-[var(--hf-text-secondary)] mb-4">
              Financial contributions help us verify resources, maintain the platform, 
              and expand our reach.
            </p>
            <Link
              href="https://heartforwardfoundation.com/get-involved/donate?utm_source=helpnowatx&utm_medium=support_page"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent w-full"
            >
              Donate via Heart Forward
            </Link>
          </div>

          <div className="glass rounded-2xl p-6">
            <Share2 className="w-10 h-10 text-sky-400 mb-4" />
            <h3 className="font-semibold text-cream text-lg mb-2">Share</h3>
            <p className="text-sm text-[var(--hf-text-secondary)] mb-4">
              Spread the word about Help Now ATX. Share with friends, family, 
              or anyone who might need these resources.
            </p>
            <Link href="/share" className="btn btn-ghost w-full">
              Get Share Tools
            </Link>
          </div>

          <div className="glass rounded-2xl p-6">
            <FileText className="w-10 h-10 text-purple-400 mb-4" />
            <h3 className="font-semibold text-cream text-lg mb-2">Submit Resources</h3>
            <p className="text-sm text-[var(--hf-text-secondary)] mb-4">
              Know a resource that&apos;s missing or needs updating? Help keep our 
              database accurate and complete.
            </p>
            <Link href="/submit" className="btn btn-ghost w-full">
              Submit a Resource
            </Link>
          </div>

          <div className="glass rounded-2xl p-6">
            <Heart className="w-10 h-10 text-[var(--hf-plum-light)] mb-4" />
            <h3 className="font-semibold text-cream text-lg mb-2">Volunteer</h3>
            <p className="text-sm text-[var(--hf-text-secondary)] mb-4">
              Help verify resources, assist with outreach, or contribute your 
              skills to make Help Now ATX better.
            </p>
            <Link
              href="https://heartforwardfoundation.com/get-involved/volunteer?utm_source=helpnowatx&utm_medium=support_page"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost w-full gap-2"
            >
              Volunteer with HFF
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Impact Statement */}
        <div className="glass rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="font-heading text-2xl text-cream mb-6">
            Your Support Makes a Difference
          </h2>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { stat: "516+", label: "Resources Verified" },
              { stat: "24/7", label: "Crisis Support Listed" },
              { stat: "100%", label: "Free to Use" },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-heading text-2xl sm:text-3xl text-cream">
                  {item.stat}
                </div>
                <div className="text-xs sm:text-sm text-[var(--hf-text-muted)]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <p className="text-[var(--hf-text-secondary)] max-w-xl mx-auto">
            Help Now ATX is powered by Heart Forward Foundation. Every dollar and every 
            share helps us connect more people with the help they need, when they need it most.
          </p>
        </div>
      </div>
    </div>
  );
}
