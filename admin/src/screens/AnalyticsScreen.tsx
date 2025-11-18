import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function AnalyticsScreen() {
  const [period, setPeriod] = useState('7d');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.periodSelector}>
        {['7d', '30d', '90d'].map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.periodButton, period === p && styles.periodActive]}
            onPress={() => setPeriod(p)}
          >
            <Text
              style={[
                styles.periodText,
                period === p && styles.periodTextActive,
              ]}
            >
              {p}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>User Engagement</Text>
      <View style={styles.card}>
        <View style={styles.chartPlaceholder}>
          <Text style={styles.chartText}>User Growth Chart</Text>
          <Text style={styles.chartSubtext}>📈 +15% from last period</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Reset Completions</Text>
      <View style={styles.card}>
        <View style={styles.chartPlaceholder}>
          <Text style={styles.chartText}>Daily Completions</Text>
          <Text style={styles.chartSubtext}>Avg: 567/day</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Popular Reset Types</Text>
      <View style={styles.card}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>🌬️ Breathing</Text>
          <Text style={styles.statValue}>45%</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>🌿 Olive Guide</Text>
          <Text style={styles.statValue}>30%</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>🧘 Stretch</Text>
          <Text style={styles.statValue}>15%</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>🌊 Visual Calm</Text>
          <Text style={styles.statValue}>10%</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Retention</Text>
      <View style={styles.card}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Day 1</Text>
          <Text style={styles.statValue}>85%</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Day 7</Text>
          <Text style={styles.statValue}>62%</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Day 30</Text>
          <Text style={styles.statValue}>38%</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1EB',
    padding: 16,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 4,
    marginBottom: 16,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
  },
  periodActive: {
    backgroundColor: '#6B8E7B',
  },
  periodText: {
    color: '#5A6B5C',
    fontWeight: '500',
  },
  periodTextActive: {
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E2F',
    marginTop: 8,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  chartPlaceholder: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F1EB',
    borderRadius: 8,
  },
  chartText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#5A6B5C',
  },
  chartSubtext: {
    fontSize: 14,
    color: '#6B8E7B',
    marginTop: 8,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  statLabel: {
    fontSize: 14,
    color: '#5A6B5C',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B8E7B',
  },
});
