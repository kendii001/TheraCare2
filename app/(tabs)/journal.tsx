import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Modal } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { getItem, setItem } from '@/hooks/useStorage';
import { MOODS, Colors, Radius, Spacing } from '@/constants/theme';
import { Card } from '@/components/ui/Card';
import { Sheet } from '@/components/ui/Sheet';

interface Entry { id: string; title: string; content: string; mood: string; createdAt: string; }

export default function JournalScreen() {
  const { user } = useAuth();
  const KEY = `tc_j_${user?.id}`;
  const [entries, setEntries] = useState<Entry[]>(() => {
    try { return JSON.parse(require('@react-native-async-storage/async-storage') ? '[]' : '[]'); } catch { return []; }
  });
  const [modal, setModal] = useState(false);
  const [viewing, setViewing] = useState<Entry | null>(null);
  const [form, setForm] = useState({ title: '', content: '', mood: 'okay' });

  // Load entries on mount
  React.useEffect(() => { getItem<Entry[]>(KEY).then(d => d && setEntries(d)); }, []);

  const moodOf = (k: string) => MOODS.find(m => m.key === k) || MOODS[2];

  const save = async () => {
    if (!form.content.trim()) return;
    const e: Entry = { id: Date.now().toString(), ...form, createdAt: new Date().toISOString() };
    const updated = [e, ...entries];
    setEntries(updated);
    await setItem(KEY, updated);
    setModal(false);
    setForm({ title: '', content: '', mood: 'okay' });
  };

  const del = async (id: string) => {
    const updated = entries.filter(e => e.id !== id);
    setEntries(updated);
    await setItem(KEY, updated);
    setViewing(null);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }}>
        {entries.length === 0 ? (
          <Card style={{ alignItems: 'center', padding: 36 }}>
            <Text style={{ fontSize: 44, marginBottom: 12 }}>📓</Text>
            <Text style={styles.emptyTitle}>Your journal is empty</Text>
            <Text style={styles.emptySub}>Start writing to express your thoughts freely.</Text>
            <TouchableOpacity style={styles.btnPrimary} onPress={() => setModal(true)}>
              <Text style={styles.btnTxt}>+ Write First Entry</Text>
            </TouchableOpacity>
          </Card>
        ) : (
          <>
            <View style={styles.headerRow}>
              <Text style={styles.sectionTitle}>{entries.length} {entries.length === 1 ? 'ENTRY' : 'ENTRIES'}</Text>
              <TouchableOpacity style={styles.newBtn} onPress={() => setModal(true)}>
                <Text style={styles.newBtnTxt}>+ New Entry</Text>
              </TouchableOpacity>
            </View>
            {entries.map(e => {
              const m = moodOf(e.mood);
              return (
                <TouchableOpacity key={e.id} style={styles.entryCard} onPress={() => setViewing(e)}>
                  <View style={styles.entryMeta}>
                    <View style={[styles.badge, { backgroundColor: m.color + '22' }]}>
                      <Text style={[styles.badgeTxt, { color: m.color }]}>{m.emoji} {m.label}</Text>
                    </View>
                    <Text style={styles.entryDate}>{new Date(e.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</Text>
                  </View>
                  <Text style={styles.entryTitle}>{e.title || 'Untitled Entry'}</Text>
                  <Text style={styles.entryPreview} numberOfLines={1}>{e.content}</Text>
                </TouchableOpacity>
              );
            })}
          </>
        )}
      </ScrollView>

      {/* New entry sheet */}
      <Sheet visible={modal} onClose={() => setModal(false)} title="New Entry">
        <Text style={styles.label}>TITLE (OPTIONAL)</Text>
        <TextInput style={styles.input} placeholder="What's this about?" placeholderTextColor={Colors.textDim} value={form.title} onChangeText={v => setForm(p => ({ ...p, title: v }))} />

        <Text style={styles.label}>MOOD</Text>
        <View style={styles.moodRow}>
          {MOODS.map(m => (
            <TouchableOpacity key={m.key} onPress={() => setForm(p => ({ ...p, mood: m.key }))}
              style={[styles.moodBtn, form.mood === m.key && { borderColor: m.color, backgroundColor: m.color + '22' }]}>
              <Text style={{ fontSize: 20 }}>{m.emoji}</Text>
              <Text style={[styles.moodBtnLabel, form.mood === m.key && { color: m.color }]}>{m.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>YOUR THOUGHTS</Text>
        <TextInput style={[styles.input, { height: 120, textAlignVertical: 'top', paddingTop: 12 }]}
          placeholder="Write freely. This is your safe space…" placeholderTextColor={Colors.textDim}
          multiline value={form.content} onChangeText={v => setForm(p => ({ ...p, content: v }))} />

        <TouchableOpacity style={[styles.btnPrimary, { opacity: form.content.trim() ? 1 : 0.4 }]} onPress={save} disabled={!form.content.trim()}>
          <Text style={styles.btnTxt}>💾 Save Entry</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnSecondary} onPress={() => setModal(false)}>
          <Text style={styles.btnSecTxt}>Cancel</Text>
        </TouchableOpacity>
      </Sheet>

      {/* View entry sheet */}
      <Sheet visible={!!viewing} onClose={() => setViewing(null)}>
        {viewing && (() => {
          const m = moodOf(viewing.mood);
          return (
            <>
              <View style={styles.entryMeta}>
                <View style={[styles.badge, { backgroundColor: m.color + '22' }]}>
                  <Text style={[styles.badgeTxt, { color: m.color }]}>{m.emoji} {m.label}</Text>
                </View>
                <Text style={styles.entryDate}>{new Date(viewing.createdAt).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
              </View>
              <Text style={styles.viewTitle}>{viewing.title || 'Untitled Entry'}</Text>
              <ScrollView style={{ maxHeight: 220 }}>
                <Text style={styles.viewContent}>{viewing.content}</Text>
              </ScrollView>
              <TouchableOpacity style={[styles.btnSecondary, { borderColor: Colors.danger }]} onPress={() => del(viewing.id)}>
                <Text style={[styles.btnSecTxt, { color: Colors.danger }]}>🗑 Delete Entry</Text>
              </TouchableOpacity>
            </>
          );
        })()}
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: Colors.bg },
  sectionTitle: { fontSize: 11, color: Colors.textDim, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase' },
  headerRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  newBtn:       { backgroundColor: Colors.primary, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 8 },
  newBtnTxt:    { color: Colors.white, fontSize: 13, fontWeight: '700' },
  emptyTitle:   { fontFamily: 'monospace', fontSize: 18, color: Colors.text, marginBottom: 8, textAlign: 'center' },
  emptySub:     { fontSize: 13, color: Colors.textMuted, textAlign: 'center', marginBottom: 20 },
  btnPrimary:   { backgroundColor: Colors.primary, borderRadius: Radius.md, padding: 14, alignItems: 'center', marginTop: 8 },
  btnTxt:       { color: Colors.white, fontWeight: '700', fontSize: 15 },
  btnSecondary: { borderWidth: 1.5, borderColor: Colors.primary, borderRadius: Radius.md, padding: 14, alignItems: 'center', marginTop: 8 },
  btnSecTxt:    { color: Colors.accent, fontWeight: '600', fontSize: 14 },
  entryCard:    { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderRadius: 18, padding: 16, marginBottom: 10 },
  entryMeta:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  badge:        { paddingHorizontal: 12, paddingVertical: 3, borderRadius: 9999 },
  badgeTxt:     { fontSize: 11, fontWeight: '700' },
  entryDate:    { fontSize: 11, color: Colors.textDim },
  entryTitle:   { fontFamily: 'monospace', fontSize: 16, color: Colors.text, marginBottom: 4 },
  entryPreview: { fontSize: 13, color: Colors.textMuted },
  label:        { fontSize: 11, color: Colors.accent, fontWeight: '700', letterSpacing: 1, marginBottom: 6, marginTop: 4 },
  input:        { backgroundColor: Colors.inputBg, borderWidth: 1.5, borderColor: Colors.cardBorder, borderRadius: Radius.md, padding: 13, fontSize: 14, color: Colors.text, marginBottom: 4 },
  moodRow:      { flexDirection: 'row', gap: 6, marginBottom: 8 },
  moodBtn:      { flex: 1, alignItems: 'center', gap: 4, padding: 10, borderRadius: 14, borderWidth: 1.5, borderColor: Colors.cardBorder, backgroundColor: Colors.card },
  moodBtnLabel: { fontSize: 9, color: Colors.textMuted, fontWeight: '700' },
  viewTitle:    { fontFamily: 'monospace', fontSize: 20, color: Colors.text, marginBottom: 14 },
  viewContent:  { fontSize: 14, color: Colors.textMuted, lineHeight: 24, marginBottom: 20 },
});
