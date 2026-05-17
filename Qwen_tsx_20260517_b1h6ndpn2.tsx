import { useState } from 'react';
import { DndContext, DragEndEvent, DragStartEvent, closestCorners, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useTasks } from '../../hooks/useTasks';
import KanbanColumn from './KanbanColumn';

const COLUMNS = [
  { id: 'TODO', title: '📋 To Do' },
  { id: 'IN_PROGRESS', title: '⚡ In Progress' },
  { id: 'REVIEW', title: '👀 Review' },
  { id: 'DONE', title: '✅ Done' },
] as const;

export default function KanbanBoard() {
  const { tasks, isLoading, updateStatus } = useTasks();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const handleDragStart = ({ active }: DragStartEvent) => setActiveId(active.id as string);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over || active.id === over.id) return;

    const taskId = active.id as string;
    let targetStatus = over.id as string;

    // Jika drop di atas task lain, cari kolom task tersebut
    if (!COLUMNS.some(c => c.id === targetStatus)) {
      const droppedOn = tasks.find(t => t.id === targetStatus);
      if (droppedOn) targetStatus = droppedOn.status;
    }

    updateStatus({ id: taskId, status: targetStatus });
  };

  if (isLoading) return <div className="p-10 text-center text-gray-500 animate-pulse">Loading Kanban...</div>;

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 p-4 overflow-x-auto h-[calc(100vh-4rem)] bg-gray-50">
        {COLUMNS.map(col => (
          <KanbanColumn
            key={col.id}
            id={col.id}
            title={col.title}
            tasks={tasks.filter(t => t.status === col.id)}
            activeId={activeId}
          />
        ))}
      </div>
    </DndContext>
  );
}