import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { DEMO_THERAPISTS, Colors, Radius, Spacing } from '@/constants/theme';
import { Sheet } from '@/components/ui/Sheet';
import { Badge } from '@/components/ui/Badge';

export default function TherapistsScreen() {
  const [booking, setBooking] = useState<typeof DEMO_THERAPISTS[number] | null>(null);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }}>
      <View style={styles.privacyBanner}>
        <Text style={styles.privacyTxt}> Only your nickname is shared with therapists. All sessions are end-to-end encrypted.</Text>
      </View>

      {confirmed && (
        <View style={styles.confirmedBanner}>
          <Text style={styles.confirmedTxt}>✅ Booking confirmed with <Text style={{ fontWeight: '700' }}>{confirmed}</Text>! You'll receive a meeting link shortly.</Text>
        </View>
      )}

      {DEMO_THERAPISTS.map(t => (
        <View key={t.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.avatar}><Text style={{ fontSize: 26 }}>{t.emoji}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.therapistName}>{t.name}</Text>
              <Text style={styles.therapistSpec}>{t.spec[0]} · {t.spec[1]}</Text>
              <Text style={styles.therapistRating}>⭐ {t.rating} ({t.reviews} reviews)</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.rate}>{t.rate}</Text>
              <Text style={styles.rateSub}>/session</Text>
              <Text style={styles.avail}>{t.avail}</Text>
            </View>
          </View>

          <Text style={styles.bio}>{t.bio}</Text>

          <View style={styles.tags}>
            {t.spec.map(s => <Badge key={s}>{s}</Badge>)}
            <Badge>📹 Video Call</Badge>
            <Badge color={Colors.success}>🏅 {t.yearsExp}</Badge>
          </View>

          <TouchableOpacity style={styles.bookBtn} onPress={() => setBooking(t)}>
            <Text style={styles.bookBtnTxt}>Book Session via Paystack</Text>
          </TouchableOpacity>
        </View>
      ))}

      <Sheet visible={!!booking} onClose={() => setBooking(null)} title={`Book with ${booking?.name}`}>
        {booking && (
          <>
            <View style={styles.feeBox}>
              <Text style={styles.feeLabel}>Session fee</Text>
              <Text style={styles.feeAmount}>{booking.rate} <Text style={styles.feeAmountSub}>/session</Text></Text>
            </View>
            <Text style={styles.bookingNote}>
              You'll be securely redirected to Paystack. After payment, you'll receive a private encrypted video call link. Your identity stays protected.
            </Text>
            <TouchableOpacity style={styles.paystackBtn} onPress={() => { setConfirmed(booking.name); setBooking(null); }}>
              <Text style={styles.bookBtnTxt}>💳 Proceed to Paystack</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setBooking(null)}>
              <Text style={styles.cancelBtnTxt}>Cancel</Text>
            </TouchableOpacity>
          </>
        )}
      </Sheet>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:       { flex: 1, backgroundColor: Colors.bg },
  privacyBanner:   { backgroundColor: Colors.primary + '15', borderWidth: 1, borderColor: Colors.primary + '44', borderRadius: Radius.md, padding: 12, marginBottom: 16 },
  privacyTxt:      { fontSize: 13, color: Colors.accent, lineHeight: 20 },
  confirmedBanner: { backgroundColor: 'rgba(16,185,129,0.1)', borderWidth: 1, borderColor: 'rgba(16,185,129,0.3)', borderRadius: Radius.md, padding: 12, marginBottom: 16 },
  confirmedTxt:    { fontSize: 13, color: '#6EE7B7', lineHeight: 20 },
  card:            { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderRadius: 22, padding: 18, marginBottom: 14 },
  cardHeader:      { flexDirection: 'row', gap: 14, marginBottom: 12 },
  avatar:          { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  therapistName:   { fontFamily: 'monospace', fontSize: 17, color: Colors.text, marginBottom: 2 },
  therapistSpec:   { fontSize: 12, color: Colors.accent, fontWeight: '600', marginBottom: 4 },
  therapistRating: { fontSize: 12, color: Colors.textMuted },
  rate:            { fontSize: 14, fontWeight: '700', color: Colors.accent },
  rateSub:         { fontSize: 10, color: Colors.textDim },
  avail:           { fontSize: 10, color: Colors.success, fontWeight: '600', marginTop: 4 },
  bio:             { fontSize: 13, color: Colors.textMuted, lineHeight: 20, marginBottom: 12 },
  tags:            { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  bookBtn:         { backgroundColor: Colors.primary, borderRadius: Radius.md, padding: 14, alignItems: 'center' },
  bookBtnTxt:      { color: Colors.white, fontWeight: '700', fontSize: 15 },
  feeBox:          { backgroundColor: Colors.inputBg, borderRadius: Radius.md, padding: 16, marginBottom: 14 },
  feeLabel:        { fontSize: 12, color: Colors.textMuted, marginBottom: 4 },
  feeAmount:       { fontFamily: 'monospace', fontSize: 28, color: Colors.accent },
  feeAmountSub:    { fontSize: 14, color: Colors.textMuted },
  bookingNote:     { fontSize: 13, color: Colors.textMuted, lineHeight: 20, marginBottom: 18 },
  paystackBtn:     { backgroundColor: Colors.primary, borderRadius: Radius.md, padding: 14, alignItems: 'center', marginBottom: 10 },
  cancelBtn:       { borderWidth: 1.5, borderColor: Colors.primary, borderRadius: Radius.md, padding: 14, alignItems: 'center' },
  cancelBtnTxt:    { color: Colors.accent, fontWeight: '600', fontSize: 14 },
});
