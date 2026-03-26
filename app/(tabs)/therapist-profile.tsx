import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';

export default function TherapistProfileScreen() {
  const { user, logout, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    avatar:       user?.avatar || null as string | null,
    fullName:     user?.fullName || user?.nickname || '',
    specialization: user?.specialization || '',
    sessionRate:  user?.sessionRate || '',
    bio:          user?.bio || '',
  });

  const pickAvatar = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [1, 1], quality: 0.7, base64: true });
    if (!res.canceled && res.assets[0].base64) setForm(p => ({ ...p, avatar: 'data:image/jpeg;base64,' + res.assets[0].base64 }));
  };

  const save = async () => { await updateUser({ ...form, nickname: form.fullName }); setEditing(false); };
  const handleLogout = async () => { await logout(); router.replace('/register'); };

  const fields = [
    { label: 'Full Name',       value: user?.fullName || user?.nickname || '—' },
    { label: 'Email',           value: user?.email || '—' },
    { label: 'Specializations', value: user?.specialization || '—' },
    { label: 'Experience',      value: user?.yearsExp || '—' },
    { label: 'Session Rate',    value: user?.sessionRate ? '₦' + user.sessionRate : '—' },
    { label: 'Bio',             value: user?.bio || '—' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Hero */}
      <View style={styles.hero}>
        <View style={styles.avatarCircle}>
          {user?.avatar ? <Image source={{ uri: user.avatar }} style={styles.avatarImg} /> : <Text style={{ fontSize: 32 }}>🩺</Text>}
        </View>
        <Text style={styles.name}>{user?.nickname}</Text>
        <Text style={styles.spec}>{user?.specialization}</Text>
        <View style={{ marginTop: 8 }}>
          {user?.verified ? <Badge color={Colors.success}>✅ Verified</Badge> : <Badge color={Colors.warning}>⏳ Pending Verification</Badge>}
        </View>
      </View>

      <View style={styles.body}>
        {!editing ? (
          <>
            <Card>
              {fields.map((row, i) => (
                <View key={row.label}>
                  <View style={styles.fieldRow}>
                    <Text style={styles.fieldLabel}>{row.label.toUpperCase()}</Text>
                    <Text style={styles.fieldValue}>{row.value}</Text>
                  </View>
                  {i < fields.length - 1 && <View style={styles.divider} />}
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
            <TouchableOpacity style={styles.avatarPicker} onPress={pickAvatar}>
              {form.avatar ? <Image source={{ uri: form.avatar }} style={styles.avatarImg} /> : <Text style={{ fontSize: 32 }}>📷</Text>}
            </TouchableOpacity>
            <Text style={styles.label}>FULL NAME</Text>
            <TextInput style={styles.input} value={form.fullName} onChangeText={v => setForm(p => ({ ...p, fullName: v }))} placeholderTextColor={Colors.textDim} />
            <Text style={styles.label}>SPECIALIZATIONS</Text>
            <TextInput style={styles.input} value={form.specialization} onChangeText={v => setForm(p => ({ ...p, specialization: v }))} placeholderTextColor={Colors.textDim} />
            <Text style={styles.label}>SESSION RATE (ksh)</Text>
            <TextInput style={styles.input} value={form.sessionRate} onChangeText={v => setForm(p => ({ ...p, sessionRate: v }))} placeholderTextColor={Colors.textDim} keyboardType="numeric" />
            <Text style={styles.label}>BIO</Text>
            <TextInput style={[styles.input, { height: 90, textAlignVertical: 'top', paddingTop: 12 }]} multiline value={form.bio} onChangeText={v => setForm(p => ({ ...p, bio: v }))} placeholderTextColor={Colors.textDim} />
            <TouchableOpacity style={styles.btnPrimary} onPress={save}><Text style={styles.btnPrimaryTxt}>Save Changes</Text></TouchableOpacity>
            <TouchableOpacity style={styles.btnSecondary} onPress={() => setEditing(false)}><Text style={styles.btnSecTxt}>Cancel</Text></TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: Colors.bg },
  hero:         { backgroundColor: '#0D2B1A', padding: Spacing['2xl'], alignItems: 'center', paddingTop: Spacing.xl },
  avatarCircle: { width: 76, height: 76, borderRadius: 38, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', marginBottom: 12 },
  avatarImg:    { width: '100%', height: '100%' },
  name:         { fontFamily: 'monospace', fontSize: 22, color: Colors.white, marginBottom: 4 },
  spec:         { fontSize: 12, color: '#6EE7B7' },
  body:         { padding: Spacing.lg },
  fieldRow:     { paddingVertical: 10 },
  fieldLabel:   { fontSize: 10, color: Colors.textDim, fontWeight: '700', letterSpacing: 1, marginBottom: 3 },
  fieldValue:   { fontSize: 14, color: Colors.text },
  divider:      { height: 1, backgroundColor: Colors.cardBorder },
  btnPrimary:   { backgroundColor: Colors.primary, borderRadius: Radius.md, padding: 15, alignItems: 'center', marginBottom: 10 },
  btnPrimaryTxt:{ color: Colors.white, fontWeight: '700', fontSize: 15 },
  btnSecondary: { borderWidth: 1.5, borderColor: Colors.primary, borderRadius: Radius.md, padding: 15, alignItems: 'center' },
  btnSecTxt:    { color: Colors.accent, fontWeight: '600', fontSize: 14 },
  label:        { fontSize: 11, color: Colors.accent, fontWeight: '700', letterSpacing: 1 },
  input:        { backgroundColor: Colors.inputBg, borderWidth: 1.5, borderColor: Colors.cardBorder, borderRadius: Radius.md, padding: 13, fontSize: 14, color: Colors.text },
  avatarPicker: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.inputBg, borderWidth: 2, borderColor: Colors.cardBorder, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
});
