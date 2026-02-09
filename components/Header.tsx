import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../lib/theme';

interface HeaderProps {
title: string;
subtitle?: string;
onBackPress?: () => void;
rightAction?: React.ReactNode;
}

export default function Header({
title,
subtitle,
onBackPress,
rightAction,
}: HeaderProps) {
return (
<View style={styles.header}>
<View style={styles.content}>
{onBackPress && (
<TouchableOpacity onPress={onBackPress} style={styles.backButton}>
<Text style={styles.backText}>←</Text>
</TouchableOpacity>
)}
<View style={styles.titleContainer}>
<Text style={styles.title}>{title}</Text>
{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
</View>
</View>
{rightAction}
</View>
);
}

const styles = StyleSheet.create({
header: {
backgroundColor: COLORS.primary,
paddingHorizontal: SPACING.lg,
paddingVertical: SPACING.md,
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
},
content: {
flexDirection: 'row',
alignItems: 'center',
flex: 1,
},
backButton: {
marginRight: SPACING.md,
},
backText: {
fontSize: 24,
color: COLORS.white,
fontWeight: 'bold',
},
titleContainer: {
flex: 1,
},
title: {
fontSize: 22,
fontWeight: 'bold',
color: COLORS.white,
},
subtitle: {
fontSize: 12,
color: COLORS.primaryLighter,
marginTop: SPACING.xs,
},
});
