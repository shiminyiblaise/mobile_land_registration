import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../lib/theme';

interface StatusBadgeProps {
status: 'Registered' | 'Pending Verification' | 'Completed' | 'Pending' | 'Active';
}

export default function StatusBadge({ status }: StatusBadgeProps) {
const getColors = () => {
switch (status) {
case 'Registered':
case 'Completed':
case 'Active':
return { bg: '#D1FAE5', text: '#065F46' };
case 'Pending Verification':
case 'Pending':
return { bg: '#FEF3C7', text: '#92400E' };
default:
return { bg: COLORS.lightGray, text: COLORS.textSecondary };
}
};

const colors = getColors();

return (
<View style={[styles.badge, { backgroundColor: colors.bg }]}>
<Text style={[styles.text, { color: colors.text }]}>{status}</Text>
</View>
);
}

const styles = StyleSheet.create({
badge: {
paddingHorizontal: SPACING.md,
paddingVertical: SPACING.xs,
borderRadius: BORDER_RADIUS.sm,
alignSelf: 'flex-start',
},
text: {
fontSize: 12,
fontWeight: '600',
},
});
