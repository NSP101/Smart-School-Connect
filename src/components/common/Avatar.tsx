import { cn, getInitials } from '../../utils';

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizes = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
};

const colors = ['bg-primary-100 text-primary-700', 'bg-secondary-500/10 text-secondary-500', 'bg-accent-500/10 text-accent-500', 'bg-amber-100 text-amber-700', 'bg-rose-100 text-rose-700'];

export default function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const colorIdx = name.charCodeAt(0) % colors.length;
  if (src) {
    return <img src={src} alt={name} className={cn('rounded-full object-cover', sizes[size], className)} />;
  }
  return (
    <div className={cn('rounded-full flex items-center justify-center font-semibold flex-shrink-0', sizes[size], colors[colorIdx], className)}>
      {getInitials(name)}
    </div>
  );
}
