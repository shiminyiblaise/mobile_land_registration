import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS } from '../lib/theme';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { MOCK_ADS } from '../services/mockData';

interface AdsDashboardProps {
navigation: any;
}

export default function AdsDashboard({ navigation }: AdsDashboardProps) {
const [selectedAd, setSelectedAd] = useState<string | null>(null);

const calculateCTR = (clicks: number, views: number) => {
return views > 0 ? ((clicks / views) * 100).toFixed(2) : '0.00';
};

const calculateConversionRate = (conversions: number, clicks: number) => {
return clicks > 0 ? ((conversions / clicks) * 100).toFixed(2) : '0.00';
};

const calculateROI = (spent: number, conversions: number) => {
const revenue = conversions * 50; // Assuming $50 per conversion
return spent > 0 ? (((revenue - spent) / spent) * 100).toFixed(1) : '0.00';
};

const handlePauseResume = (adId: string, currentStatus: string) => {
const newStatus = currentStatus === 'Active' ? 'Paused' : 'Active';
Alert.alert('Success', `Ad ${newStatus.toLowerCase()}`);
};

const handleDelete = (adId: string) => {
Alert.alert('Confirm', 'Are you sure you want to delete this ad?', [
{ text: 'Cancel', onPress: () => {} },
{
text: 'Delete',
onPress: () => Alert.alert('Success', 'Ad deleted successfully'),
style: 'destructive',
},
]);
};

const totalViews = MOCK_ADS.reduce((sum, ad) => sum + ad.views, 0);
const totalClicks = MOCK_ADS.reduce((sum, ad) => sum + ad.clicks, 0);
const totalSpent = MOCK_ADS.reduce((sum, ad) => sum + ad.spent, 0);
const totalConversions = MOCK_ADS.reduce((sum, ad) => sum + ad.conversions, 0);

return (
<SafeAreaView style={styles.container} edges={['top']}>
<Header title="Ads Dashboard" onBackPress={() => navigation.goBack()} />
<ScrollView showsVerticalScrollIndicator={false}>
{/* Summary Stats */}
<View style={styles.statsContainer}>
<View style={styles.statCard}>
<Text style={styles.statLabel}>Total Views</Text>
<Text style={styles.statValue}>{totalViews.toLocaleString()}</Text>
</View>
<View style={styles.statCard}>
<Text style={styles.statLabel}>Total Clicks</Text>
<Text style={styles.statValue}>{totalClicks.toLocaleString()}</Text>
</View>
<View style={styles.statCard}>
<Text style={styles.statLabel}>Conversions</Text>
<Text style={styles.statValue}>{totalConversions}</Text>
</View>
<View style={styles.statCard}>
<Text style={styles.statLabel}>Total Spent</Text>
<Text style={styles.statValue}>${totalSpent.toLocaleString()}</Text>
</View>
</View>

{/* Create New Ad Button */}
<View style={styles.buttonContainer}>
<Button
title="Create New Ad"
onPress={() => Alert.alert('Feature', 'Ad creation wizard coming soon')}
variant="primary"
/>
</View>

{/* Active Ads */}
<View style={styles.section}>
<Text style={styles.sectionTitle}>Your Ads</Text>
{MOCK_ADS.map((ad) => (
<View key={ad.id}>
<TouchableOpacity
onPress={() => setSelectedAd(selectedAd === ad.id ? null : ad.id)}
style={[
styles.adCard,
selectedAd === ad.id && styles.expandedCard,
]}
>
<View style={styles.adHeader}>
<View style={styles.adTitleContainer}>
<Text style={styles.adTitle}>{ad.title}</Text>
<StatusBadge status={ad.status === 'Active' ? 'Active' : 'Pending'} />
</View>
<MaterialCommunityIcons
name={selectedAd === ad.id ? 'chevron-up' : 'chevron-down'}
size={24}
color={COLORS.textSecondary}
/>
</View>

<Text style={styles.adDescription}>{ad.description}</Text>

<View style={styles.metricsRow}>
<View style={styles.metric}>
<Text style={styles.metricLabel}>Views</Text>
<Text style={styles.metricValue}>{ad.views.toLocaleString()}</Text>
</View>
<View style={styles.metric}>
<Text style={styles.metricLabel}>Clicks</Text>
<Text style={styles.metricValue}>{ad.clicks.toLocaleString()}</Text>
</View>
<View style={styles.metric}>
<Text style={styles.metricLabel}>CTR</Text>
<Text style={styles.metricValue}>{calculateCTR(ad.clicks, ad.views)}%</Text>
</View>
<View style={styles.metric}>
<Text style={styles.metricLabel}>Conv.</Text>
<Text style={styles.metricValue}>{ad.conversions}</Text>
</View>
</View>

{selectedAd === ad.id && (
<View style={styles.expandedContent}>
<View style={styles.expandedRow}>
<View style={styles.expandedMetric}>
<Text style={styles.expandedLabel}>Conversion Rate</Text>
<Text style={styles.expandedValue}>
{calculateConversionRate(ad.conversions, ad.clicks)}%
</Text>
</View>
<View style={styles.expandedMetric}>
<Text style={styles.expandedLabel}>ROI</Text>
<Text style={[
styles.expandedValue,
{ color: parseFloat(calculateROI(ad.spent, ad.conversions)) > 0 ? COLORS.success : COLORS.error }
]}>
{calculateROI(ad.spent, ad.conversions)}%
</Text>
</View>
<View style={styles.expandedMetric}>
<Text style={styles.expandedLabel}>Budget</Text>
<Text style={styles.expandedValue}>${ad.budget}</Text>
</View>
</View>

<View style={styles.progressContainer}>
<View style={styles.progressLabel}>
<Text style={styles.progressText}>Budget Used</Text>
<Text style={styles.progressValue}>
${ad.spent} / ${ad.budget}
</Text>
</View>
<View style={styles.progressBar}>
<View
style={[
styles.progressFill,
{ width: `${(ad.spent / ad.budget) * 100}%` },
]}
/>
</View>
</View>

<View style={styles.dateRange}>
<MaterialCommunityIcons
name="calendar"
size={16}
color={COLORS.textSecondary}
/>
<Text style={styles.dateText}>
{ad.startDate} to {ad.endDate}
</Text>
</View>

<View style={styles.actionButtons}>
<Button
title={ad.status === 'Active' ? 'Pause' : 'Resume'}
onPress={() => handlePauseResume(ad.id, ad.status)}
variant={ad.status === 'Active' ? 'secondary' : 'primary'}
size="sm"
/>
<Button
title="Edit"
onPress={() => Alert.alert('Feature', 'Ad editing coming soon')}
variant="outline"
size="sm"
/>
<Button
title="Delete"
onPress={() => handleDelete(ad.id)}
variant="danger"
size="sm"
/>
</View>
</View>
)}
</TouchableOpacity>
</View>
))}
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
statsContainer: {
flexDirection: 'row',
paddingHorizontal: SPACING.lg,
paddingVertical: SPACING.lg,
gap: SPACING.md,
flexWrap: 'wrap',
},
statCard: {
flex: 1,
minWidth: '45%',
backgroundColor: COLORS.primaryLighter,
borderRadius: BORDER_RADIUS.md,
padding: SPACING.md,
alignItems: 'center',
},
statLabel: {
fontSize: 12,
color: COLORS.textSecondary,
marginBottom: SPACING.xs,
},
statValue: {
fontSize: 18,
fontWeight: 'bold',
color: COLORS.primary,
},
buttonContainer: {
paddingHorizontal: SPACING.lg,
marginBottom: SPACING.lg,
},
section: {
paddingHorizontal: SPACING.lg,
paddingBottom: SPACING.xl,
},
sectionTitle: {
fontSize: 18,
fontWeight: 'bold',
color: COLORS.textPrimary,
marginBottom: SPACING.lg,
},
adCard: {
backgroundColor: COLORS.lightGray,
borderRadius: BORDER_RADIUS.md,
padding: SPACING.lg,
marginBottom: SPACING.md,
},
expandedCard: {
backgroundColor: COLORS.white,
borderWidth: 1,
borderColor: COLORS.primary,
},
adHeader: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginBottom: SPACING.md,
},
adTitleContainer: {
flex: 1,
marginRight: SPACING.md,
},
adTitle: {
fontSize: 16,
fontWeight: '600',
color: COLORS.textPrimary,
marginBottom: SPACING.sm,
},
adDescription: {
fontSize: 13,
color: COLORS.textSecondary,
marginBottom: SPACING.lg,
lineHeight: 18,
},
metricsRow: {
flexDirection: 'row',
justifyContent: 'space-between',
gap: SPACING.sm,
},
metric: {
flex: 1,
alignItems: 'center',
backgroundColor: COLORS.white,
padding: SPACING.md,
borderRadius: BORDER_RADIUS.sm,
},
metricLabel: {
fontSize: 11,
color: COLORS.textSecondary,
marginBottom: SPACING.xs,
},
metricValue: {
fontSize: 14,
fontWeight: 'bold',
color: COLORS.primary,
},
expandedContent: {
marginTop: SPACING.lg,
paddingTop: SPACING.lg,
borderTopWidth: 1,
borderTopColor: COLORS.border,
},
expandedRow: {
flexDirection: 'row',
justifyContent: 'space-between',
marginBottom: SPACING.lg,
gap: SPACING.md,
},
expandedMetric: {
flex: 1,
alignItems: 'center',
backgroundColor: COLORS.primaryLighter,
padding: SPACING.md,
borderRadius: BORDER_RADIUS.sm,
},
expandedLabel: {
fontSize: 11,
color: COLORS.textSecondary,
marginBottom: SPACING.xs,
},
expandedValue: {
fontSize: 16,
fontWeight: 'bold',
color: COLORS.primary,
},
progressContainer: {
marginBottom: SPACING.lg,
},
progressLabel: {
flexDirection: 'row',
justifyContent: 'space-between',
marginBottom: SPACING.sm,
},
progressText: {
fontSize: 12,
color: COLORS.textSecondary,
},
progressValue: {
fontSize: 12,
fontWeight: '600',
color: COLORS.textPrimary,
},
progressBar: {
height: 8,
backgroundColor: COLORS.border,
borderRadius: BORDER_RADIUS.sm,
overflow: 'hidden',
},
progressFill: {
height: '100%',
backgroundColor: COLORS.primary,
},
dateRange: {
flexDirection: 'row',
alignItems: 'center',
gap: SPACING.sm,
marginBottom: SPACING.lg,
},
dateText: {
fontSize: 12,
color: COLORS.textSecondary,
},
actionButtons: {
flexDirection: 'row',
gap: SPACING.md,
},
});
