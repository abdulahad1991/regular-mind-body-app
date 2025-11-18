import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { adminApi } from '../services/api';

interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  premiumUsers: number;
  todayCompletions: number;
  averageStreak: number;
  totalResets: number;
}

export default function DashboardScreen() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await adminApi.getDashboardStats();
      setStats(data);
    } catch (error) {
      // Use mock data for demo
      setStats({
        totalUsers: 1250,
        activeUsers: 890,
        premiumUsers: 245,
        todayCompletions: 567,
        averageStreak: 12,
        totalResets: 45000,
      });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Text style={styles.header}>Overview</Text>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats?.totalUsers || 0}</Text>
          <Text style={styles.statLabel}>Total Users</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats?.activeUsers || 0}</Text>
          <Text style={styles.statLabel}>Active Users</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, styles.premiumValue]}>
            {stats?.premiumUsers || 0}
          </Text>
          <Text style={styles.statLabel}>Premium</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats?.todayCompletions || 0}</Text>
          <Text style={styles.statLabel}>Today's Resets</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Key Metrics</Text>

      <View style={styles.metricsCard}>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Average Streak</Text>
          <Text style={styles.metricValue}>{stats?.averageStreak || 0} days</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Total Resets</Text>
          <Text style={styles.metricValue}>{stats?.totalResets || 0}</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Conversion Rate</Text>
          <Text style={styles.metricValue}>
            {stats
              ? ((stats.premiumUsers / stats.totalUsers) * 100).toFixed(1)
              : 0}
            %
          </Text>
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
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E2F',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6B8E7B',
  },
  premiumValue: {
    color: '#F5A623',
  },
  statLabel: {
    fontSize: 12,
    color: '#8A9B8C',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E2F',
    marginTop: 16,
    marginBottom: 12,
  },
  metricsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  metricLabel: {
    fontSize: 14,
    color: '#5A6B5C',
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E2F',
  },
});
