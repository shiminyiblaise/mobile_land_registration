import React from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../lib/theme';

interface InputProps {
label?: string;
placeholder: string;
value: string;
onChangeText: (text: string) => void;
secureTextEntry?: boolean;
editable?: boolean;
keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
multiline?: boolean;
numberOfLines?: number;
error?: string;
}

export default function Input({
label,
placeholder,
value,
onChangeText,
secureTextEntry = false,
editable = true,
keyboardType = 'default',
multiline = false,
numberOfLines = 1,
error,
}: InputProps) {
return (
<View style={styles.container}>
{label && <Text style={styles.label}>{label}</Text>}
<TextInput
style={[
styles.input,
error && styles.inputError,
!editable && styles.inputDisabled,
]}
placeholder={placeholder}
placeholderTextColor={COLORS.textLight}
value={value}
onChangeText={onChangeText}
secureTextEntry={secureTextEntry}
editable={editable}
keyboardType={keyboardType}
multiline={multiline}
numberOfLines={numberOfLines}
/>
{error && <Text style={styles.error}>{error}</Text>}
</View>
);
}

const styles = StyleSheet.create({
container: {
marginVertical: SPACING.sm,
},
label: {
fontSize: 14,
fontWeight: '600',
color: COLORS.textPrimary,
marginBottom: SPACING.xs,
},
input: {
borderWidth: 1,
borderColor: COLORS.border,
borderRadius: BORDER_RADIUS.md,
paddingHorizontal: SPACING.md,
paddingVertical: SPACING.md,
fontSize: 14,
color: COLORS.textPrimary,
backgroundColor: COLORS.white,
},
inputError: {
borderColor: COLORS.error,
},
inputDisabled: {
backgroundColor: COLORS.lightGray,
color: COLORS.textLight,
},
error: {
fontSize: 12,
color: COLORS.error,
marginTop: SPACING.xs,
},
});
