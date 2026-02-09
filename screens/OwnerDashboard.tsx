import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { MOCK_LANDS, MOCK_OWNERS } from '../services/mockData';

interface OwnerDashboardProps {
navigation: any;
route: any;
}

export default function OwnerDashboard({ navigation, route }: OwnerDashboardProps) {
const user = route.params?.user;
const [activeTab, setActiveTab] = useState<'properties' | 'transfer' | 'history'>('properties');

const ownerProperties = MOCK_LANDS.filter(l => l.ownerId === user?.id);
const owner = MOCK_OWNERS.find(o => o.id === user?.id);

const handleLogout = () => {
navigation.reset({
index: 0,
routes: [{ name: 'Home' }],
});
};

return (
<SafeAreaView style={styles.container}>
<Header
title="My Properties"
subtitle={user?.name || 'Land Owner'}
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
{(['properties', 'transfer', 'history'] as const).map((tab) => (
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
{activeTab === 'properties' && (
<>
<Card>
<Text style={styles.sectionTitle}>My Profile</Text>
<View style={styles.profileRow}>
<Text style={styles.label}>Name:</Text>
<Text style={styles.value}>{owner?.name}</Text>
</View>
<View style={styles.profileRow}>
<Text style={styles.label}>Email:</Text>
<Text style={styles.value}>{owner?.email}</Text>
</View>
<View style={styles.profileRow}>
<Text style={styles.label}>Phone:</Text>
<Text style={styles.value}>{owner?.phone}</Text>
</View>
<View style={styles.profileRow}>
<Text style={styles.label}>Properties:</Text>
<Text style={styles.value}>{ownerProperties.length}</Text>
</View>
</Card>

<Card>
<Text style={styles.sectionTitle}>My Properties ({ownerProperties.length})</Text>
{ownerProperties.map((land) => (
<TouchableOpacity
key={land.id}
onPress={() => navigation.navigate('PropertyDetails', { property: land })}
style={styles.propertyItem}
>
<View style={styles.propertyHeader}>
<View style={{ flex: 1 }}>
<Text style={styles.propertyId}>{land.id}</Text>
<Text style={styles.propertyLocation}>{land.location}</Text>
</View>
<StatusBadge status={land.status === 'Registered' ? 'Registered' : 'Pending Verification'} />
</View>
<View style={styles.propertyDetails}>
<Text style={styles.propertyMeta}>Area: {land.area} {land.areaUnit}</Text>
<Text style={styles.propertyMeta}>Registered: {land.registrationDate}</Text>
</View>
</TouchableOpacity>
))}
</Card>
</>
)}

{activeTab === 'transfer' && (
<Card>
<Text style={styles.sectionTitle}>Transfer Property</Text>
<Text style={styles.description}>
Initiate ownership transfer for one of your properties
</Text>
<Button
title="Start Transfer"
onPress={() => navigation.navigate('TransferOwnership')}
size="md"
/>
</Card>
)}

{activeTab === 'history' && (
<Card>
<Text style={styles.sectionTitle}>Transaction History</Text>
<Text style={styles.description}>
View all transactions related to your properties
</Text>
<Button
title="View History"
onPress={() => navigation.navigate('TransactionHistory')}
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
fontSize: 13,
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
sectionTitle: {
fontSize: 16,
fontWeight: '700',
color: COLORS.textPrimary,
marginBottom: SPACING.md,
},
profileRow: {
flexDirection: 'row',
justifyContent: 'space-between',
paddingVertical: SPACING.md,
borderBottomWidth: 1,
borderBottomColor: COLORS.border,
},
label: {
fontSize: 14,
color: COLORS.textSecondary,
fontWeight: '500',
},
value: {
fontSize: 14,
color: COLORS.textPrimary,
fontWeight: '600',
},
propertyItem: {
paddingVertical: SPACING.md,
borderBottomWidth: 1,
borderBottomColor: COLORS.border,
},
propertyHeader: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'flex-start',
marginBottom: SPACING.sm,
},
propertyId: {
fontSize: 14,
fontWeight: '700',
color: COLORS.primary,
},
propertyLocation: {
fontSize: 12,
color: COLORS.textSecondary,
marginTop: SPACING.xs,
},
propertyDetails: {
marginTop: SPACING.sm,
},
propertyMeta: {
fontSize: 12,
color: COLORS.textLight,
marginVertical: SPACING.xs,
},
description: {
fontSize: 14,
color: COLORS.textSecondary,
marginBottom: SPACING.lg,
},
});
