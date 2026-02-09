import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Linking } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../lib/theme';
import { SOCIAL_MEDIA } from '../services/mockData';

interface SocialLinksProps {
variant?: 'horizontal' | 'vertical';
size?: 'sm' | 'md' | 'lg';
showLabels?: boolean;
}

export default function SocialLinks({
variant = 'horizontal',
size = 'md',
showLabels = false,
}: SocialLinksProps) {
const iconSize = size === 'sm' ? 20 : size === 'md' ? 28 : 36;

const handlePress = (url: string) => {
Linking.openURL(url).catch(() => {
console.log('Could not open URL:', url);
});
};

const socialArray = Object.entries(SOCIAL_MEDIA).map(([key, value]) => ({
...value,
}));

return (
<View style={[
styles.container,
variant === 'vertical' ? styles.vertical : styles.horizontal,
]}>
{socialArray.map((social) => (
<TouchableOpacity
key={social.name}
style={[
styles.iconContainer,
{ backgroundColor: social.color + '15' },
]}
onPress={() => handlePress(social.url)}
activeOpacity={0.7}
>
<MaterialCommunityIcons
name={social.icon}
size={iconSize}
color={social.color}
/>
{showLabels && (
<Text style={[styles.label, { fontSize: size === 'sm' ? 10 : 12 }]}>
{social.name}
</Text>
)}
</TouchableOpacity>
))}
</View>
);
}

const styles = StyleSheet.create({
container: {
alignItems: 'center',
justifyContent: 'center',
},
horizontal: {
flexDirection: 'row',
gap: SPACING.md,
paddingVertical: SPACING.md,
},
vertical: {
flexDirection: 'column',
gap: SPACING.lg,
paddingVertical: SPACING.lg,
},
iconContainer: {
width: 50,
height: 50,
borderRadius: 25,
justifyContent: 'center',
alignItems: 'center',
},
label: {
marginTop: SPACING.xs,
textAlign: 'center',
color: COLORS.textSecondary,
},
});
