"use client";

import { Resource, VerificationStatus } from "@/types/resource";
import { Phone, MapPin, Globe, Clock, ShieldCheck, ShieldAlert, ShieldX, Shield } from "lucide-react";

function VerificationBadge({ status }: { status?: VerificationStatus }) {
  if (!status || status === "unverified") {
    return (
      <span
        title="Community sourced — not yet independently verified"
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-zinc-700/60 text-zinc-400 border border-zinc-600"
      >
        <Shield className="w-3 h-3" />
        Unverified
      </span>
    );
  }
  if (status === "verified") {
    return (
      <span
        title="Independently verified across multiple sources"
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-emerald-900/50 text-emerald-400 border border-emerald-700"
      >
        <ShieldCheck className="w-3 h-3" />
        Verified
      </span>
    );
  }
  if (status === "updated") {
    return (
      <span
        title="Partially confirmed — IRS data match, lower confidence"
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-amber-900/40 text-amber-400 border border-amber-700"
      >
        <ShieldAlert className="w-3 h-3" />
        Partially Verified
      </span>
    );
  }
  if (status === "unreachable") {
    return (
      <span
        title="Organization could not be reached — information may be outdated"
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-red-900/40 text-red-400 border border-red-700"
      >
        <ShieldX className="w-3 h-3" />
        Unreachable
      </span>
    );
  }
  return null;
}

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <div className="glass rounded-2xl p-5 hover:bg-[var(--hf-glass)] transition-colors">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-cream text-lg truncate">
              {resource.name}
            </h3>
            <VerificationBadge status={resource.verificationStatus} />
          </div>
          <p className="text-[var(--hf-text-secondary)] text-sm line-clamp-2 mb-3">
            {resource.description}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {resource.phone && (
          <a
            href={`tel:${resource.phone.replace(/[^0-9+]/g, "").substring(0, 15)}`}
            className="flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{resource.phone}</span>
          </a>
        )}

        {resource.address && (
          <div className="flex items-start gap-2 text-sm text-[var(--hf-text-muted)]">
            <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span className="line-clamp-2">
              {resource.address}
              {resource.city && `, ${resource.city}`}
              {resource.state && `, ${resource.state}`}
              {resource.zip && ` ${resource.zip}`}
            </span>
          </div>
        )}

        {resource.website && (
          <a
            href={resource.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 transition-colors"
          >
            <Globe className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">Visit website</span>
          </a>
        )}

        {resource.hours && (
          <div className="flex items-center gap-2 text-sm text-[var(--hf-text-muted)]">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{resource.hours}</span>
          </div>
        )}
      </div>

      {resource.services && resource.services.length > 0 && (
        <div className="mt-4 pt-4 border-t border-[var(--hf-glass-border)]">
          <p className="text-xs text-[var(--hf-text-muted)] mb-2">Services:</p>
          <div className="flex flex-wrap gap-2">
            {resource.services.slice(0, 3).map((service, i) => (
              <span
                key={i}
                className="inline-block px-2 py-1 bg-[var(--hf-bg-surface)] rounded-full text-xs text-[var(--hf-text-secondary)]"
              >
                {service.length > 40 ? service.substring(0, 40) + "..." : service}
              </span>
            ))}
            {resource.services.length > 3 && (
              <span className="inline-block px-2 py-1 text-xs text-[var(--hf-text-muted)]">
                +{resource.services.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      {resource.verificationNote && resource.verificationStatus === "unverified" && (
        <p className="mt-3 text-xs text-zinc-500 italic">
          ⚠️ {resource.verificationNote}
        </p>
      )}
      {resource.lastVerified && resource.verificationStatus !== "unverified" && (
        <p className="mt-3 text-xs text-[var(--hf-text-muted)]">
          Last checked: {new Date(resource.lastVerified).toLocaleDateString()}
        </p>
      )}
    </div>
  );
}
