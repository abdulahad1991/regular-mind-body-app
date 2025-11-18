import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { adminApi } from '../services/api';

interface Reset {
  id: string;
  type: string;
  title: string;
  description: string;
  durationSeconds: number;
  isPremium: boolean;
  isActive: boolean;
}

export default function ContentScreen() {
  const [resets, setResets] = useState<Reset[]>([]);

  useEffect(() => {
    loadResets();
  }, []);

  const loadResets = async () => {
    try {
      const data = await adminApi.getResets();
      setResets(data);
    } catch (error) {
      // Mock data
      setResets([
        {
          id: '1',
          type: 'breathing',
          title: 'Deep Breathing',
          description: 'Follow the visual breathing pacer',
          durationSeconds: 120,
          isPremium: false,
          isActive: true,
        },
        {
          id: '2',
          type: 'oliveGuide',
          title: "Olive's Calm",
          description: 'Let Olive guide you through a calming moment',
          durationSeconds: 120,
          isPremium: true,
          isActive: true,
        },
        {
          id: '3',
          type: 'stretch',
          title: 'Gentle Stretch',
          description: 'Release tension with gentle stretches',
          durationSeconds: 120,
          isPremium: true,
          isActive: true,
        },
      ]);
    }
  };

  const toggleActive = (id: string) => {
    setResets(
      resets.map((r) =>
        r.id === id ? { ...r, isActive: !r.isActive } : r
      )
    );
  };

  const renderReset = ({ item }: { item: Reset }) => (
    <View style={styles.resetCard}>
      <View style={styles.resetInfo}>
        <View style={styles.resetHeader}>
          <Text style={styles.resetTitle}>{item.title}</Text>
          {item.isPremium && (
            <View style={styles.premiumBadge}>
              <Text style={styles.badgeText}>Premium</Text>
            </View>
          )}
        </View>
        <Text style={styles.resetType}>{item.type}</Text>
        <Text style={styles.resetDescription}>{item.description}</Text>
        <Text style={styles.resetDuration}>
          Duration: {item.durationSeconds}s
        </Text>
      </View>
      <TouchableOpacity
        style={[styles.toggleButton, !item.isActive && styles.inactive]}
        onPress={() => toggleActive(item.id)}
      >
        <Text style={styles.toggleText}>
          {item.isActive ? 'Active' : 'Inactive'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => Alert.alert('Add Reset', 'Form would open here')}
      >
        <Text style={styles.addButtonText}>+ Add Reset</Text>
      </TouchableOpacity>
      <FlatList
        data={resets}
        renderItem={renderReset}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1EB',
  },
  addButton: {
    backgroundColor: '#6B8E7B',
    margin: 16,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    padding: 16,
    paddingTop: 0,
  },
  resetCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  resetInfo: {
    marginBottom: 12,
  },
  resetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resetTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E2F',
  },
  premiumBadge: {
    backgroundColor: '#F5A623',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  resetType: {
    fontSize: 12,
    color: '#6B8E7B',
    marginTop: 4,
  },
  resetDescription: {
    fontSize: 14,
    color: '#5A6B5C',
    marginTop: 8,
  },
  resetDuration: {
    fontSize: 12,
    color: '#8A9B8C',
    marginTop: 4,
  },
  toggleButton: {
    backgroundColor: '#6B8E7B',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  inactive: {
    backgroundColor: '#8A9B8C',
  },
  toggleText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});
