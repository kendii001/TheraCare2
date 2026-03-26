import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { RESOURCES, Colors, Radius, Spacing } from '@/constants/theme';

export default function ResourcesScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.bg }} contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }}>
      {RESOURCES.map(r => (
        <View key={r.id} style={styles.card}>
          <View style={[styles.banner, { backgroundColor: r.id === 1 ? '#4C1D95' : r.id === 2 ? '#1E1B4B' : r.id === 3 ? '#581C87' : '#134E4A' }]}>
            <Text style={{ fontSize: 46 }}>{r.icon}</Text>
          </View>
          <View style={styles.body}>
            <Text style={styles.cat}>{r.cat}</Text>
            <Text style={styles.title}>{r.title}</Text>
            <Text style={styles.desc}>{r.desc}</Text>
            <TouchableOpacity style={styles.readBtn}>
              <Text style={styles.readBtnTxt}>Read Article →</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card:      { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderRadius: 20, overflow: 'hidden', marginBottom: 14 },
  banner:    { height: 90, justifyContent: 'center', alignItems: 'center' },
  body:      { padding: 16 },
  cat:       { fontSize: 10, color: Colors.accent, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 },
  title:     { fontFamily: 'Georgia', fontSize: 16, color: Colors.text, marginBottom: 6 },
  desc:      { fontSize: 13, color: Colors.textMuted, lineHeight: 20, marginBottom: 12 },
  readBtn:   { borderWidth: 1.5, borderColor: Colors.primary, borderRadius: 10, paddingVertical: 8, paddingHorizontal: 16, alignSelf: 'flex-start' },
  readBtnTxt:{ color: Colors.accent, fontSize: 12, fontWeight: '700' },
});
