import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import DataRow from '../components/DataRow';
import { MOCK_LANDS } from '../services/mockData';

interface VerifyOwnershipProps {
navigation: any;
}

export default function VerifyOwnership({ navigation }: VerifyOwnershipProps) {
const [searchId, setSearchId] = useState('');
const [searchResults, setSearchResults] = useState<typeof MOCK_LANDS[0] | null>(null);
const [verificationStatus, setVerificationStatus] = useState<'pending' | 'verified' | null>(null);

const handleSearch = () => {
if (!searchId) {
alert('Please enter a Land ID or Owner ID');
return;
}

const result = MOCK_LANDS.find(
land => land.id.toUpperCase() === searchId.toUpperCase() || 
land.ownerId === searchId
);

setSearchResults(result || null);
setVerificationStatus(null);
};

const handleVerify = () => {
setVerificationStatus('verified');
};

return (
<SafeAreaView style={styles.container}>
<Header
title="Verify Ownership"
subtitle="Search and verify land ownership"
onBackPress={() => navigation.goBack()}
/>

<ScrollView style={styles.content}>
<Card>
<Text style={styles.sectionTitle}>Search Land Property</Text>

<Input
label="Land ID or Owner ID"
placeholder="e.g., LAND001 or owner001"
value={searchId}
onChangeText={setSearchId}
/>

<Button title="Search" onPress={handleSearch} size="md" />
</Card>

{searchResults && (
<Card>
<Text style={styles.sectionTitle}>Property Details</Text>

<View style={styles.statusRow}>
<Text style={styles.label}>Status:</Text>
<StatusBadge status={searchResults.status} />
</View>

<DataRow label="Land ID" value={searchResults.id} />
<DataRow label="Owner Name" value={searchResults.ownerName} />
<DataRow label="Location" value={searchResults.location} />
<DataRow label="Area" value={`${searchResults.area} ${searchResults.areaUnit}`} />
<DataRow label="Registration Date" value={searchResults.registrationDate} />

<View style={styles.documentsSection}>
<Text style={styles.subsectionTitle}>Documents on File</Text>
{searchResults.documents.map((doc, idx) => (
<Text key={idx} style={styles.documentItem}>• {doc}</Text>
))}
</View>

{verificationStatus === 'verified' && (
<View style={styles.verifiedBanner}>
<Text style={styles.verifiedText}>✓ Ownership Verified</Text>
</View>
)}

{!verificationStatus && (
<Button title="Verify Ownership" onPress={handleVerify} size="md" />
)}
</Card>
)}

{!searchResults && searchId && (
<Card>
<Text style={styles.noResultsText}>No property found with ID: {searchId}</Text>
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
content: {
padding: SPACING.lg,
},
sectionTitle: {
fontSize: 16,
fontWeight: '700',
color: COLORS.textPrimary,
marginBottom: SPACING.md,
},
statusRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginVertical: SPACING.md,
paddingBottom: SPACING.md,
borderBottomWidth: 1,
borderBottomColor: COLORS.border,
},
label: {
fontSize: 14,
color: COLORS.textSecondary,
fontWeight: '500',
},
subsectionTitle: {
fontSize: 14,
fontWeight: '600',
color: COLORS.textPrimary,
marginTop: SPACING.md,
marginBottom: SPACING.sm,
},
documentsSection: {
marginVertical: SPACING.md,
},
documentItem: {
fontSize: 13,
color: COLORS.textSecondary,
marginVertical: SPACING.xs,
},
verifiedBanner: {
backgroundColor: COLORS.success,
padding: SPACING.md,
borderRadius: 6,
marginVertical: SPACING.lg,
},
verifiedText: {
color: COLORS.white,
fontWeight: '600',
textAlign: 'center',
fontSize: 14,
},
noResultsText: {
color: COLORS.error,
textAlign: 'center',
fontSize: 14,
fontWeight: '500',
},
});
