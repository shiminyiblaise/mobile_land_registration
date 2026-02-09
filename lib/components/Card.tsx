import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../lib/theme';

interface CardProps {
children: React.ReactNode;
variant?: 'default' | 'elevated';
padding?: number;
}

export default function Card({
children,
variant = 'default',
padding = SPACING.lg,
}: CardProps) {
return (
<View
style={[
styles.card,
{
padding,
backgroundColor: COLORS.white,
},
variant === 'elevated' ? SHADOWS.lg : SHADOWS.md,
]}
>
{children}
</View>
);
}

const styles = StyleSheet.create({
card: {
borderRadius: BORDER_RADIUS.md,
marginVertical: SPACING.sm,
},
});
