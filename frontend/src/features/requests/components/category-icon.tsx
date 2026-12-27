import {
  Briefcase,
  Droplets,
  Globe,
  Palette,
  Sparkles,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react';

export function getCategoryIcon(category: string, className = 'h-3.5 w-3.5') {
  switch (category) {
    case 'Home Maintenance':
      return <Wrench className={className} />;
    case 'Cleaning':
      return <Sparkles className={className} />;
    case 'Plumbing':
      return <Droplets className={className} />;
    case 'Electrical':
      return <Zap className={className} />;
    case 'Web Development':
      return <Globe className={className} />;
    case 'Moving Services':
      return <Truck className={className} />;
    case 'Interior Design':
      return <Palette className={className} />;
    default:
      return <Briefcase className={className} />;
  }
}
