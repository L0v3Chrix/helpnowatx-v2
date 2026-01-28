import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: string;
  count?: number;
  urgent?: boolean;
}

export function CategoryCard({
  title,
  description,
  icon: Icon,
  href,
  color,
  count,
  urgent = false,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className={`
        relative block p-6 rounded-2xl text-white
        transform transition-all duration-200
        hover:scale-[1.02] hover:shadow-xl
        active:scale-[0.98]
        ${color}
      `}
    >
      {urgent && (
        <span className="absolute top-2 right-2 bg-white text-red-600 text-xs font-bold px-2 py-1 rounded-full animate-pulse-urgent">
          URGENT
        </span>
      )}
      
      <div className="flex flex-col h-full">
        <Icon className="w-8 h-8 mb-3 opacity-90" />
        
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        
        <p className="text-white/80 text-sm flex-grow">{description}</p>
        
        {count !== undefined && (
          <div className="mt-3 pt-3 border-t border-white/20">
            <span className="text-white/90 text-sm font-medium">
              {count}+ resources
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
