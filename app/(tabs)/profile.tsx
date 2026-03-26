import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Sheet } from '@/components/ui/Sheet';
import { getItem } from '@/hooks/useStorage';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const { user, logout, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ nickname: user?.nickname || '', ageBracket: user?.ageBracket || '', avatar: user?.avatar || null as string | null });
  const [showCrisis, setShowCrisis] = useState(false);
  const [jCount, setJCount] = useState(0);

  React.useEffect(() => {
    getItem<any[]>(`tc_j_${user?.id}`).then(d => setJCount(d?.length || 0));
  }, []);

  const pickAvatar = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [1, 1], quality: 0.7, base64: true });
    if (!res.canceled && res.assets[0].base64) {
      const uri = 'data:image/jpeg;base64,' + res.assets[0].base64;
      setForm(p => ({ ...p, avatar: uri }));
    }
  };

  const save = async () => { await updateUser(form); setEditing(false); };

  const handleLogout = async () => { await logout(); router.replace('/register'); };

  const crisisLines = [
    { name: 'Suicide Prevention Lifeline', num: '800-273-8255',       emoji: '🆘' },
    { name: 'Crisis Text Line',            num: 'Text HOME to 741741', emoji: '💬' },
    { name: 'NAMI Helpline',              num: '1-800-950-6264',       emoji: '🧠' },
    { name: 'International Directory',    num: 'findahelpline.com',    emoji: '🌍' },
  ];

  const menuItems = [
    { icon: '🔔', title: 'Notifications',    sub: 'Daily check-in reminders',     fn: null },
    { icon: '🔒', title: 'Privacy & Data',   sub: 'Manage your information',       fn: null },
    { icon: '❤️', title: 'Crisis Resources', sub: 'Emergency mental health lines', fn: () => setShowCrisis(true) },
    { icon: '⭐', title: 'Rate TheraCare',   sub: 'Help us improve',               fn: null },
    { icon: 'ℹ️', title: 'About',            sub: 'Version 1.0 · TheraCare',       fn: null },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Hero */}
      <View style={styles.hero}>
        <View style={styles.avatarCircle}>
          {user?.avatar ? <Image source={{ uri: user.avatar }} style={styles.avatarImg} /> : <Text style={{ fontSize: 30 }}>🧠</Text>}
        </View>
        <Text style={styles.name}>{user?.nickname}</Text>
        <Text style={styles.meta}>Age {user?.ageBracket} · TheraCare Member</Text>
      </View>

      <View style={styles.body}>
        {/* Stats */}
        <View style={styles.statsRow}>
          {[{ num: jCount, label: 'Journal\nEntries' }, { num: 0, label: 'Sessions\nBooked' }, { num: '💜', label: 'Wellness\nJourney' }].map(st => (
            <View key={st.label} style={styles.statCard}>
              <Text style={styles.statNum}>{st.num}</Text>
              <Text style={styles.statLabel}>{st.label}</Text>
            </View>
          ))}
        </View>

        {!editing ? (
          <>
            <Card>
              {menuItems.map((item, i) => (
                <View key={item.title}>
                  <TouchableOpacity onPress={item.fn || undefined} style={styles.menuRow}>
                    <Text style={{ fontSize: 22, width: 32, textAlign: 'center' }}>{item.icon}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.menuTitle}>{item.title}</Text>
                      <Text style={styles.menuSub}>{item.sub}</Text>
                    </View>
                    <Text style={{ color: Colors.textDim, fontSize: 20 }}>›</Text>
                  </TouchableOpacity>
                  {i < menuItems.length - 1 && <View style={styles.divider} />}
                </View>
              ))}
            </Card>
            <TouchableOpacity style={styles.btnPrimary} onPress={() => setEditing(true)}>
              <Text style={styles.btnPrimaryTxt}>✏️ Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btnSecondary, { borderColor: Colors.danger }]} onPress={handleLogout}>
              <Text style={[styles.btnSecTxt, { color: Colors.danger }]}>🚪 Sign Out</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={{ gap: 12 }}>
            <Text style={styles.label}>PROFILE PHOTO</Text>
            <TouchableOpacity style={styles.avatarPickerEdit} onPress={pickAvatar}>
              {form.avatar ? <Image source={{ uri: form.avatar }} style={styles.avatarImg} /> : <Text style={{ fontSize: 32 }}>📷</Text>}
            </TouchableOpacity>
            <Text style={styles.label}>NICKNAME</Text>
            <TextInput style={styles.input} value={form.nickname} onChangeText={v => setForm(p => ({ ...p, nickname: v }))} placeholderTextColor={Colors.textDim} />
            <Text style={styles.label}>AGE BRACKET</Text>
            {['13-17', '18-24', '25-34', '35-44', '45-54', '55+'].map(a => (
              <TouchableOpacity key={a} style={[styles.optionBtn, form.ageBracket === a && styles.optionBtnActive]} onPress={() => setForm(p => ({ ...p, ageBracket: a }))}>
                <Text style={[styles.optionTxt, form.ageBracket === a && { color: Colors.accent }]}>{a} years</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.btnPrimary} onPress={save}>
              <Text style={styles.btnPrimaryTxt}>Save Changes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSecondary} onPress={() => setEditing(false)}>
              <Text style={styles.btnSecTxt}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Crisis sheet */}
      <Sheet visible={showCrisis} onClose={() => setShowCrisis(false)} title="Crisis Resources 💜">
        <Text style={styles.crisisSub}>You are not alone. Reach out anytime.</Text>
        {crisisLines.map(r => (
          <View key={r.name} style={styles.crisisRow}>
            <Text style={{ fontSize: 24 }}>{r.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.crisisName}>{r.name}</Text>
              <Text style={styles.crisisNum}>{r.num}</Text>
            </View>
          </View>
        ))}
        <TouchableOpacity style={[styles.btnPrimary, { marginTop: 16 }]} onPress={() => setShowCrisis(false)}>
          <Text style={styles.btnPrimaryTxt}>Close</Text>
        </TouchableOpacity>
      </Sheet>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: Colors.bg },
  hero:           { backgroundColor: '#16213E', padding: Spacing['2xl'], alignItems: 'center', paddingTop: Spacing.xl },
  avatarCircle:   { width: 76, height: 76, borderRadius: 38, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', marginBottom: 12 },
  avatarImg:      { width: '100%', height: '100%' },
  name:           { fontFamily: 'monospace', fontSize: 24, color: Colors.white, marginBottom: 4 },
  meta:           { fontSize: 13, color: Colors.textMuted },
  body:           { padding: Spacing.lg },
  statsRow:       { flexDirection: 'row', gap: 10, marginBottom: 18 },
  statCard:       { flex: 1, backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderRadius: 16, padding: 14, alignItems: 'center' },
  statNum:        { fontFamily: 'monospace', fontSize: 24, color: Colors.accent },
  statLabel:      { fontSize: 9, color: Colors.textDim, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2, textAlign: 'center' },
  menuRow:        { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14 },
  menuTitle:      { fontSize: 15, fontWeight: '600', color: Colors.text },
  menuSub:        { fontSize: 12, color: Colors.textMuted },
  divider:        { height: 1, backgroundColor: Colors.cardBorder },
  btnPrimary:     { backgroundColor: Colors.primary, borderRadius: Radius.md, padding: 15, alignItems: 'center', marginBottom: 10 },
  btnPrimaryTxt:  { color: Colors.white, fontWeight: '700', fontSize: 15 },
  btnSecondary:   { borderWidth: 1.5, borderColor: Colors.primary, borderRadius: Radius.md, padding: 15, alignItems: 'center' },
  btnSecTxt:      { color: Colors.accent, fontWeight: '600', fontSize: 14 },
  label:          { fontSize: 11, color: Colors.accent, fontWeight: '700', letterSpacing: 1 },
  input:          { backgroundColor: Colors.inputBg, borderWidth: 1.5, borderColor: Colors.cardBorder, borderRadius: Radius.md, padding: 13, fontSize: 14, color: Colors.text },
  optionBtn:      { backgroundColor: Colors.card, borderWidth: 1.5, borderColor: Colors.cardBorder, borderRadius: Radius.md, padding: 12 },
  optionBtnActive:{ borderColor: Colors.accent, backgroundColor: Colors.primary + '22' },
  optionTxt:      { fontSize: 14, color: Colors.textMuted, fontWeight: '600' },
  avatarPickerEdit:{ width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.inputBg, borderWidth: 2, borderColor: Colors.cardBorder, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  crisisSub:      { fontSize: 13, color: Colors.textMuted, marginBottom: 14 },
  crisisRow:      { flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.cardBorder },
  crisisName:     { fontSize: 14, color: Colors.text, fontWeight: '600' },
  crisisNum:      { fontSize: 13, color: Colors.accent, marginTop: 2 },
});
