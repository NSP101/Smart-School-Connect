import { ReactNode } from 'react';
import { cn } from '../../utils';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  iconBg?: string;
  trend?: { value: number; label: string; positive?: boolean };
  className?: string;
}

export default function StatCard({ title, value, subtitle, icon, iconBg = 'bg-primary-50', trend, className }: StatCardProps) {
  return (
    <div className={cn('bg-white rounded-2xl shadow-card border border-slate-100 p-5 flex flex-col gap-3', className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', iconBg)}>
          {icon}
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-1.5 pt-1 border-t border-slate-50">
          <span className={cn('text-xs font-semibold', trend.positive !== false ? 'text-green-600' : 'text-red-500')}>
            {trend.positive !== false ? '↑' : '↓'} {Math.abs(trend.value)}%
          </span>
          <span className="text-xs text-slate-400">{trend.label}</span>
        </div>
      )}
    </div>
  );
}
