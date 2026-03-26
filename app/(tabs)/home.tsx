import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { MOODS, Colors, Radius, Spacing } from '@/constants/theme';
import { TabContext } from './_layout';

export default function HomeScreen() {
  const { user } = useAuth();
  const { setTab } = useContext(TabContext);
  const [mood, setMood] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const logMood = (key: string) => {
    setMood(key);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const quickActions = [
    { icon: '🤖', title: 'Thera AI',    sub: 'Chat anytime',   tab: 'ai' },
    { icon: '✍️', title: 'Journal',     sub: 'Write freely',   tab: 'journal' },
    { icon: '👥', title: 'Therapists',  sub: 'Book session',   tab: 'therapists' },
    { icon: '📚', title: 'Resources',   sub: 'Read & learn',   tab: 'resources' },
  ];

  const suggestions = [
    { icon: '🤖', title: 'Talk to Thera', sub: 'AI support', tab: 'ai' },
    { icon: '✍️', title: 'Journal It',    sub: 'Write freely', tab: 'journal' },
    { icon: '🌬️', title: 'Breathe',       sub: '4-count calm', tab: 'ai' },
    { icon: '👥', title: 'Therapist',     sub: 'Human help', tab: 'therapists' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.greeting}>{greet} ✨</Text>
        <Text style={styles.name}>{user?.nickname}</Text>

        {/* Mood Strip */}
        <View style={styles.moodCard}>
          <Text style={styles.moodLabel}>HOW ARE YOU FEELING?</Text>
          <View style={styles.moodRow}>
            {MOODS.map(m => (
              <TouchableOpacity
                key={m.key}
                onPress={() => logMood(m.key)}
                style={[styles.moodBtn, mood === m.key && { borderColor: m.color, backgroundColor: m.color + '22' }]}
              >
                <Text style={{ fontSize: 22 }}>{m.emoji}</Text>
                <Text style={[styles.moodBtnLabel, mood === m.key && { color: m.color }]}>{m.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {saved && <Text style={styles.moodSaved}>💜 Mood saved</Text>}
        </View>
      </View>

      <View style={styles.body}>
        {/* Suggestions */}
        {mood && (
          <>
            <Text style={styles.sectionTitle}>SUGGESTED FOR YOU</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 8, marginBottom: 18 }}>
              {suggestions.map(s => (
                <TouchableOpacity key={s.title} onPress={() => setTab(s.tab)} style={styles.suggCard}>
                  <Text style={{ fontSize: 26, marginBottom: 8 }}>{s.icon}</Text>
                  <Text style={styles.suggTitle}>{s.title}</Text>
                  <Text style={styles.suggSub}>{s.sub}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
        <View style={styles.grid}>
          {quickActions.map(a => (
            <TouchableOpacity key={a.tab} onPress={() => setTab(a.tab)} style={styles.gridCard}>
              <Text style={{ fontSize: 28, marginBottom: 10 }}>{a.icon}</Text>
              <Text style={styles.gridTitle}>{a.title}</Text>
              <Text style={styles.gridSub}>{a.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Daily Reminder */}
        <Text style={styles.sectionTitle}>DAILY REMINDER</Text>
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={styles.reminderIcon}><Text style={{ fontSize: 22 }}>🌱</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.quote}>"Small steps forward are still progress."</Text>
              <Text style={styles.quoteSub}>Consistency beats perfection. One moment at a time.</Text>
            </View>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: Colors.bg },
  hero:         { backgroundColor: '#1A0533', padding: Spacing['2xl'], paddingTop: Spacing.xl },
  greeting:     { fontSize: 12, color: Colors.accent, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 },
  name:         { fontFamily: 'monospace', fontSize: 26, color: Colors.white, marginBottom: Spacing.xl },
  moodCard:     { backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', borderRadius: 18, padding: 14 },
  moodLabel:    { fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: '700', letterSpacing: 1, marginBottom: 12 },
  moodRow:      { flexDirection: 'row', gap: 6 },
  moodBtn:      { flex: 1, alignItems: 'center', gap: 4, padding: 10, borderRadius: 14, borderWidth: 1.5, borderColor: 'transparent', backgroundColor: 'rgba(255,255,255,0.04)' },
  moodBtnLabel: { fontSize: 9, color: 'rgba(255,255,255,0.45)', fontWeight: '700' },
  moodSaved:    { marginTop: 10, fontSize: 12, color: Colors.accent, textAlign: 'center' },
  body:         { padding: Spacing.lg, paddingTop: Spacing.lg },
  sectionTitle: { fontSize: 11, color: Colors.textDim, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12, marginTop: 4 },
  suggCard:     { flexShrink: 0, backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderRadius: 18, padding: 14, width: 108 },
  suggTitle:    { fontSize: 12, fontWeight: '700', color: Colors.text, marginBottom: 2 },
  suggSub:      { fontSize: 10, color: Colors.textMuted },
  grid:         { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 18 },
  gridCard:     { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderRadius: 20, padding: 18, width: '48%' },
  gridTitle:    { fontSize: 14, fontWeight: '700', color: Colors.text, marginBottom: 3 },
  gridSub:      { fontSize: 11, color: Colors.textMuted },
  reminderIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  quote:        { fontFamily: 'monospace', fontSize: 15, color: Colors.text, lineHeight: 24, fontStyle: 'italic', marginBottom: 4 },
  quoteSub:     { fontSize: 12, color: Colors.textMuted },
});
