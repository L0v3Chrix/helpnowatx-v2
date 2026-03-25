import Link from "next/link";
import { Metadata } from "next";
import { Heart, Users, CheckCircle, MapPin, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "About Help Now ATX",
  description: "Learn about Help Now ATX - connecting people in need to verified local resources in Austin, TX. Powered by Heart Forward Foundation.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-hf">
      {/* Hero */}
      <section className="py-16 sm:py-20 bg-hf-elevated">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl sm:text-4xl text-cream mb-6">
            About Help Now ATX
          </h1>
          <p className="text-lg text-[var(--hf-text-secondary)] max-w-2xl mx-auto">
            A community-powered resource connecting people in need to verified
            help in Austin and Travis County, Texas.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 sm:py-20 bg-hf">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-8 sm:p-12">
            <h2 className="font-heading text-2xl text-cream mb-6 text-center">
              Our Mission
            </h2>
            <p className="text-xl text-[var(--hf-text-primary)] text-center italic font-heading mb-8">
              &ldquo;Connect people in need to what they need, when they need it.&rdquo;
            </p>
            <p className="text-[var(--hf-text-secondary)] text-center">
              Help Now ATX serves Central Texas residents experiencing hardship, with
              specialized focus on substance use disorder recovery. Built with
              trauma-informed design principles and crisis-responsive features.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 sm:py-20 bg-hf-elevated">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl text-cream mb-10 text-center">
            What Makes Us Different
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                icon: CheckCircle,
                title: "Verified Resources",
                description:
                  "Every resource is verified from official sources and updated regularly. We check contact info, hours, and services.",
              },
              {
                icon: MapPin,
                title: "Local Focus",
                description:
                  "We serve Travis County specifically, so you get resources that are actually available to you.",
              },
              {
                icon: Users,
                title: "Community Powered",
                description:
                  "Our database grows through community submissions and partner organizations who help verify resources.",
              },
              {
                icon: Heart,
                title: "Trauma-Informed",
                description:
                  "Built with empathy and understanding. No judgment, no barriers—just help when you need it.",
              },
            ].map((item) => (
              <div key={item.title} className="glass rounded-2xl p-6">
                <item.icon className="w-8 h-8 text-[var(--hf-plum-light)] mb-4" />
                <h3 className="font-semibold text-cream mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--hf-text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership with HFF */}
      <section className="py-16 sm:py-20 bg-hf">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-8 sm:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--hf-plum)]/30 mb-6">
              <Heart className="w-8 h-8 text-[var(--hf-plum-light)] fill-current" />
            </div>

            <h2 className="font-heading text-2xl text-cream mb-4">
              Powered by Heart Forward Foundation
            </h2>

            <p className="text-[var(--hf-text-secondary)] max-w-2xl mx-auto mb-8">
              Help Now ATX is proudly supported by Heart Forward Foundation, a
              nonprofit focused on recovery living scholarships, harm reduction
              resources, and community education. Together, we&apos;re building a
              stronger safety net for Central Texas.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="https://heartforwardfoundation.com?utm_source=helpnowatx&utm_medium=about_page"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent gap-2"
              >
                Visit Heart Forward Foundation
                <ExternalLink className="w-4 h-4" />
              </Link>
              <Link
                href="https://heartforwardfoundation.com/scholarships/eligibility?utm_source=helpnowatx&utm_medium=about_page"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost gap-2"
              >
                Check Scholarship Eligibility
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-20 bg-hf-elevated">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { stat: "516+", label: "Verified Resources" },
              { stat: "8", label: "Categories" },
              { stat: "Daily", label: "Updates" },
              { stat: "100%", label: "Free to Use" },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-heading text-3xl sm:text-4xl text-cream mb-2">
                  {item.stat}
                </div>
                <div className="text-sm text-[var(--hf-text-muted)]">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-hf">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl text-cream mb-4">
            Want to Help?
          </h2>
          <p className="text-[var(--hf-text-secondary)] mb-8">
            You can support Help Now ATX by sharing it with someone who needs it,
            submitting resource updates, or donating to keep this project alive.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/share" className="btn btn-cream">
              Share Help Now ATX
            </Link>
            <Link href="/submit" className="btn btn-ghost">
              Submit a Resource
            </Link>
            <Link href="/support" className="btn btn-ghost">
              Support the Mission
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
