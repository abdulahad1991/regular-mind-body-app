import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { activitiesApi } from '../lib/api';
import { Plus, Edit, Trash2, Crown } from 'lucide-react';

export default function Activities() {
  const [typeFilter, setTypeFilter] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['activities', typeFilter],
    queryFn: () => activitiesApi.getAll({ type: typeFilter || undefined }),
  });

  const activities = data?.data || [];

  const activityTypes = [
    { value: '', label: 'All Types' },
    { value: 'breathing', label: 'Breathing' },
    { value: 'stretch', label: 'Stretch' },
    { value: 'calming_scene', label: 'Calming Scene' },
    { value: 'olive_guide', label: 'Olive Guide' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Activities</h1>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Activity
        </button>
      </div>

      <div className="mb-6">
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="input"
        >
          {activityTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity: {
            id: string;
            title: string;
            description: string;
            type: string;
            duration_seconds: number;
            is_premium: boolean;
            is_active: boolean;
          }) => (
            <div key={activity.id} className="card">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {activity.title}
                  </h3>
                  <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-600 mt-1">
                    {activity.type.replace('_', ' ')}
                  </span>
                </div>
                {activity.is_premium && (
                  <Crown className="h-5 w-5 text-yellow-500" />
                )}
              </div>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {activity.description}
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  {Math.floor(activity.duration_seconds / 60)} min
                </span>
                <div className="flex gap-2">
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {!activity.is_active && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <span className="text-xs text-red-600">Inactive</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
