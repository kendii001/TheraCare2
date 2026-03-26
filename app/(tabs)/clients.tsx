import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { DEMO_CLIENTS, MOODS, Colors, Spacing, Radius } from '@/constants/theme';

export default function ClientsScreen() {
  const moodOf = (k: string) => MOODS.find(m => m.key === k) || MOODS[2];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.bg }} contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }}>
      <Text style={styles.sectionTitle}>YOUR CLIENTS ({DEMO_CLIENTS.length})</Text>
      {DEMO_CLIENTS.map(cl => {
        const m = moodOf(cl.mood);
        return (
          <View key={cl.id} style={styles.card}>
            <View style={styles.header}>
              <View style={styles.avatar}><Text style={{ fontSize: 20 }}>👤</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{cl.name}</Text>
                <Text style={styles.meta}>Age {cl.age} · {cl.sessions} sessions</Text>
              </View>
              <View style={[styles.moodBadge, { backgroundColor: m.color + '22' }]}>
                <Text style={[styles.moodBadgeTxt, { color: m.color }]}>{m.emoji} {m.label}</Text>
              </View>
            </View>
            <View style={styles.noteBox}>
              <Text style={styles.noteLabel}>PROGRESS NOTE</Text>
              <Text style={styles.noteText}>{cl.note}</Text>
            </View>
            <Text style={styles.lastSeen}>Last active: {cl.lastSeen}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 11, color: Colors.textDim, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 14 },
  card:         { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderRadius: 20, padding: 18, marginBottom: 12 },
  header:       { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  avatar:       { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primary + '22', justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  name:         { fontSize: 14, fontWeight: '700', color: Colors.text },
  meta:         { fontSize: 11, color: Colors.textMuted },
  moodBadge:    { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 9999 },
  moodBadgeTxt: { fontSize: 11, fontWeight: '700' },
  noteBox:      { backgroundColor: Colors.inputBg, borderRadius: 10, padding: 10, marginBottom: 8 },
  noteLabel:    { fontSize: 10, color: Colors.textDim, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 3 },
  noteText:     { fontSize: 13, color: Colors.textMuted, lineHeight: 20 },
  lastSeen:     { fontSize: 11, color: Colors.textDim },
});
