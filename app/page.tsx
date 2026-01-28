import Link from "next/link";
import { CategoryCard } from "@/components/CategoryCard";
import {
  AlertTriangle,
  Utensils,
  Home,
  Stethoscope,
  Heart,
  Scale,
  Briefcase,
  Bus,
  Search,
  ClipboardList,
  Printer,
  Share2,
  ArrowRight,
  MapPin,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

const categories = [
  {
    title: "Crisis Support",
    description: "988 Lifeline, crisis text, emergency services",
    icon: AlertTriangle,
    href: "/crisis",
    color: "bg-red-600 hover:bg-red-700",
    count: 7,
    urgent: true,
  },
  {
    title: "Food Assistance",
    description: "Meals, pantries, free fridges",
    icon: Utensils,
    href: "/food",
    color: "bg-emerald-600 hover:bg-emerald-700",
    count: 85,
  },
  {
    title: "Housing & Shelter",
    description: "Emergency shelter, housing programs",
    icon: Home,
    href: "/housing",
    color: "bg-indigo-600 hover:bg-indigo-700",
    count: 45,
  },
  {
    title: "Healthcare",
    description: "Medical, mental health, dental",
    icon: Stethoscope,
    href: "/healthcare",
    color: "bg-sky-600 hover:bg-sky-700",
    count: 62,
  },
  {
    title: "Recovery",
    description: "Treatment, MAT, support groups",
    icon: Heart,
    href: "/recovery",
    color: "bg-purple-600 hover:bg-purple-700",
    count: 78,
  },
  {
    title: "Legal Aid",
    description: "Legal help, documents, advocacy",
    icon: Scale,
    href: "/legal",
    color: "bg-gray-600 hover:bg-gray-700",
    count: 34,
  },
  {
    title: "Employment",
    description: "Jobs, training, workforce development",
    icon: Briefcase,
    href: "/employment",
    color: "bg-fuchsia-600 hover:bg-fuchsia-700",
    count: 28,
  },
  {
    title: "Transportation",
    description: "Bus passes, rides, transit help",
    icon: Bus,
    href: "/transportation",
    color: "bg-teal-600 hover:bg-teal-700",
    count: 15,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[#15131a]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,transparent_0%,rgba(15,13,20,0.4)_50%,rgba(10,8,15,0.85)_100%)]" />
          <div className="absolute bottom-[-20%] left-[-5%] w-[700px] h-[700px] rounded-full bg-[#6B3A68]/40 blur-[150px]" />
          <div className="absolute bottom-[5%] right-[15%] w-[400px] h-[400px] rounded-full bg-[#8B2D3A]/35 blur-[100px]" />
          <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[#201a25]/60 blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          {/* Hero Content */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-[var(--hf-glass)] border border-[var(--hf-glass-border)] rounded-full px-4 py-2 mb-6">
              <MapPin className="w-4 h-4 text-[var(--hf-plum-light)]" />
              <span className="text-sm text-[var(--hf-text-secondary)]">Serving Austin & Travis County, TX</span>
            </div>

            <h1 className="font-heading text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] text-cream leading-[1.1] mb-6 max-w-4xl mx-auto">
              Real help. Right now.{" "}
              <span className="italic text-[var(--hf-plum-light)]">No judgment.</span>
            </h1>

            <p className="text-lg sm:text-xl text-[var(--hf-text-secondary)] max-w-2xl mx-auto mb-8">
              Connect instantly to 516+ verified resources—food, shelter, healthcare, recovery, and more. 
              Everything you need, when you need it most.
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--hf-text-muted)]" />
                <input
                  type="text"
                  placeholder="Search resources... (e.g., food, shelter, detox)"
                  className="w-full pl-12 pr-4 py-4 rounded-full bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream placeholder:text-[var(--hf-text-muted)] focus:outline-none focus:border-[var(--hf-accent)] transition-colors"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/quiz"
                className="btn btn-cream gap-2"
              >
                <ClipboardList className="w-4 h-4" />
                Get Matched
              </Link>
              <Link
                href="/printable"
                className="btn btn-ghost gap-2"
              >
                <Printer className="w-4 h-4" />
                Print Resources
              </Link>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-16">
            {[
              { stat: "516+", label: "Verified Resources" },
              { stat: "Daily", label: "Updates" },
              { stat: "24/7", label: "Crisis Support" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="font-heading text-2xl sm:text-3xl text-cream">{item.stat}</div>
                <div className="text-xs sm:text-sm text-[var(--hf-text-muted)]">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 sm:py-20 bg-hf-elevated">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl text-cream mb-3">
              Find What You Need
            </h2>
            <p className="text-[var(--hf-text-secondary)]">
              Browse by category or use the quiz to get personalized matches
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 animate-slide-up">
            {categories.map((cat) => (
              <CategoryCard key={cat.href} {...cat} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20 bg-hf">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl text-cream mb-3">
              How It Works
            </h2>
            <p className="text-[var(--hf-text-secondary)]">
              Three steps to the help you need
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Find",
                description: "Search or browse 516+ verified resources by category",
                color: "bg-emerald-600",
              },
              {
                step: "2",
                title: "Connect",
                description: "Get phone numbers, addresses, and hours instantly",
                color: "bg-sky-600",
              },
              {
                step: "3",
                title: "Get Help",
                description: "Access services directly—no barriers, no judgment",
                color: "bg-purple-600",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-white font-bold text-lg">{item.step}</span>
                </div>
                <h3 className="font-semibold text-cream mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--hf-text-secondary)]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heart Forward Foundation Cross-Link */}
      <section className="py-16 sm:py-20 bg-hf-elevated">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-8 sm:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--hf-plum)]/30 mb-6">
              <Heart className="w-8 h-8 text-[var(--hf-plum-light)] fill-current" />
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl text-cream mb-4">
              Need Recovery Living Support?
            </h2>

            <p className="text-[var(--hf-text-secondary)] max-w-2xl mx-auto mb-8">
              Heart Forward Foundation offers recovery living scholarships for people in early recovery, 
              plus harm reduction resources and community education. If you&apos;re looking for sustained 
              support on your recovery journey, they can help.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="https://heartforwardfoundation.org/scholarships/eligibility?utm_source=helpnowatx&utm_medium=crosslink"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent gap-2"
              >
                Check Scholarship Eligibility
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="https://heartforwardfoundation.org?utm_source=helpnowatx&utm_medium=crosslink"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost gap-2"
              >
                Learn About HFF
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Action */}
      <section className="py-16 sm:py-20 bg-hf">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl text-cream mb-3">
              Help Us Help Others
            </h2>
            <p className="text-[var(--hf-text-secondary)] max-w-2xl mx-auto">
              This platform saves lives through community action. Every share, every update, 
              every contribution helps someone in crisis find exactly what they need.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <Link
              href="/share"
              className="glass rounded-2xl p-6 text-center hover:bg-[var(--hf-glass)] transition-colors group"
            >
              <Share2 className="w-10 h-10 mx-auto mb-4 text-emerald-400" />
              <h3 className="font-semibold text-cream mb-2">Spread the Word</h3>
              <p className="text-sm text-[var(--hf-text-secondary)]">
                Share helpnowatx.org with anyone who might need it
              </p>
            </Link>

            <Link
              href="/submit"
              className="glass rounded-2xl p-6 text-center hover:bg-[var(--hf-glass)] transition-colors group"
            >
              <CheckCircle className="w-10 h-10 mx-auto mb-4 text-sky-400" />
              <h3 className="font-semibold text-cream mb-2">Submit Updates</h3>
              <p className="text-sm text-[var(--hf-text-secondary)]">
                Know a resource that&apos;s missing? Help keep our database fresh
              </p>
            </Link>

            <Link
              href="/support"
              className="glass rounded-2xl p-6 text-center hover:bg-[var(--hf-glass)] transition-colors group"
            >
              <Heart className="w-10 h-10 mx-auto mb-4 text-[var(--hf-plum-light)]" />
              <h3 className="font-semibold text-cream mb-2">Support the Mission</h3>
              <p className="text-sm text-[var(--hf-text-secondary)]">
                Help us maintain and grow this life-saving resource
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
