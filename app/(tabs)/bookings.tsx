import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { DEMO_BOOKINGS, Colors, Radius, Spacing } from '@/constants/theme';
import { Badge } from '@/components/ui/Badge';

type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
type Filter = 'all' | BookingStatus;

export default function BookingsScreen() {
  const [bookings, setBookings] = useState([...DEMO_BOOKINGS] as any[]);
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);
  const statusColor: Record<string, string> = { pending: Colors.warning, confirmed: Colors.success, cancelled: Colors.danger, completed: Colors.textMuted };

  const updateStatus = (id: string, status: BookingStatus) =>
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));

  return (
    <View style={styles.container}>
      {/* Filter chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {(['all', 'pending', 'confirmed', 'completed'] as Filter[]).map(f => (
          <TouchableOpacity key={f} onPress={() => setFilter(f)}
            style={[styles.chip, filter === f && styles.chipActive]}>
            <Text style={[styles.chipTxt, filter === f && { color: Colors.accent }]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }}>
        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Text style={{ fontSize: 40, marginBottom: 10 }}>📭</Text>
            <Text style={styles.emptyTxt}>No bookings found</Text>
          </View>
        )}
        {filtered.map(b => (
          <View key={b.id} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.clientRow}>
                <View style={styles.avatar}><Text style={{ fontSize: 18 }}>👤</Text></View>
                <View>
                  <Text style={styles.clientName}>{b.clientName}</Text>
                  <Text style={styles.clientAge}>Age {b.clientAge}</Text>
                </View>
              </View>
              <Badge color={statusColor[b.status] || Colors.textMuted}>{b.status}</Badge>
            </View>

            <View style={styles.noteBox}>
              <Text style={styles.noteLabel}>CLIENT NOTE</Text>
              <Text style={styles.noteText}>{b.note}</Text>
            </View>

            <View style={styles.metaRow}>
              <Text style={styles.dateText}>📅 {b.date} · {b.time}</Text>
              <Badge color={b.paid ? Colors.success : Colors.danger}>{b.paid ? '💳 Paid' : 'Unpaid'}</Badge>
            </View>

            {b.status === 'pending' && (
              <View style={styles.actions}>
                <TouchableOpacity style={styles.confirmBtn} onPress={() => updateStatus(b.id, 'confirmed')}>
                  <Text style={styles.confirmTxt}>✅ Confirm</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.declineBtn} onPress={() => updateStatus(b.id, 'cancelled')}>
                  <Text style={styles.declineTxt}>✗ Decline</Text>
                </TouchableOpacity>
              </View>
            )}
            {b.status === 'confirmed' && (
              <TouchableOpacity style={styles.completeBtn} onPress={() => updateStatus(b.id, 'completed')}>
                <Text style={styles.completeTxt}>Mark as Completed</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: Colors.bg },
  filters:     { padding: 14, gap: 8 },
  chip:        { backgroundColor: Colors.card, borderRadius: 9999, paddingHorizontal: 14, paddingVertical: 6 },
  chipActive:  { backgroundColor: Colors.primary + '22', borderWidth: 1, borderColor: Colors.accent },
  chipTxt:     { fontSize: 12, fontWeight: '700', color: Colors.textMuted, textTransform: 'capitalize' },
  card:        { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderRadius: 20, padding: 18, marginBottom: 12 },
  cardTop:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  clientRow:   { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar:      { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primary + '22', justifyContent: 'center', alignItems: 'center' },
  clientName:  { fontSize: 14, fontWeight: '700', color: Colors.text },
  clientAge:   { fontSize: 11, color: Colors.textMuted },
  noteBox:     { backgroundColor: Colors.inputBg, borderRadius: 12, padding: 12, marginBottom: 10 },
  noteLabel:   { fontSize: 10, color: Colors.textDim, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 },
  noteText:    { fontSize: 13, color: Colors.textMuted, lineHeight: 20 },
  metaRow:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  dateText:    { fontSize: 13, color: Colors.accent },
  actions:     { flexDirection: 'row', gap: 8 },
  confirmBtn:  { flex: 1, backgroundColor: Colors.success, borderRadius: 12, padding: 10, alignItems: 'center' },
  confirmTxt:  { color: Colors.white, fontSize: 13, fontWeight: '700' },
  declineBtn:  { flex: 1, borderWidth: 1.5, borderColor: Colors.danger, borderRadius: 12, padding: 10, alignItems: 'center' },
  declineTxt:  { color: Colors.danger, fontSize: 13, fontWeight: '600' },
  completeBtn: { backgroundColor: Colors.primary + '22', borderWidth: 1, borderColor: Colors.primary + '44', borderRadius: 12, padding: 10, alignItems: 'center' },
  completeTxt: { color: Colors.accent, fontSize: 13, fontWeight: '700' },
  empty:       { alignItems: 'center', padding: 40 },
  emptyTxt:    { fontFamily: 'Georgia', fontSize: 16, color: Colors.textMuted },
});
