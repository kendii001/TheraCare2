import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { Colors, Radius, Shadows } from '@/constants/theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';

interface ButtonProps {
  onPress: () => void;
  children: React.ReactNode;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function Button({ onPress, children, variant = 'primary', loading, disabled, style }: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.base, styles[variant], (disabled || loading) && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading
        ? <ActivityIndicator size="small" color={Colors.white} />
        : <Text style={[styles.text, styles[`${variant}Text` as keyof typeof styles] as any]}>{children}</Text>
      }
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base:        { borderRadius: Radius.md, padding: 15, alignItems: 'center', width: '100%' },
  disabled:    { opacity: 0.5 },
  primary:     { backgroundColor: Colors.primary, ...Shadows.glow },
  secondary:   { borderWidth: 1.5, borderColor: Colors.primary, backgroundColor: 'transparent' },
  ghost:       { backgroundColor: 'transparent' },
  danger:      { borderWidth: 1.5, borderColor: Colors.danger, backgroundColor: 'transparent' },
  success:     { backgroundColor: Colors.success },
  text:          { fontSize: 15, fontWeight: '700' },
  primaryText:   { color: Colors.white },
  secondaryText: { color: Colors.accent },
  ghostText:     { color: Colors.accent, textDecorationLine: 'underline' },
  dangerText:    { color: Colors.danger },
  successText:   { color: Colors.white },
});
