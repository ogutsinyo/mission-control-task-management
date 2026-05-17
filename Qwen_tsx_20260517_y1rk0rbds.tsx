import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task } from '../../types/task';

export default function KanbanColumn({ id, title, tasks, activeId }: { id: string; title: string; tasks: Task[]; activeId: string | null }) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div className="w-80 flex-shrink-0 bg-gray-100 rounded-lg p-3 flex flex-col max-h-full border border-gray-200">
      <h3 className="font-semibold text-gray-700 mb-3 px-1 flex justify-between items-center">
        {title}
        <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{tasks.length}</span>
      </h3>
      <div ref={setNodeRef} className="flex-1 overflow-y-auto space-y-2 min-h-[100px] p-1 rounded">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <SortableTask key={task.id} task={task} isActive={task.id === activeId} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}

function SortableTask({ task, isActive }: { task: Task; isActive: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}
      className={`bg-white p-3 rounded-md shadow-sm border cursor-grab active:cursor-grabbing ${isActive ? 'ring-2 ring-blue-400 border-blue-300' : 'border-gray-200'}`}>
      <div className="flex justify-between items-start gap-2">
        <h4 className="font-medium text-gray-800 text-sm leading-snug">{task.title}</h4>
        <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold whitespace-nowrap ${priorityColor(task.priority)}`}>{task.priority}</span>
      </div>
      {task.description && <p className="text-xs text-gray-500 mt-1.5 line-clamp-2">{task.description}</p>}
      <div className="flex justify-between items-center mt-2.5 text-xs text-gray-500 border-t pt-2 border-gray-100">
        {task.dueDate && <span>📅 {new Date(task.dueDate).toLocaleDateString('id-ID')}</span>}
        {task.assignee && <span className="flex items-center gap-1">👤 {task.assignee.name}</span>}
      </div>
    </div>
  );
}

function priorityColor(p: string) {
  const map: Record<string, string> = { URGENT: 'bg-red-100 text-red-700', HIGH: 'bg-orange-100 text-orange-700', MEDIUM: 'bg-blue-100 text-blue-700', LOW: 'bg-gray-100 text-gray-500' };
  return map[p] || map.MEDIUM;
}