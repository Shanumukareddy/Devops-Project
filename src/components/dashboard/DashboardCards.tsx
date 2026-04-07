import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SparkLine } from './SparkLine';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  gradient: 'primary' | 'success' | 'warning' | 'info';
  change?: string;
  to?: string;
  sparkData?: number[];
}

const gradientColors: Record<string, string> = {
  primary: '#5B6CFF',
  success: '#4DEEC8',
  warning: '#FFB547',
  info: '#4FACFE',
};

export const StatCard = ({ title, value, icon: Icon, gradient, change, to, sparkData }: StatCardProps) => {
  const navigate = useNavigate();
  const color = gradientColors[gradient] || '#5B6CFF';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={to ? { scale: 1.03, boxShadow: `0 0 30px ${color}22` } : undefined}
      onClick={to ? () => navigate(to) : undefined}
      className={`glass-card rounded-2xl p-6 ${to ? 'cursor-pointer' : ''} transition-all duration-300`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold font-display mt-1 text-foreground">{value}</p>
          {change && <p className="text-xs mt-2 text-muted-foreground">{change}</p>}
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="p-3 rounded-xl" style={{ background: `${color}15` }}>
            <Icon className="w-6 h-6" style={{ color }} />
          </div>
          {sparkData && <SparkLine data={sparkData} color={color} width={60} height={24} />}
        </div>
      </div>
    </motion.div>
  );
};

interface DashboardCardProps {
  title: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}

export const DashboardCard = ({ title, children, className = '', action }: DashboardCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`glass-card rounded-2xl p-6 ${className}`}
  >
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-base font-semibold font-display text-foreground">{title}</h3>
      {action}
    </div>
    {children}
  </motion.div>
);
