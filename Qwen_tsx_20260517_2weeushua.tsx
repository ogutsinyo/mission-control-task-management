// frontend/src/hooks/useWebSocket.ts
import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

export function useMetrics() {
  const [metrics, setMetrics] = useState<{ cpu: number; memory: number }>({ cpu: 0, memory: 0 });
  const socketRef = useRef<any>(null);

  useEffect(() => {
    socketRef.current = io(import.meta.env.VITE_API_URL || 'http://localhost:4000');
    socketRef.current.on('metrics:update', setMetrics);
    return () => socketRef.current?.disconnect();
  }, []);

  return metrics;
}