import {
  Waves,
  Sun,
  Trees,
  Flower2,
  Landmark,
  Trees as TreeIcon,
  Utensils,
  Sparkles,
  MapPin,
  Grid3x3,
  LucideIcon,
} from 'lucide-react';

export const categoryIconMap: Record<string, LucideIcon> = {
  waves: Waves,
  sun: Sun,
  trees: Trees,
  flower: Flower2,
  landmark: Landmark,
  tree: TreeIcon,
  utensils: Utensils,
  sparkles: Sparkles,
  'map-pin': MapPin,
  grid: Grid3x3,
};

export function getCategoryIcon(icon: string): LucideIcon {
  return categoryIconMap[icon] ?? Grid3x3;
}
