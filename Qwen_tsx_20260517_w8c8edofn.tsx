import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer';
import { Task } from '../types/task';

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 11, fontFamily: 'Helvetica' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 24, textAlign: 'center', color: '#1e293b' },
  meta: { fontSize: 10, color: '#64748b', marginBottom: 16, textAlign: 'center' },
  tableHeader: { flexDirection: 'row', backgroundColor: '#f1f5f9', paddingVertical: 8, paddingHorizontal: 12, borderTopRadius: 6 },
  tableRow: { flexDirection: 'row', paddingVertical: 8, paddingHorizontal: 12, borderBottomWidth: 1, borderColor: '#e2e8f0' },
  col: { flex: 1, fontSize: 10, color: '#334155' },
  colTitle: { flex: 3, fontWeight: 'medium' },
  badge: (bg: string, color: string) => ({ backgroundColor: bg, color, padding: '2 6', borderRadius: 4, fontSize: 9, textAlign: 'center', minWidth: 50 }),
  footer: { marginTop: 30, textAlign: 'center', fontSize: 9, color: '#94a3b8' }
});

const statusStyles: Record<string, { bg: string; color: string }> = {
  TODO: { bg: '#e2e8f0', color: '#475569' },
  IN_PROGRESS: { bg: '#fef3c7', color: '#92400e' },
  REVIEW: { bg: '#ede9fe', color: '#5b21b6' },
  DONE: { bg: '#d1fae5', color: '#065f46' }
};

export const TaskPDFDocument = ({ tasks }: { tasks: Task[] }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.header}>🛰️ Mission Control - Task Report</Text>
      <Text style={styles.meta}>Generated: {new Date().toLocaleString('id-ID')} | Total: {tasks.length} tasks</Text>

      <View style={styles.tableHeader}>
        <Text style={[styles.col, styles.colTitle]}>Title</Text>
        <Text style={styles.col}>Status</Text>
        <Text style={styles.col}>Priority</Text>
        <Text style={styles.col}>Assignee</Text>
        <Text style={styles.col}>Due Date</Text>
      </View>

      {tasks.map(task => {
        const st = statusStyles[task.status] || statusStyles.TODO;
        return (
          <View key={task.id} style={styles.tableRow}>
            <Text style={[styles.col, styles.colTitle]}>{task.title}</Text>
            <Text style={[styles.col, styles.badge(st.bg, st.color)]}>{task.status.replace('_', ' ')}</Text>
            <Text style={[styles.col, { textAlign: 'center' }]}>{task.priority}</Text>
            <Text style={styles.col}>{task.assignee?.name || '-'}</Text>
            <Text style={styles.col}>{task.dueDate ? new Date(task.dueDate).toLocaleDateString('id-ID') : '-'}</Text>
          </View>
        );
      })}

      <Text style={styles.footer}>© {new Date().getFullYear()} Mission Control. Confidential.</Text>
    </Page>
  </Document>
);

export const generatePDF = async (tasks: Task[]) => {
  const blob = await pdf(<TaskPDFDocument tasks={tasks} />).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mission-control-${Date.now()}.pdf`;
  document.body.appendChild(a);
  a.click();
  URL.revokeObjectURL(url);
  document.body.removeChild(a);
};