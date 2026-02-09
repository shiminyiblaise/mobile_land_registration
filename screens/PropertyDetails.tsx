import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import DataRow from '../components/DataRow';

interface PropertyDetailsProps {
navigation: any;
route: any;
}

export default function PropertyDetails({ navigation, route }: PropertyDetailsProps) {
const property = route.params?.property;

if (!property) {
return (
<SafeAreaView style={styles.container}>
<Header
title="Property Details"
onBackPress={() => navigation.goBack()}
/>
<View style={styles.errorContainer}>
<Text style={styles.errorText}>Property not found</Text>
</View>
</SafeAreaView>
);
}

return (
<SafeAreaView style={styles.container}>
<Header
title="Property Details"
subtitle={property.id}
onBackPress={() => navigation.goBack()}
/>

<ScrollView style={styles.content}>
<Card>
<View style={styles.statusContainer}>
<Text style={styles.sectionTitle}>{property.id}</Text>
<StatusBadge status={property.status} />
</View>

<DataRow label="Owner" value={property.ownerName} />
<DataRow label="Location" value={property.location} />
<DataRow label="Area" value={`${property.area} ${property.areaUnit}`} />
<DataRow label="Registration Date" value={property.registrationDate} />
</Card>

<Card>
<Text style={styles.sectionTitle}>Documents</Text>
{property.documents.map((doc: string, idx: number) => (
<View key={idx} style={styles.documentItem}>
<Text style={styles.documentText}>✓ {doc}</Text>
</View>
))}
</Card>

<Card>
<Text style={styles.sectionTitle}>Actions</Text>
<Button
title="View Full Details"
onPress={() => {}}
size="md"
/>
<View style={{ marginVertical: SPACING.xs }} />
<Button
title="Download Certificate"
onPress={() => {}}
variant="outline"
size="md"
/>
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
errorContainer: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
},
errorText: {
color: COLORS.error,
fontSize: 16,
fontWeight: '500',
},
statusContainer: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginBottom: SPACING.lg,
paddingBottom: SPACING.lg,
borderBottomWidth: 1,
borderBottomColor: COLORS.border,
},
sectionTitle: {
fontSize: 16,
fontWeight: '700',
color: COLORS.textPrimary,
},
documentItem: {
paddingVertical: SPACING.sm,
},
documentText: {
fontSize: 14,
color: COLORS.textPrimary,
},
});
