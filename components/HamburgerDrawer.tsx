import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { Colors, Spacing, Shadows } from '@/constants/theme';
import { USER_NAV, THERAPIST_NAV } from '@/constants/theme';
import { User } from '@/context/AuthContext';

interface Props {
  active: string;
  onNav: (tab: string) => void;
  user: User;
  onClose: () => void;
}

export function HamburgerDrawer({ active, onNav, user, onClose }: Props) {
  const navItems = user?.role === 'therapist' ? THERAPIST_NAV : USER_NAV;

  return (
    <View style={styles.container}>
      {/* Backdrop */}
      <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />

      {/* Drawer */}
      <View style={styles.drawer}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarCircle}>
            {user?.avatar
              ? <Image source={{ uri: user.avatar }} style={styles.avatarImg} />
              : <Text style={{ fontSize: 22 }}>🧠</Text>
            }
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{user?.nickname}</Text>
            <Text style={styles.role}>{user?.role === 'therapist' ? '🩺 Therapist' : '💜 Member'}</Text>
            <Text style={styles.age}>Age {user?.ageBracket}</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={{ color: Colors.textMuted, fontSize: 16 }}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Nav Items */}
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          {navItems.map(item => {
            const isActive = active === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.navItem, isActive && styles.navItemActive]}
                onPress={() => { onNav(item.id); onClose(); }}
                activeOpacity={0.7}
              >
                {isActive && <View style={styles.activeLine} />}
                <Text style={styles.navIcon}>{item.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.navLabel, isActive && { color: Colors.accent }]}>{item.label}</Text>
                  <Text style={styles.navDesc}>{item.desc}</Text>
                </View>
                {isActive && <View style={styles.activeDot} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>TheraCare v1.0 · Your safe space 💜</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:     { position: 'absolute', inset: 0, zIndex: 200, flexDirection: 'row' } as any,
  backdrop:      { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)' },
  drawer: {
    width: 286,
    backgroundColor: Colors.surface,
    borderRightWidth: 1,
    borderRightColor: Colors.cardBorder,
    ...Shadows.card,
    flexDirection: 'column',
  },
  header: {
    backgroundColor: '#1A0533',
    padding: Spacing['2xl'],
    paddingTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarCircle: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: Colors.primary,
    justifyContent: 'center', alignItems: 'center',
    overflow: 'hidden', flexShrink: 0,
    ...Shadows.glow,
  },
  avatarImg:      { width: '100%', height: '100%' },
  name:           { fontSize: 16, fontFamily: 'monospace', color: Colors.white },
  role:           { fontSize: 11, color: Colors.accent, fontWeight: '700', marginTop: 2 },
  age:            { fontSize: 11, color: Colors.textMuted, marginTop: 1 },
  closeBtn:       { width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.08)', justifyContent: 'center', alignItems: 'center' },
  navItem:        { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, paddingHorizontal: 22, borderLeftWidth: 3, borderLeftColor: 'transparent' },
  navItemActive:  { backgroundColor: Colors.primary + '22', borderLeftColor: Colors.accent },
  activeLine:     { position: 'absolute', left: 0, width: 3, height: 22, borderRadius: 2, backgroundColor: Colors.accent },
  navIcon:        { fontSize: 22, width: 30, textAlign: 'center' },
  navLabel:       { fontSize: 14, fontWeight: '700', color: Colors.text },
  navDesc:        { fontSize: 11, color: Colors.textDim, marginTop: 1 },
  activeDot:      { width: 7, height: 7, borderRadius: 4, backgroundColor: Colors.accent },
  footer:         { padding: 16, borderTopWidth: 1, borderTopColor: Colors.cardBorder },
  footerText:     { fontSize: 11, color: Colors.textDim, textAlign: 'center' },
});
