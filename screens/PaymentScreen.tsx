import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { MOCK_PAYMENT_METHODS, MOCK_PAYMENT_TRANSACTIONS } from '../services/mockData';

interface PaymentScreenProps {
navigation: any;
}

export default function PaymentScreen({ navigation }: PaymentScreenProps) {
const [selectedMethod, setSelectedMethod] = useState<string | null>('PAY001');
const [showAddNew, setShowAddNew] = useState(false);
const [formData, setFormData] = useState({
cardNumber: '',
cardholderName: '',
expiryDate: '',
cvv: '',
});

const handleAddPayment = () => {
if (!formData.cardNumber || !formData.cardholderName || !formData.expiryDate) {
Alert.alert('Error', 'Please fill all fields');
return;
}
Alert.alert('Success', 'Payment method added successfully');
setFormData({ cardNumber: '', cardholderName: '', expiryDate: '', cvv: '' });
setShowAddNew(false);
};

return (
<SafeAreaView style={styles.container} edges={['top']}>
<Header
title="Payment Management"
onBackPress={() => navigation.goBack()}
/>
<ScrollView showsVerticalScrollIndicator={false}>
{/* Saved Payment Methods */}
<View style={styles.section}>
<View style={styles.sectionHeader}>
<Text style={styles.sectionTitle}>Saved Payment Methods</Text>
<TouchableOpacity onPress={() => setShowAddNew(!showAddNew)}>
<MaterialCommunityIcons
name={showAddNew ? 'minus' : 'plus'}
size={24}
color={COLORS.primary}
/>
</TouchableOpacity>
</View>

{MOCK_PAYMENT_METHODS.map((method) => (
<TouchableOpacity
key={method.id}
onPress={() => setSelectedMethod(method.id)}
style={[
styles.paymentCard,
selectedMethod === method.id && styles.selectedPayment,
]}
>
<View style={styles.paymentCardContent}>
<View style={styles.methodIcon}>
<MaterialCommunityIcons
name={
method.type === 'Credit Card'
? 'credit-card'
: method.type === 'Debit Card'
? 'credit-card-outline'
: 'bank'
}
size={32}
color={COLORS.primary}
/>
</View>
<View style={styles.methodDetails}>
<Text style={styles.methodType}>{method.type}</Text>
<Text style={styles.methodNumber}>
{method.type === 'Bank Transfer'
? method.bankName
: method.cardNumber}
</Text>
<Text style={styles.methodName}>{method.cardholderName}</Text>
</View>
{method.isDefault && (
<View style={styles.defaultBadge}>
<Text style={styles.defaultText}>Default</Text>
</View>
)}
</View>
{selectedMethod === method.id && (
<MaterialCommunityIcons
name="check-circle"
size={24}
color={COLORS.success}
style={styles.checkmark}
/>
)}
</TouchableOpacity>
))}
</View>

{/* Add New Payment Method */}
{showAddNew && (
<View style={styles.section}>
<Text style={styles.sectionTitle}>Add New Payment Method</Text>
<Card>
<Input
label="Cardholder Name"
placeholder="John Doe"
value={formData.cardholderName}
onChangeText={(text) =>
setFormData({ ...formData, cardholderName: text })
}
/>
<Input
label="Card Number"
placeholder="1234 5678 9012 3456"
value={formData.cardNumber}
onChangeText={(text) =>
setFormData({ ...formData, cardNumber: text })
}
keyboardType="numeric"
/>
<View style={styles.row}>
<View style={{ flex: 1, marginRight: SPACING.md }}>
<Input
label="MM/YY"
placeholder="12/25"
value={formData.expiryDate}
onChangeText={(text) =>
setFormData({ ...formData, expiryDate: text })
}
/>
</View>
<View style={{ flex: 0.5 }}>
<Input
label="CVV"
placeholder="123"
value={formData.cvv}
onChangeText={(text) =>
setFormData({ ...formData, cvv: text })
}
keyboardType="numeric"
/>
</View>
</View>
<Button
title="Add Payment Method"
onPress={handleAddPayment}
variant="primary"
/>
</Card>
</View>
)}

{/* Recent Transactions */}
<View style={styles.section}>
<Text style={styles.sectionTitle}>Recent Transactions</Text>
{MOCK_PAYMENT_TRANSACTIONS.map((txn) => (
<Card key={txn.id}>
<View style={styles.transactionRow}>
<View style={styles.transactionInfo}>
<Text style={styles.transactionDesc}>
{txn.description}
</Text>
<View style={styles.transactionMeta}>
<Text style={styles.metaText}>{txn.date}</Text>
<Text style={styles.metaDot}>•</Text>
<Text style={styles.metaText}>{txn.method}</Text>
</View>
</View>
<View style={styles.transactionAmount}>
<Text style={[
styles.amount,
{ color: txn.status === 'Completed' ? COLORS.success : COLORS.warning }
]}>
${txn.amount}
</Text>
<Text style={[
styles.status,
{ color: txn.status === 'Completed' ? COLORS.success : COLORS.warning }
]}>
{txn.status}
</Text>
</View>
</View>
</Card>
))}
</View>

{/* Payment Summary */}
<View style={styles.section}>
<Card>
<View style={styles.summaryContent}>
<View style={styles.summaryRow}>
<Text style={styles.summaryLabel}>Total Paid</Text>
<Text style={styles.summaryValue}>$10,500</Text>
</View>
<View style={styles.summaryRow}>
<Text style={styles.summaryLabel}>Pending Payments</Text>
<Text style={styles.summaryValue}>$2,000</Text>
</View>
<View style={[styles.summaryRow, { borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: SPACING.md }]}>
<Text style={styles.summaryLabel}>Balance Due</Text>
<Text style={[styles.summaryValue, { color: COLORS.warning }]}>$2,000</Text>
</View>
</View>
</Card>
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
section: {
paddingHorizontal: SPACING.lg,
marginBottom: SPACING.xl,
},
sectionHeader: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginBottom: SPACING.lg,
},
sectionTitle: {
fontSize: 18,
fontWeight: 'bold',
color: COLORS.textPrimary,
},
paymentCard: {
backgroundColor: COLORS.lightGray,
borderRadius: BORDER_RADIUS.md,
padding: SPACING.lg,
marginBottom: SPACING.md,
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'space-between',
borderWidth: 2,
borderColor: 'transparent',
},
selectedPayment: {
borderColor: COLORS.primary,
backgroundColor: COLORS.primaryLighter,
},
paymentCardContent: {
flexDirection: 'row',
alignItems: 'center',
flex: 1,
},
methodIcon: {
marginRight: SPACING.lg,
},
methodDetails: {
flex: 1,
},
methodType: {
fontSize: 14,
fontWeight: '600',
color: COLORS.textPrimary,
marginBottom: SPACING.xs,
},
methodNumber: {
fontSize: 13,
color: COLORS.textSecondary,
marginBottom: SPACING.xs,
},
methodName: {
fontSize: 12,
color: COLORS.textLight,
},
defaultBadge: {
backgroundColor: COLORS.success,
paddingHorizontal: SPACING.sm,
paddingVertical: SPACING.xs,
borderRadius: BORDER_RADIUS.sm,
},
defaultText: {
color: COLORS.white,
fontSize: 11,
fontWeight: '600',
},
checkmark: {
marginLeft: SPACING.md,
},
row: {
flexDirection: 'row',
gap: SPACING.md,
},
transactionRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
},
transactionInfo: {
flex: 1,
},
transactionDesc: {
fontSize: 14,
fontWeight: '500',
color: COLORS.textPrimary,
marginBottom: SPACING.sm,
},
transactionMeta: {
flexDirection: 'row',
alignItems: 'center',
gap: SPACING.sm,
},
metaText: {
fontSize: 12,
color: COLORS.textSecondary,
},
metaDot: {
color: COLORS.textLight,
},
transactionAmount: {
alignItems: 'flex-end',
},
amount: {
fontSize: 16,
fontWeight: 'bold',
marginBottom: SPACING.xs,
},
status: {
fontSize: 12,
fontWeight: '600',
},
summaryContent: {
paddingVertical: SPACING.md,
},
summaryRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
paddingVertical: SPACING.md,
},
summaryLabel: {
fontSize: 14,
color: COLORS.textSecondary,
},
summaryValue: {
fontSize: 16,
fontWeight: 'bold',
color: COLORS.primary,
},
});
