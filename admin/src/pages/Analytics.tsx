import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '../lib/api';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const COLORS = ['#7CB342', '#8BC34A', '#A5D66E', '#C5E1A5', '#DCEDC8'];

export default function Analytics() {
  const { data: engagementData } = useQuery({
    queryKey: ['engagement'],
    queryFn: () => analyticsApi.getEngagement('week'),
  });

  const { data: retentionData } = useQuery({
    queryKey: ['retention'],
    queryFn: () => analyticsApi.getRetention(),
  });

  const engagement = engagementData?.data || {
    dailyActiveUsers: [],
    sessionDuration: [],
    featureUsage: [],
  };

  const retention = retentionData?.data || {
    cohorts: [],
    overallRetention: 0,
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Active Users */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Daily Active Users
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagement.dailyActiveUsers || []}>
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

        {/* Feature Usage */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Feature Usage
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={engagement.featureUsage || []}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {(engagement.featureUsage || []).map((_: unknown, index: number) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Session Duration */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Average Session Duration
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagement.sessionDuration || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="duration"
                  stroke="#8BC34A"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Retention Overview */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Retention Overview
          </h2>
          <div className="text-center py-8">
            <p className="text-4xl font-bold text-primary-500">
              {retention.overallRetention}%
            </p>
            <p className="text-gray-600 mt-2">7-day retention rate</p>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Day 1</span>
              <span className="font-medium">85%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Day 3</span>
              <span className="font-medium">65%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Day 7</span>
              <span className="font-medium">48%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Day 30</span>
              <span className="font-medium">28%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
