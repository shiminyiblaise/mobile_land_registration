import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, BORDER_RADIUS } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

interface RegisterLandProps {
navigation: any;
}

export default function RegisterLand({ navigation }: RegisterLandProps) {
const [formData, setFormData] = useState({
ownerName: '',
ownerEmail: '',
landLocation: '',
landArea: '',
areaUnit: 'sq.ft',
documents: [] as string[],
});

const [successMessage, setSuccessMessage] = useState('');

const handleInputChange = (field: string, value: string) => {
setFormData(prev => ({ ...prev, [field]: value }));
};

const handleSubmit = () => {
if (!formData.ownerName || !formData.ownerEmail || !formData.landLocation || !formData.landArea) {
alert('Please fill in all required fields');
return;
}

setSuccessMessage('Land registration submitted successfully!');
setTimeout(() => {
navigation.goBack();
}, 2000);
};

return (
<SafeAreaView style={styles.container}>
<Header
title="Register Land"
subtitle="Add new property to the registry"
onBackPress={() => navigation.goBack()}
/>

<ScrollView style={styles.content}>
{successMessage && (
<View style={styles.successBanner}>
<Text style={styles.successText}>{successMessage}</Text>
</View>
)}

<Card>
<Text style={styles.sectionTitle}>Owner Details</Text>

<Input
label="Owner Full Name"
placeholder="Enter full name"
value={formData.ownerName}
onChangeText={(val) => handleInputChange('ownerName', val)}
/>

<Input
label="Email Address"
placeholder="Enter email"
value={formData.ownerEmail}
onChangeText={(val) => handleInputChange('ownerEmail', val)}
keyboardType="email-address"
/>
</Card>

<Card>
<Text style={styles.sectionTitle}>Property Details</Text>

<Input
label="Property Location"
placeholder="Enter complete address"
value={formData.landLocation}
onChangeText={(val) => handleInputChange('landLocation', val)}
multiline
numberOfLines={3}
/>

<Input
label="Land Area"
placeholder="Enter area in numbers"
value={formData.landArea}
onChangeText={(val) => handleInputChange('landArea', val)}
keyboardType="numeric"
/>
</Card>

<Card>
<Text style={styles.sectionTitle}>Required Documents</Text>
<View style={styles.documentsList}>
{['Title Deed', 'Survey Report', 'Tax Certificate'].map((doc) => (
<View key={doc} style={styles.documentItem}>
<Text style={styles.documentText}>✓ {doc}</Text>
</View>
))}
</View>
<Button title="Upload Documents" onPress={() => {}} variant="outline" size="md" />
</Card>

<Card>
<Button title="Submit Registration" onPress={handleSubmit} size="lg" />
<View style={{ marginVertical: SPACING.sm }} />
<Button
title="Cancel"
onPress={() => navigation.goBack()}
variant="outline"
size="lg"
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
documentsList: {
marginVertical: SPACING.md,
},
documentItem: {
paddingVertical: SPACING.sm,
},
documentText: {
fontSize: 14,
color: COLORS.textPrimary,
},
});
