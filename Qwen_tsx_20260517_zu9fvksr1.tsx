import { useRealtimeTasks } from './hooks/useRealtimeTasks';
import ConnectionStatus from './components/ConnectionStatus';
import KanbanBoard from './components/kanban/KanbanBoard';

export default function App() {
  useRealtimeTasks('default'); // Aktifkan sync real-time

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">🛰️ Mission Control</h1>
        <ConnectionStatus />
      </header>
      <main className="p-4">
        <KanbanBoard />
      </main>
    </div>
  );
}