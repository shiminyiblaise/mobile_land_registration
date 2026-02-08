import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { MOCK_TRANSACTIONS, MOCK_AUDIT_LOGS } from '../services/mockData';

interface TransactionHistoryProps {
navigation: any;
}

export default function TransactionHistory({ navigation }: TransactionHistoryProps) {
const [viewMode, setViewMode] = useState<'transactions' | 'audit'>('transactions');

return (
<SafeAreaView style={styles.container}>
<Header
title="Transaction History"
subtitle="View all transaction and audit records"
onBackPress={() => navigation.goBack()}
/>

<View style={styles.modeContainer}>
<TouchableOpacity
style={[styles.modeButton, viewMode === 'transactions' && styles.activeModeButton]}
onPress={() => setViewMode('transactions')}
>
<Text style={[styles.modeText, viewMode === 'transactions' && styles.activeModeText]}>
Transactions
</Text>
</TouchableOpacity>
<TouchableOpacity
style={[styles.modeButton, viewMode === 'audit' && styles.activeModeButton]}
onPress={() => setViewMode('audit')}
>
<Text style={[styles.modeText, viewMode === 'audit' && styles.activeModeText]}>
Audit Logs
</Text>
</TouchableOpacity>
</View>

<ScrollView style={styles.content}>
{viewMode === 'transactions' && (
<>
{MOCK_TRANSACTIONS.map((txn) => (
<Card key={txn.id}>
<View style={styles.txnHeader}>
<View style={{ flex: 1 }}>
<Text style={styles.txnId}>{txn.id}</Text>
<Text style={styles.txnLand}>{txn.landId}</Text>
</View>
<StatusBadge status={txn.status} />
</View>

<View style={styles.txnBody}>
<View style={styles.txnRow}>
<Text style={styles.label}>Type:</Text>
<Text style={styles.value}>{txn.type}</Text>
</View>
<View style={styles.txnRow}>
<Text style={styles.label}>From:</Text>
<Text style={styles.value}>{txn.fromOwner}</Text>
</View>
<View style={styles.txnRow}>
<Text style={styles.label}>To:</Text>
<Text style={styles.value}>{txn.toOwner}</Text>
</View>
<View style={styles.txnRow}>
<Text style={styles.label}>Date:</Text>
<Text style={styles.value}>{txn.date}</Text>
</View>
<Text style={styles.details}>{txn.details}</Text>
</View>
</Card>
))}
</>
)}

{viewMode === 'audit' && (
<>
{MOCK_AUDIT_LOGS.map((log) => (
<Card key={log.id}>
<Text style={styles.auditAction}>{log.action}</Text>
<View style={styles.auditBody}>
<View style={styles.auditRow}>
<Text style={styles.label}>User:</Text>
<Text style={styles.value}>{log.user}</Text>
</View>
<View style={styles.auditRow}>
<Text style={styles.label}>Land:</Text>
<Text style={styles.value}>{log.landId}</Text>
</View>
<View style={styles.auditRow}>
<Text style={styles.label}>Time:</Text>
<Text style={styles.value}>{log.timestamp}</Text>
</View>
<Text style={styles.details}>{log.details}</Text>
</View>
</Card>
))}
</>
)}
</ScrollView>
</SafeAreaView>
);
}

import { TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: COLORS.lightGray,
},
modeContainer: {
flexDirection: 'row',
backgroundColor: COLORS.white,
borderBottomWidth: 1,
borderBottomColor: COLORS.border,
},
modeButton: {
flex: 1,
paddingVertical: SPACING.md,
alignItems: 'center',
},
activeModeButton: {
borderBottomWidth: 3,
borderBottomColor: COLORS.primary,
},
modeText: {
fontSize: 14,
fontWeight: '500',
color: COLORS.textSecondary,
},
activeModeText: {
color: COLORS.primary,
fontWeight: '700',
},
content: {
padding: SPACING.lg,
},
txnHeader: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'flex-start',
marginBottom: SPACING.md,
},
txnId: {
fontSize: 14,
fontWeight: '700',
color: COLORS.primary,
},
txnLand: {
fontSize: 12,
color: COLORS.textSecondary,
marginTop: SPACING.xs,
},
txnBody: {
borderTopWidth: 1,
borderTopColor: COLORS.border,
paddingTop: SPACING.md,
},
txnRow: {
flexDirection: 'row',
justifyContent: 'space-between',
paddingVertical: SPACING.sm,
},
auditAction: {
fontSize: 14,
fontWeight: '700',
color: COLORS.primary,
marginBottom: SPACING.md,
},
auditBody: {
borderTopWidth: 1,
borderTopColor: COLORS.border,
paddingTop: SPACING.md,
},
auditRow: {
flexDirection: 'row',
justifyContent: 'space-between',
paddingVertical: SPACING.sm,
},
label: {
fontSize: 13,
color: COLORS.textSecondary,
fontWeight: '500',
},
value: {
fontSize: 13,
color: COLORS.textPrimary,
fontWeight: '600',
},
details: {
fontSize: 12,
color: COLORS.textLight,
marginTop: SPACING.md,
fontStyle: 'italic',
},
});
