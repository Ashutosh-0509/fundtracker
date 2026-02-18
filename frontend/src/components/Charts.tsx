import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import {
  mockDepartmentSpending,
  mockMonthlyTrends,
  mockBudgetUtilization
} from '../data/index';
import { cn } from '@/lib/utils';

interface ChartProps {
  data?: any;
  className?: string;
}

const CustomTooltip = ({ active, payload, label, currency = true }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border p-3 rounded-lg shadow-lg backdrop-blur-md">
        {label && <p className="text-xs font-semibold text-muted-foreground mb-1">{label}</p>}
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
            <span className="text-foreground font-medium">{entry.name}:</span>
            <span className="text-primary">
              {currency ? `₹${(entry.value / 10000000).toFixed(2)} Cr` : entry.value}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function BudgetPieChart({ className }: ChartProps) {
  return (
    <div className={cn("w-full h-[300px]", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={mockBudgetUtilization}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
            stroke="transparent"
          >
            {mockBudgetUtilization.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            iconType="circle"
            wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DepartmentBarChart({ className }: ChartProps) {
  return (
    <div className={cn("w-full h-[350px]", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={mockDepartmentSpending}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(var(--border) / 0.3)" />
          <XAxis 
            dataKey="name" 
            angle={-45} 
            textAnchor="end" 
            interval={0}
            tick={{ fontSize: 10, fill: 'oklch(var(--muted-foreground))' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tickFormatter={(value) => `₹${value}Cr`} 
            tick={{ fontSize: 11, fill: 'oklch(var(--muted-foreground))', fontFamily: 'var(--font-mono)' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend verticalAlign="top" align="right" iconType="rect" wrapperStyle={{ fontSize: '12px', paddingBottom: '20px' }} />
          <Bar 
            name="Budget Allocation" 
            dataKey="budget" 
            fill="var(--chart-3)" 
            radius={[4, 4, 0, 0]} 
            barSize={30}
          />
          <Bar 
            name="Actual Spending" 
            dataKey="spent" 
            fill="var(--chart-1)" 
            radius={[4, 4, 0, 0]} 
            barSize={30}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MonthlyTrendsChart({ className }: ChartProps) {
  return (
    <div className={cn("w-full h-[300px]", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={mockMonthlyTrends}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(var(--border) / 0.3)" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 11, fill: 'oklch(var(--muted-foreground))' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tickFormatter={(value) => `₹${(value / 10000000).toFixed(0)}Cr`} 
            tick={{ fontSize: 11, fill: 'oklch(var(--muted-foreground))', fontFamily: 'var(--font-mono)' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="spent" 
            stroke="var(--primary)" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorSpent)" 
            name="Monthly Expenditure"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
