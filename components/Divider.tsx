import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../lib/theme';

interface DividerProps {
marginVertical?: number;
}

export default function Divider({ marginVertical = SPACING.md }: DividerProps) {
return <View style={[styles.divider, { marginVertical }]} />;
}

const styles = StyleSheet.create({
divider: {
height: 1,
backgroundColor: COLORS.border,
},
});
