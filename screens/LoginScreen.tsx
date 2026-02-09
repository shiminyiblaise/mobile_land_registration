import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, BORDER_RADIUS } from '../lib/theme';
import Input from '../components/Input';
import Button from '../components/Button';
import { MOCK_USERS } from '../services/mockData';

interface LoginScreenProps {
navigation: any;
}

export default function LoginScreen({ navigation }: LoginScreenProps) {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [selectedRole, setSelectedRole] = useState<'admin' | 'officer' | 'owner'>('owner');
const [error, setError] = useState('');

const handleLogin = () => {
setError('');

if (!email || !password) {
setError('Please fill in all fields');
return;
}

// Mock authentication
const user = MOCK_USERS[selectedRole];

if (selectedRole === 'admin') {
navigation.reset({
index: 0,
routes: [{ name: 'AdminDashboard', params: { user } }],
});
} else if (selectedRole === 'officer') {
navigation.reset({
index: 0,
routes: [{ name: 'OfficerDashboard', params: { user } }],
});
} else {
navigation.reset({
index: 0,
routes: [{ name: 'OwnerDashboard', params: { user } }],
});
}
};

return (
<SafeAreaView style={styles.container}>
<ScrollView contentContainerStyle={styles.scroll}>
<View style={styles.header}>
<View style={styles.logoContainer}>
<Text style={styles.logo}>🏛️</Text>
</View>
<Text style={styles.title}>Land Registry System</Text>
<Text style={styles.subtitle}>Secure Digital Land Ownership Verification</Text>
</View>

<View style={styles.form}>
<Text style={styles.label}>Select Your Role</Text>
<View style={styles.roleContainer}>
{(['admin', 'officer', 'owner'] as const).map((role) => (
<Button
key={role}
title={role.charAt(0).toUpperCase() + role.slice(1)}
onPress={() => setSelectedRole(role)}
variant={selectedRole === role ? 'primary' : 'outline'}
size="sm"
/>
))}
</View>

<Input
label="Email"
placeholder="Enter your email"
value={email}
onChangeText={setEmail}
keyboardType="email-address"
/>

<Input
label="Password"
placeholder="Enter your password"
value={password}
onChangeText={setPassword}
secureTextEntry
/>

{error && <Text style={styles.errorText}>{error}</Text>}

<Button title="Login" onPress={handleLogin} size="lg" />

<View style={styles.demoInfo}>
<Text style={styles.demoLabel}>Demo Credentials:</Text>
<Text style={styles.demoText}>Email: {MOCK_USERS[selectedRole].email}</Text>
<Text style={styles.demoText}>Password: (any password)</Text>
</View>
</View>
</ScrollView>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: COLORS.white,
},
scroll: {
padding: SPACING.lg,
},
header: {
alignItems: 'center',
marginBottom: SPACING.xl,
marginTop: SPACING.xl,
},
logoContainer: {
marginBottom: SPACING.md,
},
logo: {
fontSize: 60,
},
title: {
fontSize: 28,
fontWeight: 'bold',
color: COLORS.primary,
textAlign: 'center',
},
subtitle: {
fontSize: 14,
color: COLORS.textSecondary,
textAlign: 'center',
marginTop: SPACING.sm,
},
form: {
marginBottom: SPACING.xl,
},
label: {
fontSize: 16,
fontWeight: '600',
color: COLORS.textPrimary,
marginBottom: SPACING.md,
},
roleContainer: {
flexDirection: 'row',
justifyContent: 'space-between',
marginBottom: SPACING.lg,
gap: SPACING.sm,
},
errorText: {
color: COLORS.error,
fontSize: 14,
marginBottom: SPACING.md,
fontWeight: '500',
},
demoInfo: {
backgroundColor: COLORS.primaryLighter,
padding: SPACING.md,
borderRadius: BORDER_RADIUS.md,
marginTop: SPACING.xl,
},
demoLabel: {
fontSize: 12,
fontWeight: '700',
color: COLORS.primary,
marginBottom: SPACING.xs,
},
demoText: {
fontSize: 12,
color: COLORS.primary,
marginBottom: SPACING.xs,
},
});
