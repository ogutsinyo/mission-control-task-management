import { useTasks } from '../hooks/useTasks';
import { useTaskFilters } from '../hooks/useTaskFilters';
import { generatePDF } from '../components/TaskPDFDocument';
import TaskFilterBar from '../components/TaskFilterBar';
import KanbanBoard from '../components/kanban/KanbanBoard';
import ConnectionStatus from '../components/ConnectionStatus';

export default function Dashboard() {
  const { filters } = useTaskFilters();
  const { tasks, isLoading } = useTasks(filters); // Pastikan useTasks menerima filters

  const handleExport = async () => {
    if (tasks.length === 0) return alert('Tidak ada data untuk diekspor');
    await generatePDF(tasks);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">🛰️ Mission Control</h1>
        <ConnectionStatus />
      </header>

      <TaskFilterBar onExport={handleExport} />

      <main className="flex-1 p-4">
        {isLoading ? (
          <div className="flex justify-center items-center h-64 text-gray-500 animate-pulse">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-20 text-gray-500 bg-white rounded-xl border border-dashed">
            <p className="text-lg">🔍 Tidak ada task ditemukan</p>
            <p className="text-sm mt-2">Coba ubah filter atau buat task baru</p>
          </div>
        ) : (
          <KanbanBoard />
        )}
      </main>
    </div>
  );
}