import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../lib/theme';

interface ButtonProps {
title: string;
onPress: () => void;
variant?: 'primary' | 'secondary' | 'danger' | 'outline';
disabled?: boolean;
size?: 'sm' | 'md' | 'lg';
}

export default function Button({
title,
onPress,
variant = 'primary',
disabled = false,
size = 'md',
}: ButtonProps) {
const getBackgroundColor = () => {
if (disabled) return COLORS.lightGray;
switch (variant) {
case 'primary':
return COLORS.primary;
case 'secondary':
return COLORS.primaryLight;
case 'danger':
return COLORS.error;
case 'outline':
return COLORS.white;
default:
return COLORS.primary;
}
};

const getTextColor = () => {
if (disabled) return COLORS.textLight;
return variant === 'outline' ? COLORS.primary : COLORS.white;
};

const getPadding = () => {
switch (size) {
case 'sm':
return { paddingVertical: SPACING.sm, paddingHorizontal: SPACING.md };
case 'lg':
return { paddingVertical: SPACING.lg, paddingHorizontal: SPACING.xl };
default:
return { paddingVertical: SPACING.md, paddingHorizontal: SPACING.lg };
}
};

return (
<TouchableOpacity
onPress={onPress}
disabled={disabled}
style={[
styles.button,
{
backgroundColor: getBackgroundColor(),
borderColor: variant === 'outline' ? COLORS.primary : 'transparent',
borderWidth: variant === 'outline' ? 2 : 0,
},
getPadding(),
SHADOWS.md,
]}
>
<Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
</TouchableOpacity>
);
}

const styles = StyleSheet.create({
button: {
borderRadius: BORDER_RADIUS.md,
alignItems: 'center',
justifyContent: 'center',
},
text: {
fontSize: 16,
fontWeight: '600',
},
});
