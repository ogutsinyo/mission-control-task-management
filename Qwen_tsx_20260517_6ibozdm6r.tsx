// frontend/src/hooks/useTasks.ts
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_WS_URL || 'http://localhost:4000');

export function useTasks(filters: Record<string, any>) {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['tasks', filters],
    queryFn: () => fetch(`/api/tasks?${new URLSearchParams(filters)}`).then(r => r.json()),
  });

  useEffect(() => {
    socket.emit('join:workspace', 'default');
    const onUpdate = () => queryClient.invalidateQueries({ queryKey: ['tasks'] });
    const onCreated = (task: any) => queryClient.setQueryData(['tasks', filters], (old: any) => 
      old ? [task, ...old] : [task]
    );

    socket.on('task:updated', onUpdate);
    socket.on('task:created', onCreated);
    socket.on('task:deleted', onUpdate);

    return () => {
      socket.off('task:updated', onUpdate);
      socket.off('task:created', onCreated);
      socket.off('task:deleted', onUpdate);
    };
  }, [filters, queryClient]);

  return { tasks: data || [], isLoading };
}