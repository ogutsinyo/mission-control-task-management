import { useQueryClient } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, AreaChart, Area } from 'recharts';
import { useAnalytics } from '../hooks/useAnalytics';

export default function AnalyticsDashboard() {
  const { analytics, isLoading } = useAnalytics();
  const queryClient = useQueryClient(); // fix hook scope
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['analytics'] });

  if (isLoading) return <div className="p-10 text-center text-gray-500 animate-pulse">Loading Analytics...</div>;
  if (!analytics) return <div className="p-10 text-center text-red-500">Failed to load analytics</div>;

  const { summary, workload, velocity, burndown } = analytics;

  return (
    <div className="p-6 space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Tasks', value: summary.total, color: 'bg-blue-50 text-blue-700' },
          { label: 'Completed', value: summary.completed, color: 'bg-green-50 text-green-700' },
          { label: 'Overdue', value: summary.overdue, color: 'bg-red-50 text-red-700' },
          { label: 'Completion Rate', value: `${summary.completionRate}%`, color: 'bg-purple-50 text-purple-700' },
        ].map((card, i) => (
          <div key={i} className={`p-4 rounded-xl ${card.color}`}>
            <p className="text-sm font-medium opacity-80">{card.label}</p>
            <p className="text-2xl font-bold mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workload Chart */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4">👥 Workload per Member</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={workload}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="todo" stackId="a" fill="#94a3b8" name="To Do" />
              <Bar dataKey="inProgress" stackId="a" fill="#f59e0b" name="In Progress" />
              <Bar dataKey="review" stackId="a" fill="#8b5cf6" name="Review" />
              <Bar dataKey="done" stackId="a" fill="#10b981" name="Done" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Velocity Chart */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4">📈 Velocity (8 Weeks)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={velocity}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="completed" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Burndown Chart */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">📉 Burndown Trend (14 Days)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={burndown}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="remaining" stroke="#ef4444" fill="#fca5a5" fillOpacity={0.3} name="Remaining" />
              <Area type="monotone" dataKey="ideal" stroke="#10b981" fill="#d1fae5" fillOpacity={0.3} strokeDasharray="5 5" name="Ideal" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}