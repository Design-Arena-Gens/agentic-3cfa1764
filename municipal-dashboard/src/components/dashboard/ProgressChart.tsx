'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DashboardSummary } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProgressChartProps {
  summary: DashboardSummary;
}

export function ProgressChart({ summary }: ProgressChartProps) {
  const { t, dir } = useLanguage();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{t('timeline')}</h3>
          <p className="text-sm text-slate-500">{t('schedule')}</p>
        </div>
      </div>
      <div className="mt-6 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={summary.monthlyProgress}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="month"
              tickFormatter={(value) => value.slice(0, 7)}
              tick={{ fontSize: 12, fill: '#475569', textAnchor: dir === 'rtl' ? 'end' : 'start' }}
              reversed={dir === 'rtl'}
            />
            <YAxis
              tickFormatter={(value) => `${value}%`}
              tick={{ fontSize: 12, fill: '#475569' }}
              domain={[0, 100]}
            />
            <Tooltip
              formatter={(value: number) => `${Math.round(value)}%`}
              labelFormatter={(label) => label}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#0284c7"
              fill="url(#colorProgress)"
              strokeWidth={3}
            />
            <defs>
              <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#e0f2fe" stopOpacity={0.2} />
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
