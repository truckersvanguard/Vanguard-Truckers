import {
  Repeat,
  ShieldCheck,
  Headset,
  Route,
  House,
  Wallet,
  Users,
  Truck,
  Package,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  repeat: Repeat,
  shield: ShieldCheck,
  headset: Headset,
  route: Route,
  home: House,
  wallet: Wallet,
  users: Users,
  truck: Truck,
  package: Package,
};

export function Icon({ name, className = "size-6" }: { name: string; className?: string }) {
  const C = map[name] ?? Truck;
  return <C className={className} strokeWidth={1.75} aria-hidden />;
}
