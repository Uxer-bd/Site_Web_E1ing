import {
  Zap, Cable, PlugZap, LayoutGrid, Sun, Lightbulb, Package,
  MapPin, Cpu, Truck, Users, Clock, Layers, ShieldCheck,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  zap: Zap,
  cable: Cable,
  plug: PlugZap,
  grid: LayoutGrid,
  sun: Sun,
  bulb: Lightbulb,
  package: Package,
  map: MapPin,
  truck: Truck,
  users: Users,
  clock: Clock,
  layers: Layers,
  shield: ShieldCheck,
  cpu: Cpu,
};

export function Icon({ name, size = 26 }: { name: string; size?: number }) {
  const Cmp = map[name] ?? Zap;
  return <Cmp size={size} strokeWidth={1.8} aria-hidden="true" />;
}

export function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.3-1.5 1.6-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.9 8.8H3.6V20h3.3V8.8zM5.2 3.6a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM20.4 13.5c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.7-2.9 1.5V8.8h-3.2V20h3.3v-6c0-1.5.6-2.6 2-2.6 1.4 0 1.9 1 1.9 2.6V20h3.1v-6.5z" />
    </svg>
  );
}

export function WhatsappIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.500-.7-2.400-1.300-3.400-2.900-.3-.4.300-.4.800-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.300-.7.700-1 1.500-.9 2.400.2 1.200.8 2.300 1.600 3.200 1 1.200 2.200 2.100 3.600 2.700 1.300.5 1.800.6 2.400.5.400-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200-.1-.1-.2-.2-.4-.3z" />
    </svg>
  );
}
