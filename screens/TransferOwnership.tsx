import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, BORDER_RADIUS } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { MOCK_LANDS } from '../services/mockData';

interface TransferOwnershipProps {
navigation: any;
}

export default function TransferOwnership({ navigation }: TransferOwnershipProps) {
const [formData, setFormData] = useState({
landId: '',
currentOwner: '',
newOwnerName: '',
newOwnerEmail: '',
transferReason: '',
});

const [selectedLand, setSelectedLand] = useState<typeof MOCK_LANDS[0] | null>(null);
const [successMessage, setSuccessMessage] = useState('');

const handleLandSelect = (landId: string) => {
const land = MOCK_LANDS.find(l => l.id === landId);
if (land) {
setSelectedLand(land);
setFormData(prev => ({
...prev,
landId: land.id,
currentOwner: land.ownerName,
}));
}
};

const handleInputChange = (field: string, value: string) => {
setFormData(prev => ({ ...prev, [field]: value }));
};

const handleSubmit = () => {
if (!formData.landId || !formData.newOwnerName || !formData.newOwnerEmail || !formData.transferReason) {
Alert.alert('Error', 'Please fill in all required fields');
return;
}

setSuccessMessage('Transfer request submitted successfully!');
setTimeout(() => {
navigation.goBack();
}, 2000);
};

return (
<SafeAreaView style={styles.container}>
<Header
title="Transfer Ownership"
subtitle="Process property ownership transfer"
onBackPress={() => navigation.goBack()}
/>

<ScrollView style={styles.content}>
{successMessage && (
<View style={styles.successBanner}>
<Text style={styles.successText}>{successMessage}</Text>
</View>
)}

<Card>
<Text style={styles.sectionTitle}>Select Property</Text>
<View style={styles.landList}>
{MOCK_LANDS.map((land) => (
<Button
key={land.id}
title={`${land.id} - ${land.location}`}
onPress={() => handleLandSelect(land.id)}
variant={selectedLand?.id === land.id ? 'primary' : 'outline'}
size="sm"
/>
))}
</View>
</Card>

{selectedLand && (
<>
<Card>
<Text style={styles.sectionTitle}>Current Information</Text>

<View style={styles.infoRow}>
<Text style={styles.label}>Land ID:</Text>
<Text style={styles.value}>{selectedLand.id}</Text>
</View>

<View style={styles.infoRow}>
<Text style={styles.label}>Current Owner:</Text>
<Text style={styles.value}>{selectedLand.ownerName}</Text>
</View>

<View style={styles.infoRow}>
<Text style={styles.label}>Location:</Text>
<Text style={styles.value}>{selectedLand.location}</Text>
</View>
</Card>

<Card>
<Text style={styles.sectionTitle}>New Owner Details</Text>

<Input
label="New Owner Full Name"
placeholder="Enter new owner's name"
value={formData.newOwnerName}
onChangeText={(val) => handleInputChange('newOwnerName', val)}
/>

<Input
label="New Owner Email"
placeholder="Enter new owner's email"
value={formData.newOwnerEmail}
onChangeText={(val) => handleInputChange('newOwnerEmail', val)}
keyboardType="email-address"
/>

<Input
label="Transfer Reason"
placeholder="e.g., Sale, Gift, Inheritance"
value={formData.transferReason}
onChangeText={(val) => handleInputChange('transferReason', val)}
/>
</Card>

<Card>
<Button title="Submit Transfer Request" onPress={handleSubmit} size="lg" />
<View style={{ marginVertical: SPACING.xs }} />
<Button
title="Cancel"
onPress={() => navigation.goBack()}
variant="outline"
size="lg"
/>
</Card>
</>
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
successBanner: {
backgroundColor: COLORS.success,
padding: SPACING.md,
borderRadius: BORDER_RADIUS.md,
marginBottom: SPACING.lg,
},
successText: {
color: COLORS.white,
fontWeight: '600',
textAlign: 'center',
},
sectionTitle: {
fontSize: 16,
fontWeight: '700',
color: COLORS.textPrimary,
marginBottom: SPACING.md,
},
landList: {
gap: SPACING.sm,
},
infoRow: {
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
});
