import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../lib/theme';

interface DataRowProps {
label: string;
value: string;
}

export default function DataRow({ label, value }: DataRowProps) {
return (
<View style={styles.container}>
<Text style={styles.label}>{label}</Text>
<Text style={styles.value}>{value}</Text>
</View>
);
}

const styles = StyleSheet.create({
container: {
marginVertical: SPACING.sm,
},
label: {
fontSize: 12,
color: COLORS.textSecondary,
fontWeight: '500',
marginBottom: SPACING.xs,
},
value: {
fontSize: 16,
color: COLORS.textPrimary,
fontWeight: '600',
},
});
