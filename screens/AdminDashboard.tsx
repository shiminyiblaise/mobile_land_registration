import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { MOCK_LANDS, MOCK_AUDIT_LOGS } from '../services/mockData';

interface AdminDashboardProps {
navigation: any;
route: any;
}

export default function AdminDashboard({ navigation, route }: AdminDashboardProps) {
const user = route.params?.user;
const [activeTab, setActiveTab] = useState<'overview' | 'lands' | 'audit'>('overview');

const totalLands = MOCK_LANDS.length;
const registeredLands = MOCK_LANDS.filter(l => l.status === 'Registered').length;
const pendingLands = MOCK_LANDS.filter(l => l.status === 'Pending Verification').length;

const handleLogout = () => {
navigation.reset({
index: 0,
routes: [{ name: 'Home' }],
});
};

return (
<SafeAreaView style={styles.container}>
<Header
title="Administrator"
subtitle={user?.name || 'Admin Officer'}
rightAction={
<Button title="Logout" onPress={handleLogout} variant="secondary" size="sm" />
}
/>

{/* Quick Navigation Menu */}
<View style={styles.quickNavContainer}>
<TouchableOpacity
style={styles.quickNavBtn}
onPress={() => navigation.navigate('Payment')}
>
<Text style={styles.quickNavIcon}>💳</Text>
<Text style={styles.quickNavText}>Payments</Text>
</TouchableOpacity>
<TouchableOpacity
style={styles.quickNavBtn}
onPress={() => navigation.navigate('AdsDashboard')}
>
<Text style={styles.quickNavIcon}>📢</Text>
<Text style={styles.quickNavText}>Ads</Text>
</TouchableOpacity>
</View>

<View style={styles.tabContainer}>
{(['overview', 'lands', 'audit'] as const).map((tab) => (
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
{activeTab === 'overview' && (
<>
<View style={styles.statsContainer}>
<Card>
<Text style={styles.statLabel}>Total Properties</Text>
<Text style={styles.statValue}>{totalLands}</Text>
</Card>
<Card>
<Text style={styles.statLabel}>Registered</Text>
<Text style={styles.statValue}>{registeredLands}</Text>
</Card>
<Card>
<Text style={styles.statLabel}>Pending</Text>
<Text style={styles.statValue}>{pendingLands}</Text>
</Card>
</View>

<Card>
<Text style={styles.sectionTitle}>System Statistics</Text>
<View style={styles.statRow}>
<Text style={styles.statName}>Total Owners</Text>
<Text style={styles.statCount}>3</Text>
</View>
<View style={styles.statRow}>
<Text style={styles.statName}>Active Transactions</Text>
<Text style={styles.statCount}>12</Text>
</View>
<View style={styles.statRow}>
<Text style={styles.statName}>Audit Logs</Text>
<Text style={styles.statCount}>{MOCK_AUDIT_LOGS.length}</Text>
</View>
</Card>
</>
)}

{activeTab === 'lands' && (
<View>
{MOCK_LANDS.map((land) => (
<Card key={land.id}>
<View style={styles.landHeader}>
<View style={{ flex: 1 }}>
<Text style={styles.landId}>{land.id}</Text>
<Text style={styles.landLocation}>{land.location}</Text>
</View>
<StatusBadge status={land.status === 'Registered' ? 'Registered' : 'Pending Verification'} />
</View>
</Card>
))}
</View>
)}

{activeTab === 'audit' && (
<View>
{MOCK_AUDIT_LOGS.map((log) => (
<Card key={log.id}>
<Text style={styles.auditAction}>{log.action}</Text>
<Text style={styles.auditUser}>{log.user}</Text>
<Text style={styles.auditTime}>{log.timestamp}</Text>
</Card>
))}
</View>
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
flexDirection: 'row',
paddingHorizontal: SPACING.lg,
paddingVertical: SPACING.md,
gap: SPACING.md,
backgroundColor: COLORS.primaryLighter,
},
quickNavBtn: {
flex: 1,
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
fontSize: 14,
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
statsContainer: {
flexDirection: 'row',
justifyContent: 'space-between',
marginBottom: SPACING.lg,
},
statLabel: {
fontSize: 12,
color: COLORS.textSecondary,
fontWeight: '500',
},
statValue: {
fontSize: 28,
fontWeight: 'bold',
color: COLORS.primary,
marginTop: SPACING.sm,
},
sectionTitle: {
fontSize: 16,
fontWeight: '700',
color: COLORS.textPrimary,
marginBottom: SPACING.md,
},
statRow: {
flexDirection: 'row',
justifyContent: 'space-between',
paddingVertical: SPACING.md,
borderBottomWidth: 1,
borderBottomColor: COLORS.border,
},
statName: {
fontSize: 14,
color: COLORS.textSecondary,
},
statCount: {
fontSize: 14,
fontWeight: '700',
color: COLORS.primary,
},
landHeader: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'flex-start',
},
landId: {
fontSize: 14,
fontWeight: '700',
color: COLORS.primary,
},
landLocation: {
fontSize: 12,
color: COLORS.textSecondary,
marginTop: SPACING.xs,
},
auditAction: {
fontSize: 14,
fontWeight: '700',
color: COLORS.textPrimary,
},
auditUser: {
fontSize: 12,
color: COLORS.textSecondary,
marginTop: SPACING.xs,
},
auditTime: {
fontSize: 11,
color: COLORS.textLight,
marginTop: SPACING.xs,
},
});
