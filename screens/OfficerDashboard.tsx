import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { MOCK_LANDS } from '../services/mockData';

interface OfficerDashboardProps {
navigation: any;
route: any;
}

export default function OfficerDashboard({ navigation, route }: OfficerDashboardProps) {
const user = route.params?.user;
const [activeTab, setActiveTab] = useState<'dashboard' | 'register' | 'verify' | 'transfer'>('dashboard');

const pendingLands = MOCK_LANDS.filter(l => l.status === 'Pending Verification');

const handleLogout = () => {
navigation.reset({
index: 0,
routes: [{ name: 'Home' }],
});
};

return (
<SafeAreaView style={styles.container}>
<Header
title="Land Officer"
subtitle={user?.name || 'John Smith'}
rightAction={
<Button title="Logout" onPress={handleLogout} variant="secondary" size="sm" />
}
/>

{/* Quick Navigation */}
<View style={styles.quickNavContainer}>
<TouchableOpacity
style={styles.quickNavBtn}
onPress={() => navigation.navigate('Payment')}
>
<Text style={styles.quickNavIcon}>💳</Text>
<Text style={styles.quickNavText}>Payments</Text>
</TouchableOpacity>
</View>

<View style={styles.tabContainer}>
{(['dashboard', 'register', 'verify', 'transfer'] as const).map((tab) => (
<TouchableOpacity
key={tab}
style={[styles.tab, activeTab === tab && styles.activeTab]}
onPress={() => setActiveTab(tab)}
>
<Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
{tab.charAt(0).toUpperCase() + tab.slice(1)}
</Text>
</TouchableOpacity>
))}
</View>

<ScrollView style={styles.content}>
{activeTab === 'dashboard' && (
<>
<View style={styles.welcomeCard}>
<Card>
<Text style={styles.welcomeTitle}>Welcome, {user?.name}!</Text>
<Text style={styles.welcomeSubtitle}>District: {user?.district}</Text>
</Card>
</View>

<Card>
<Text style={styles.sectionTitle}>Pending Verifications</Text>
{pendingLands.length > 0 ? (
pendingLands.map((land) => (
<View key={land.id} style={styles.verificationItem}>
<View>
<Text style={styles.landId}>{land.id}</Text>
<Text style={styles.landOwner}>{land.ownerName}</Text>
<Text style={styles.landLocation}>{land.location}</Text>
</View>
<Button
title="Review"
onPress={() => navigation.navigate('VerifyOwnership')}
size="sm"
/>
</View>
))
) : (
<Text style={styles.noData}>No pending verifications</Text>
)}
</Card>

<Card>
<Text style={styles.sectionTitle}>Quick Actions</Text>
<Button
title="Register New Land"
onPress={() => setActiveTab('register')}
size="md"
/>
<View style={{ marginVertical: SPACING.sm }} />
<Button
title="Verify Ownership"
onPress={() => setActiveTab('verify')}
size="md"
/>
</Card>
</>
)}

{activeTab === 'register' && (
<Card>
<Text style={styles.formTitle}>Register New Land Property</Text>
<Text style={styles.formNote}>This would open the full registration form</Text>
<Button
title="Go to Registration"
onPress={() => navigation.navigate('RegisterLand')}
size="md"
/>
</Card>
)}

{activeTab === 'verify' && (
<Card>
<Text style={styles.formTitle}>Verify Land Ownership</Text>
<Text style={styles.formNote}>Search and verify property ownership details</Text>
<Button
title="Start Verification"
onPress={() => navigation.navigate('VerifyOwnership')}
size="md"
/>
</Card>
)}

{activeTab === 'transfer' && (
<Card>
<Text style={styles.formTitle}>Transfer Ownership</Text>
<Text style={styles.formNote}>Process ownership transfer requests</Text>
<Button
title="Process Transfer"
onPress={() => navigation.navigate('TransferOwnership')}
size="md"
/>
</Card>
)}
</ScrollView>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: COLORS.lightGray,
},
quickNavContainer: {
paddingHorizontal: SPACING.lg,
paddingVertical: SPACING.md,
backgroundColor: COLORS.primaryLighter,
},
quickNavBtn: {
paddingVertical: SPACING.md,
paddingHorizontal: SPACING.lg,
backgroundColor: COLORS.white,
borderRadius: 8,
alignItems: 'center',
justifyContent: 'center',
},
quickNavIcon: {
fontSize: 24,
marginBottom: SPACING.xs,
},
quickNavText: {
fontSize: 12,
fontWeight: '600',
color: COLORS.primary,
},
tabContainer: {
flexDirection: 'row',
backgroundColor: COLORS.white,
borderBottomWidth: 1,
borderBottomColor: COLORS.border,
},
tab: {
flex: 1,
paddingVertical: SPACING.md,
alignItems: 'center',
},
activeTab: {
borderBottomWidth: 3,
borderBottomColor: COLORS.primary,
},
tabText: {
fontSize: 12,
fontWeight: '500',
color: COLORS.textSecondary,
},
activeTabText: {
color: COLORS.primary,
fontWeight: '700',
},
content: {
padding: SPACING.lg,
},
welcomeCard: {
marginBottom: SPACING.lg,
},
welcomeTitle: {
fontSize: 20,
fontWeight: '700',
color: COLORS.primary,
},
welcomeSubtitle: {
fontSize: 14,
color: COLORS.textSecondary,
marginTop: SPACING.sm,
},
sectionTitle: {
fontSize: 16,
fontWeight: '700',
color: COLORS.textPrimary,
marginBottom: SPACING.md,
},
formTitle: {
fontSize: 18,
fontWeight: '700',
color: COLORS.primary,
marginBottom: SPACING.md,
},
formNote: {
fontSize: 13,
color: COLORS.textSecondary,
marginBottom: SPACING.lg,
},
verificationItem: {
paddingVertical: SPACING.md,
borderBottomWidth: 1,
borderBottomColor: COLORS.border,
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
},
landId: {
fontSize: 14,
fontWeight: '700',
color: COLORS.primary,
},
landOwner: {
fontSize: 13,
color: COLORS.textPrimary,
marginTop: SPACING.xs,
},
landLocation: {
fontSize: 12,
color: COLORS.textSecondary,
marginTop: SPACING.xs,
},
noData: {
fontSize: 14,
color: COLORS.textLight,
textAlign: 'center',
paddingVertical: SPACING.lg,
},
});
