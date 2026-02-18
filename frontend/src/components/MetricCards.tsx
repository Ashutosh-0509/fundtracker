import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowUpRight, ArrowDownRight, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  icon: React.ReactNode;
  status?: 'success' | 'warning' | 'danger';
}

export function MetricCard({ title, value, change, icon, status }: MetricCardProps) {
  const isPositive = change?.startsWith('+');
  
  const statusColors = {
    success: 'text-[oklch(0.6_0.16_150)] bg-[oklch(0.6_0.16_150)]/10',
    warning: 'text-[oklch(0.65_0.18_45)] bg-[oklch(0.65_0.18_45)]/10',
    danger: 'text-destructive bg-destructive/10',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <Card className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
        {status === 'danger' && (
          <motion.div 
            className="absolute top-0 right-0 w-24 h-24 bg-destructive/5 rounded-full -mr-8 -mt-8"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={cn(
              "p-2.5 rounded-xl",
              status ? statusColors[status] : "bg-primary/10 text-primary"
            )}>
              {icon}
            </div>
            {change && (
              <div className={cn(
                "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                isPositive ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
              )}>
                {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {change}
              </div>
            )}
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
              {title}
            </p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-bold font-mono tracking-tight text-foreground">
                {value}
              </h3>
              {status === 'danger' && (
                <motion.span 
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="flex items-center gap-1 text-[10px] font-bold text-destructive uppercase tracking-widest"
                >
                  <AlertTriangle className="w-3 h-3" />
                  High Risk
                </motion.span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface MetricCardsGridProps {
  children: React.ReactNode;
}

export function MetricCardsGrid({ children }: MetricCardsGridProps) {
  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.1
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}
