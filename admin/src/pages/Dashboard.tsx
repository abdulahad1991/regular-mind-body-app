import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '../lib/api';
import {
  Users,
  Activity,
  TrendingUp,
  DollarSign,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export default function Dashboard() {
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => analyticsApi.getDashboard(),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const stats = dashboardData?.data || {
    totalUsers: 0,
    activeUsers: 0,
    premiumUsers: 0,
    revenue: 0,
    userGrowth: [],
    activityStats: [],
  };

  const statCards = [
    {
      name: 'Total Users',
      value: stats.totalUsers?.toLocaleString() || '0',
      icon: Users,
      change: '+12%',
      changeType: 'positive',
    },
    {
      name: 'Active Users',
      value: stats.activeUsers?.toLocaleString() || '0',
      icon: Activity,
      change: '+8%',
      changeType: 'positive',
    },
    {
      name: 'Premium Users',
      value: stats.premiumUsers?.toLocaleString() || '0',
      icon: TrendingUp,
      change: '+15%',
      changeType: 'positive',
    },
    {
      name: 'Monthly Revenue',
      value: `$${stats.revenue?.toLocaleString() || '0'}`,
      icon: DollarSign,
      change: '+20%',
      changeType: 'positive',
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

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
            <p
              className={`text-sm mt-2 ${
                stat.changeType === 'positive'
                  ? 'text-green-600'
                  : 'text-red-600'
              }`}
            >
              {stat.change} from last month
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            User Growth
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.userGrowth || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#7CB342"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Stats Chart */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Activity Completions
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.activityStats || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8BC34A" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
