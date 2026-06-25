import { LucideIcon } from 'lucide-react';

interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color: string;
  bg: string;
}

export default function StatCard({ title, value, subtitle, icon: Icon, color, bg }: Props) {
  return (
    <div className="card p-6 flex items-center gap-4">
      <div className="p-3 rounded-xl flex-shrink-0" style={{ background: bg }}>
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
      <div>
        <p className="text-sm" style={{ color: 'rgb(var(--color-text-muted))' }}>{title}</p>
        <p className="text-2xl font-bold">{value}</p>
        {subtitle && <p className="text-xs mt-0.5" style={{ color: 'rgb(var(--color-text-muted))' }}>{subtitle}</p>}
      </div>
    </div>
  );
}
