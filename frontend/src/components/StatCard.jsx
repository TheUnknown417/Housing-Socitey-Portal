import { motion } from 'framer-motion';
import { Card } from './ui/card';

const StatCard = ({ icon: Icon, label, value, subtitle, className = '' }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={`p-6 bg-white/90 border border-slate-100 shadow-lg hover:shadow-xl transition-shadow ${className}`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              {label}
            </p>
            <p className="text-3xl font-bold text-foreground mb-1">{value}</p>
            {subtitle && (
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {Icon && (
            <div className="ml-4 p-3 rounded-lg bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default StatCard;






