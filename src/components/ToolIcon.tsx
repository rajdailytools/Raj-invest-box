import React from 'react';
import {
  TrendingUp,
  ArrowDownCircle,
  Landmark,
  BarChart3,
  CalendarRange,
  Layers,
  Scale,
  Percent,
  LineChart,
  ShieldAlert,
  Repeat,
  Vault,
  PiggyBank,
  Building2,
  Compass,
  Flame,
  PieChart,
  Target,
} from 'lucide-react';
import { ToolDefinition } from '../data/tools';

const ICON_MAP: Record<ToolDefinition['iconName'], React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  ArrowDownCircle,
  Landmark,
  BarChart3,
  CalendarRange,
  Layers,
  Scale,
  Percent,
  LineChart,
  ShieldAlert,
  Repeat,
  Vault,
  PiggyBank,
  Building2,
  Compass,
  Flame,
  PieChart,
  Target,
};

interface ToolIconProps {
  name: ToolDefinition['iconName'];
  size?: 'sm' | 'md' | 'lg';
}

export function ToolIcon({ name, size = 'md' }: ToolIconProps) {
  const Icon = ICON_MAP[name] ?? TrendingUp;
  const boxClass =
    size === 'lg'
      ? 'w-12 h-12 rounded-xl'
      : size === 'sm'
      ? 'w-9 h-9 rounded-lg'
      : 'w-10 h-10 rounded-xl';
  const iconClass = size === 'lg' ? 'w-6 h-6' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${boxClass} bg-[#087F5B]/10 text-[#087F5B] dark:bg-[#10A37F]/15 dark:text-[#F1D58A]`}
      aria-hidden="true"
    >
      <Icon className={iconClass} />
    </span>
  );
}
