import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Colors, Shadows } from '@/constants/theme';
import { USER_NAV, THERAPIST_NAV } from '@/constants/theme';
import { User } from '@/context/AuthContext';

interface Props {
  tab: string;
  onOpenMenu: () => void;
  user: User;
}

export function TopBar({ tab, onOpenMenu, user }: Props) {
  const navItems = user?.role === 'therapist' ? THERAPIST_NAV : USER_NAV;
  const current  = navItems.find(n => n.id === tab) || navItems[0];

  return (
    <View style={styles.bar}>
      {/* ☰ Hamburger */}
      <TouchableOpacity onPress={onOpenMenu} style={styles.hamburger} activeOpacity={0.8}>
        <View style={styles.line} />
        <View style={[styles.line, { width: 13, alignSelf: 'flex-start' }]} />
        <View style={styles.line} />
      </TouchableOpacity>

      {/* Title */}
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{current.icon} {current.label}</Text>
        <Text style={styles.desc}>{current.desc}</Text>
      </View>

      {/* Avatar */}
      <View style={styles.avatar}>
        {user?.avatar
          ? <Image source={{ uri: user.avatar }} style={styles.avatarImg} />
          : <Text style={{ fontSize: 16 }}>👤</Text>
        }
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: Colors.navBg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...Shadows.card,
  },
  hamburger: {
    backgroundColor: Colors.primary + '22',
    borderWidth: 1,
    borderColor: Colors.primary + '55',
    borderRadius: 12,
    width: 44, height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    padding: 10,
    flexShrink: 0,
  },
  line:       { width: 20, height: 2.5, backgroundColor: Colors.accent, borderRadius: 2 },
  title:      { fontFamily: 'monospace', fontSize: 18, color: Colors.text, lineHeight: 22 },
  desc:       { fontSize: 10, color: Colors.textDim, marginTop: 2 },
  avatar:     { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary + '33', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', flexShrink: 0 },
  avatarImg:  { width: '100%', height: '100%' },
});
