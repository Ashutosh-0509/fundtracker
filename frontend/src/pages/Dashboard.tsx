import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  IndianRupee, 
  ArrowUpRight, 
  AlertCircle,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';
import { Layout } from '@/components/Layout';
import { MetricCard, MetricCardsGrid } from '@/components/MetricCards';
import { BudgetPieChart, DepartmentBarChart, MonthlyTrendsChart } from '@/components/Charts';
import { 
  mockDashboardMetrics, 
  mockProjects, 
  mockDepartmentSpending, 
  mockMonthlyTrends 
} from '@/data/index';

const formatCurrency = (value: number) => {
  const crores = value / 10000000;
  return `₹${crores.toLocaleString('en-IN', { maximumFractionDigits: 1 })} Cr`;
};

export default function Dashboard() {
  const highRiskProjects = mockProjects.filter(p => p.status === 'High Risk');

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold tracking-tight text-foreground"
            >
              Financial Transparency Dashboard
            </motion.h1>
            <p className="text-muted-foreground mt-1">
              Real-time monitoring of public expenditure across all state departments for FY 2026.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full border border-border/50">
            <span className="w-2 h-2 rounded-full bg-chart-2 animate-pulse" />
            Live Data Sync: Feb 16, 2026
          </div>
        </div>

        {/* Metric Cards Section */}
        <MetricCardsGrid>
          <MetricCard
            title="Total Allocated Funds"
            value={formatCurrency(mockDashboardMetrics.totalFunds)}
            icon={<IndianRupee className="w-5 h-5" />}
            change="+12.5% from last FY"
          />
          <MetricCard
            title="Actual Expenditure"
            value={formatCurrency(mockDashboardMetrics.totalSpent)}
            status="success"
            icon={<TrendingUp className="w-5 h-5" />}
            change="54.2% utilization"
          />
          <MetricCard
            title="Delayed Projects"
            value={mockDashboardMetrics.delayedProjects.toString()}
            status="warning"
            icon={<Clock className="w-5 h-5" />}
            change="8% of total portfolio"
          />
          <MetricCard
            title="High Risk Alerts"
            value={mockDashboardMetrics.highRiskProjects.toString()}
            status="danger"
            icon={<AlertTriangle className="w-5 h-5" />}
            change="Immediate action required"
          />
        </MetricCardsGrid>

        {/* Main Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Spending Trends & Depts */}
          <div className="lg:col-span-8 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border/50 rounded-xl p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold">Monthly Spending Trend</h3>
                  <p className="text-sm text-muted-foreground">Aggregated expenditure across all active schemes</p>
                </div>
                <button className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1">
                  View Report <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <MonthlyTrendsChart data={mockMonthlyTrends} className="h-[300px]" />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border/50 rounded-xl p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold">Department-wise Allocation vs Spent</h3>
                  <p className="text-sm text-muted-foreground">Top performing vs under-utilized departments</p>
                </div>
              </div>
              <DepartmentBarChart data={mockDepartmentSpending} className="h-[350px]" />
            </motion.div>
          </div>

          {/* Right Column: Risk & Utilization */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card border border-border/50 rounded-xl p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold mb-6">Budget Utilization</h3>
              <div className="relative h-[250px]">
                <BudgetPieChart className="h-full" />
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-chart-3" />
                    <span className="text-muted-foreground">Used Funds</span>
                  </div>
                  <span className="font-mono font-medium">54.2%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-muted" />
                    <span className="text-muted-foreground">Remaining</span>
                  </div>
                  <span className="font-mono font-medium">45.8%</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card border border-border/50 rounded-xl overflow-hidden shadow-sm"
            >
              <div className="p-4 border-b border-border/50 bg-destructive/5 flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-destructive/10">
                  <ShieldAlert className="w-5 h-5 text-destructive" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-destructive">Critical Risk Alerts</h3>
              </div>
              <div className="divide-y divide-border/50">
                {highRiskProjects.map((project) => (
                  <div 
                    key={project.id} 
                    className="p-4 hover:bg-muted/30 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                        {project.id}
                      </span>
                      <AlertCircle className="w-4 h-4 text-destructive animate-pulse" />
                    </div>
                    <h4 className="text-sm font-semibold line-clamp-1 group-hover:text-primary transition-colors">
                      {project.name}
                    </h4>
                    <div className="flex items-center justify-between mt-3">
                      <div className="text-xs text-muted-foreground">
                        Progress: <span className="font-mono text-destructive font-bold">{project.progress}%</span>
                      </div>
                      <div className="flex items-center text-xs font-medium text-primary">
                        Details <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="mt-2 w-full h-1 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-destructive transition-all duration-1000"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full py-3 text-xs font-bold text-center border-t border-border/50 hover:bg-muted transition-colors uppercase tracking-widest">
                View All Risk Assessments
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
