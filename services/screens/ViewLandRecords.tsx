import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Input from '../components/Input';
import StatusBadge from '../components/StatusBadge';
import { MOCK_LANDS } from '../services/mockData';

interface ViewLandRecordsProps {
navigation: any;
}

export default function ViewLandRecords({ navigation }: ViewLandRecordsProps) {
const [searchQuery, setSearchQuery] = useState('');
const [currentPage, setCurrentPage] = useState(0);
const itemsPerPage = 5;

const filteredLands = MOCK_LANDS.filter(land =>
land.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
land.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
land.location.toLowerCase().includes(searchQuery.toLowerCase())
);

const paginatedLands = filteredLands.slice(
currentPage * itemsPerPage,
(currentPage + 1) * itemsPerPage
);

const totalPages = Math.ceil(filteredLands.length / itemsPerPage);

return (
<SafeAreaView style={styles.container}>
<Header
title="Land Records"
subtitle="View and search all registered properties"
onBackPress={() => navigation.goBack()}
/>

<ScrollView style={styles.content}>
<Card>
<Text style={styles.sectionTitle}>Search Records</Text>
<Input
placeholder="Search by Land ID, Owner Name, or Location"
value={searchQuery}
onChangeText={setSearchQuery}
/>
</Card>

<Card>
<Text style={styles.sectionTitle}>Results ({filteredLands.length})</Text>

{paginatedLands.map((land) => (
<TouchableOpacity key={land.id} style={styles.recordRow}>
<View style={styles.recordHeader}>
<View style={{ flex: 1 }}>
<Text style={styles.recordId}>{land.id}</Text>
<Text style={styles.recordOwner}>{land.ownerName}</Text>
<Text style={styles.recordLocation}>{land.location}</Text>
</View>
<StatusBadge status={land.status} />
</View>

<View style={styles.recordMeta}>
<Text style={styles.metaItem}>Area: {land.area} {land.areaUnit}</Text>
<Text style={styles.metaItem}>Reg: {land.registrationDate}</Text>
</View>
</TouchableOpacity>
))}

{paginatedLands.length === 0 && (
<Text style={styles.noResults}>No records found</Text>
)}

{totalPages > 1 && (
<View style={styles.pagination}>
<TouchableOpacity
onPress={() => setCurrentPage(Math.max(0, currentPage - 1))}
disabled={currentPage === 0}
style={[styles.pageButton, currentPage === 0 && styles.pageButtonDisabled]}
>
<Text style={styles.pageButtonText}>← Prev</Text>
</TouchableOpacity>

<Text style={styles.pageInfo}>
Page {currentPage + 1} of {totalPages}
</Text>

<TouchableOpacity
onPress={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
disabled={currentPage === totalPages - 1}
style={[styles.pageButton, currentPage === totalPages - 1 && styles.pageButtonDisabled]}
>
<Text style={styles.pageButtonText}>Next →</Text>
</TouchableOpacity>
</View>
)}
</Card>
</ScrollView>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: COLORS.lightGray,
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
recordRow: {
paddingVertical: SPACING.md,
borderBottomWidth: 1,
borderBottomColor: COLORS.border,
},
recordHeader: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'flex-start',
marginBottom: SPACING.sm,
},
recordId: {
fontSize: 14,
fontWeight: '700',
color: COLORS.primary,
},
recordOwner: {
fontSize: 12,
color: COLORS.textPrimary,
marginTop: SPACING.xs,
fontWeight: '500',
},
recordLocation: {
fontSize: 11,
color: COLORS.textSecondary,
marginTop: SPACING.xs,
},
recordMeta: {
flexDirection: 'row',
justifyContent: 'space-between',
},
metaItem: {
fontSize: 11,
color: COLORS.textLight,
},
noResults: {
textAlign: 'center',
color: COLORS.textLight,
paddingVertical: SPACING.lg,
fontSize: 14,
},
pagination: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginTop: SPACING.lg,
paddingTop: SPACING.lg,
borderTopWidth: 1,
borderTopColor: COLORS.border,
},
pageButton: {
paddingHorizontal: SPACING.md,
paddingVertical: SPACING.sm,
borderRadius: 6,
backgroundColor: COLORS.primary,
},
pageButtonDisabled: {
backgroundColor: COLORS.lightGray,
},
pageButtonText: {
color: COLORS.white,
fontWeight: '600',
fontSize: 12,
},
pageInfo: {
fontSize: 12,
color: COLORS.textSecondary,
fontWeight: '500',
},
});

