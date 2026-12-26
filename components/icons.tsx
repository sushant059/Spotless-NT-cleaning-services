import { Armchair, BedDouble, Building2, Frame, Grid3x3, House, KeyRound, Layers, PawPrint, Siren, Sofa, Sparkles, type LucideIcon } from "lucide-react";
import type { IconName } from "@/lib/types";

const ICONS: Record<IconName, LucideIcon> = {
  layers: Layers,
  sofa: Sofa,
  bed: BedDouble,
  rug: Frame,
  armchair: Armchair,
  paw: PawPrint,
  siren: Siren,
  key: KeyRound,
  building: Building2,
  home: House,
  sparkles: Sparkles,
  grid: Grid3x3,
};

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = ICONS[name] ?? Layers;
  return <Icon className={className} aria-hidden />;
}
