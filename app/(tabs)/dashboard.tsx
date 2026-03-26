import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { DEMO_BOOKINGS, Colors, Spacing, Radius } from '@/constants/theme';

export default function TherapistDashboard() {
  const { user } = useAuth();
  const bookings = DEMO_BOOKINGS;
  const pending   = bookings.filter(b => b.status === 'pending').length;
  const confirmed = bookings.filter(b => b.status === 'confirmed').length;
  const hour = new Date().getHours();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.greeting}>{hour < 12 ? 'Good morning' : 'Good afternoon'} ✨</Text>
        <Text style={styles.name}>{user?.nickname}</Text>
        <View style={{ marginTop: 8 }}>
          {user?.verified
            ? <Badge color={Colors.success}>☑️✅ Verified Therapist</Badge>
            : <Badge color={Colors.warning}>⏳ Verification Pending</Badge>
          }
        </View>
      </View>

      <View style={styles.body}>
        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { num: bookings.length, label: 'Total\nBookings',   color: Colors.primary },
            { num: confirmed,       label: 'Confirmed\nSessions', color: Colors.success },
            { num: pending,         label: 'Pending\nRequests',   color: Colors.warning },
          ].map(st => (
            <View key={st.label} style={styles.statCard}>
              <Text style={[styles.statNum, { color: st.color }]}>{st.num}</Text>
              <Text style={styles.statLabel}>{st.label}</Text>
            </View>
          ))}
        </View>

        {!user?.verified && (
          <View style={styles.verifyBanner}>
            <Text style={styles.verifyTitle}>⏳ Verification in Progress</Text>
            <Text style={styles.verifyBody}>Our team is reviewing your certificate. This typically takes 24–48 hours.</Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>UPCOMING SESSIONS</Text>
        {bookings.slice(0, 3).length === 0 ? (
          <Card style={{ alignItems: 'center', padding: 28 }}>
            <Text style={{ fontSize: 36, marginBottom: 10 }}>📅</Text>
            <Text style={styles.emptyTitle}>No bookings yet</Text>
            <Text style={styles.emptySub}>Client session requests will appear here.</Text>
          </Card>
        ) : bookings.slice(0, 3).map(b => (
          <Card key={b.id}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={styles.clientAvatar}><Text style={{ fontSize: 20 }}>👤</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.clientName}>{b.clientName}</Text>
                <Text style={styles.clientMeta}>{b.date} · {b.time}</Text>
              </View>
              <Badge color={b.status === 'confirmed' ? Colors.success : Colors.warning}>{b.status}</Badge>
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: Colors.bg },
  hero:         { backgroundColor: '#0D2B1A', padding: Spacing['2xl'], paddingTop: Spacing.xl },
  greeting:     { fontSize: 12, color: '#6EE7B7', fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 },
  name:         { fontFamily: 'Georgia', fontSize: 24, color: Colors.white, marginBottom: 4 },
  body:         { padding: Spacing.lg },
  statsRow:     { flexDirection: 'row', gap: 10, marginBottom: 18 },
  statCard:     { flex: 1, backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderRadius: 16, padding: 14, alignItems: 'center' },
  statNum:      { fontFamily: 'Georgia', fontSize: 26 },
  statLabel:    { fontSize: 9, color: Colors.textDim, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2, textAlign: 'center' },
  verifyBanner: { backgroundColor: 'rgba(245,158,11,0.1)', borderWidth: 1, borderColor: 'rgba(245,158,11,0.3)', borderRadius: Radius.md, padding: 14, marginBottom: 16 },
  verifyTitle:  { fontSize: 14, fontWeight: '700', color: '#FCD34D', marginBottom: 4 },
  verifyBody:   { fontSize: 13, color: Colors.textMuted, lineHeight: 20 },
  sectionTitle: { fontSize: 11, color: Colors.textDim, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 },
  emptyTitle:   { fontFamily: 'Georgia', fontSize: 16, color: Colors.text, marginBottom: 6 },
  emptySub:     { fontSize: 13, color: Colors.textMuted, textAlign: 'center' },
  clientAvatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.primary + '22', justifyContent: 'center', alignItems: 'center' },
  clientName:   { fontSize: 14, fontWeight: '700', color: Colors.text },
  clientMeta:   { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
});
