import { useTaskFilters } from '../hooks/useTaskFilters';

export default function TaskFilterBar({ onExport }: { onExport: () => void }) {
  const { filters, setFilter, clearFilters } = useTaskFilters();

  return (
    <div className="flex flex-wrap items-center gap-3 p-4 bg-white border-b border-gray-200 shadow-sm">
      <input
        type="text"
        placeholder="🔍 Cari judul/deskripsi..."
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-64 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        value={filters.search}
        onChange={e => setFilter('search', e.target.value)}
      />
      <select
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
        value={filters.status}
        onChange={e => setFilter('status', e.target.value)}
      >
        <option value="">Semua Status</option>
        <option value="TODO">To Do</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="REVIEW">Review</option>
        <option value="DONE">Done</option>
      </select>
      <select
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
        value={filters.priority}
        onChange={e => setFilter('priority', e.target.value)}
      >
        <option value="">Semua Priority</option>
        <option value="URGENT">🔴 Urgent</option>
        <option value="HIGH">🟠 High</option>
        <option value="MEDIUM">🔵 Medium</option>
        <option value="LOW">⚪ Low</option>
      </select>
      <button
        onClick={clearFilters}
        className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition"
      >
        Reset
      </button>
      <button
        onClick={onExport}
        className="ml-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition flex items-center gap-2"
      >
        📄 Export PDF
      </button>
    </div>
  );
}