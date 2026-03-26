import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radius } from '@/constants/theme';

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
}

export function Badge({ children, color = Colors.accent }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: color + '22' }]}>
      <Text style={[styles.text, { color }]}>{children as string}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 12, paddingVertical: 3, borderRadius: Radius.full },
  text:  { fontSize: 11, fontWeight: '700' },
});
