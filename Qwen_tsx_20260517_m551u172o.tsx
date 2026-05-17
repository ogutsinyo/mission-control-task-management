// frontend/src/pages/Dashboard.tsx
import { useMetrics } from '../hooks/useWebSocket';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function Dashboard() {
  const metrics = useMetrics();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">🛰️ Mission Control</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-gray-800 rounded text-white">
          <p>CPU: {metrics.cpu}%</p>
          <p>Memory: {metrics.memory}%</p>
        </div>
        <div className="p-4 bg-gray-800 rounded text-white h-48">
          <LineChart width={300} height={150} data={[metrics]}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="cpu" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="memory" stroke="#8884d8" />
          </LineChart>
        </div>
      </div>
    </div>
  );
}