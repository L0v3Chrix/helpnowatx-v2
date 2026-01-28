import { Resource, Category, categoryInfo } from "@/types/resource";
import resourceData from "@/data/resources.json";

// Type the imported data
const resources: Resource[] = resourceData as Resource[];

export function getAllResources(): Resource[] {
  return resources;
}

export function getResourcesByCategory(category: Category): Resource[] {
  return resources.filter((r) => r.category === category);
}

export function getResourceById(id: string): Resource | undefined {
  return resources.find((r) => r.id === id);
}

export function searchResources(query: string): Resource[] {
  const lowerQuery = query.toLowerCase();
  return resources.filter(
    (r) =>
      r.name.toLowerCase().includes(lowerQuery) ||
      r.description.toLowerCase().includes(lowerQuery) ||
      r.services.some((s) => s.toLowerCase().includes(lowerQuery))
  );
}

export function getCategoryStats(): Record<Category, number> {
  const stats: Record<string, number> = {};
  
  resources.forEach((r) => {
    const cat = r.category as string;
    stats[cat] = (stats[cat] || 0) + 1;
  });

  return stats as Record<Category, number>;
}

export function getTotalResourceCount(): number {
  return resources.length;
}

export { categoryInfo };
