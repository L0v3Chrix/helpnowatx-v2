"use client";

import { Resource } from "@/types/resource";
import { Phone, MapPin, Globe, Clock, ChevronRight } from "lucide-react";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <div className="glass rounded-2xl p-5 hover:bg-[var(--hf-glass)] transition-colors">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-cream text-lg mb-1 truncate">
            {resource.name}
          </h3>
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

      {resource.lastVerified && (
        <p className="mt-3 text-xs text-[var(--hf-text-muted)]">
          Verified: {new Date(resource.lastVerified).toLocaleDateString()}
        </p>
      )}
    </div>
  );
}
