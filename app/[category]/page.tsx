import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ResourceCard } from "@/components/ResourceCard";
import { getResourcesByCategory, categoryInfo } from "@/lib/resources";
import { Category } from "@/types/resource";
import { ChevronLeft, Search, Filter } from "lucide-react";

const validCategories: Category[] = [
  "crisis",
  "food",
  "housing",
  "healthcare",
  "recovery",
  "legal",
  "employment",
  "transportation",
  "shelter",
  "sober-living",
];

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const info = categoryInfo[category as Category];

  if (!info) {
    return { title: "Not Found" };
  }

  return {
    title: `${info.name} Resources`,
    description: `Find ${info.description.toLowerCase()} in Austin, TX. ${info.name} resources verified daily.`,
  };
}

export function generateStaticParams() {
  return validCategories.map((category) => ({
    category,
  }));
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;

  if (!validCategories.includes(category as Category)) {
    notFound();
  }

  const info = categoryInfo[category as Category];
  const resources = getResourcesByCategory(category as Category);

  return (
    <div className="min-h-screen bg-hf">
      {/* Header */}
      <div className={`${info.color} py-8 sm:py-12`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-white/80 hover:text-white mb-4 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to all resources
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-4xl">{info.icon}</span>
            <div>
              <h1 className="text-2xl sm:text-3xl font-heading text-white">
                {info.name}
              </h1>
              <p className="text-white/80">{info.description}</p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="bg-white/10 rounded-full px-4 py-2 text-sm text-white">
              {resources.length} resources
            </div>
          </div>
        </div>
      </div>

      {/* Search/Filter Bar */}
      <div className="sticky top-[44px] z-30 bg-hf-elevated border-b border-[var(--hf-glass-border)] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--hf-text-muted)]" />
              <input
                type="text"
                placeholder={`Search ${info.name.toLowerCase()}...`}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream placeholder:text-[var(--hf-text-muted)] focus:outline-none focus:border-[var(--hf-accent)] text-sm transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {resources.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-[var(--hf-text-muted)]">
              No resources found in this category.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        )}
      </div>

      {/* HFF Cross-link for Recovery */}
      {(category === "recovery" || category === "sober-living") && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="glass rounded-2xl p-6 text-center">
            <h3 className="font-heading text-xl text-cream mb-2">
              Need Recovery Living Support?
            </h3>
            <p className="text-[var(--hf-text-secondary)] text-sm mb-4">
              Heart Forward Foundation offers scholarships for verified recovery
              homes.
            </p>
            <Link
              href="https://heartforwardfoundation.com/scholarships/eligibility?utm_source=helpnowatx&utm_medium=recovery_page"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              Check Eligibility
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
