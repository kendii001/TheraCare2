import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Colors, Spacing, Radius } from '@/constants/theme';

export default function ModalScreen() {
  const resources = [
    { name: 'Suicide Prevention Lifeline', number: '0745119657',       emoji: '🆘' },
    { name: 'Crisis Text Line',            number: 'Text HOME to 741741', emoji: '💬' },
    { name: 'NAMI Helpline',              number: '1-800-950-6264',       emoji: '🧠' },
    { name: 'International Directory',    number: 'findahelpline.com',    emoji: '🌍' },
  ];
  return (
    <View style={styles.overlay}>
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.title}>Crisis Resources 💜</Text>
        <Text style={styles.sub}>You are not alone. Reach out anytime.</Text>
        {resources.map(r => (
          <View key={r.name} style={styles.row}>
            <Text style={{ fontSize: 24 }}>{r.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{r.name}</Text>
              <Text style={styles.num}>{r.number}</Text>
            </View>
          </View>
        ))}
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Text style={styles.closeTxt}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  overlay:  { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' },
  sheet:    { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xl, borderTopRightRadius: Radius.xl, padding: Spacing['2xl'], paddingBottom: 48, gap: Spacing.md, borderWidth: 1, borderColor: Colors.cardBorder, borderBottomWidth: 0 },
  handle:   { width: 36, height: 4, borderRadius: 2, backgroundColor: Colors.cardBorder, alignSelf: 'center', marginBottom: Spacing.md },
  title:    { fontFamily: 'monospace', fontSize: 22, color: Colors.text },
  sub:      { fontSize: 13, color: Colors.textMuted },
  row:      { flexDirection: 'row', gap: Spacing.md, alignItems: 'center', paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.cardBorder },
  name:     { fontSize: 14, color: Colors.text, fontWeight: '600' },
  num:      { fontSize: 13, color: Colors.accent, marginTop: 2 },
  closeBtn: { backgroundColor: Colors.primary, borderRadius: Radius.md, padding: Spacing.lg, alignItems: 'center', marginTop: Spacing.md },
  closeTxt: { color: Colors.white, fontWeight: '700', fontSize: 15 },
});
