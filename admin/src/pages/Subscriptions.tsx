import { useQuery } from '@tanstack/react-query';
import { subscriptionsApi } from '../lib/api';
import { DollarSign, TrendingUp, Users, CreditCard } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function Subscriptions() {
  const { data: statsData } = useQuery({
    queryKey: ['subscription-stats'],
    queryFn: () => subscriptionsApi.getStats(),
  });

  const { data: revenueData } = useQuery({
    queryKey: ['subscription-revenue'],
    queryFn: () => subscriptionsApi.getRevenue('month'),
  });

  const stats = statsData?.data || {
    totalRevenue: 0,
    mrr: 0,
    activeSubscriptions: 0,
    churnRate: 0,
  };

  const statCards = [
    {
      name: 'Total Revenue',
      value: `$${stats.totalRevenue?.toLocaleString() || '0'}`,
      icon: DollarSign,
    },
    {
      name: 'MRR',
      value: `$${stats.mrr?.toLocaleString() || '0'}`,
      icon: TrendingUp,
    },
    {
      name: 'Active Subscriptions',
      value: stats.activeSubscriptions?.toLocaleString() || '0',
      icon: Users,
    },
    {
      name: 'Churn Rate',
      value: `${stats.churnRate || 0}%`,
      icon: CreditCard,
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Subscriptions</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {stat.value}
                </p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-primary-50 flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-primary-500" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Revenue Over Time
        </h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData?.data || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#7CB342"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
