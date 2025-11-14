import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen = ({ navigation }: any) => {
  const stats = [
    { title: 'Active Crops', value: '12', icon: 'leaf', color: '#4caf50' },
    { title: 'Expenses', value: '₹25,400', icon: 'cash', color: '#2196f3' },
    { title: 'Temperature', value: '28°C', icon: 'thermometer', color: '#ff9800' },
    { title: 'Tasks', value: '5', icon: 'calendar', color: '#9c27b0' },
  ];

  const quickActions = [
    { title: 'Add Crop', icon: 'add-circle', color: '#4caf50' },
    { title: 'Scan Disease', icon: 'camera', color: '#ff5722' },
    { title: 'Market Prices', icon: 'trending-up', color: '#2196f3' },
    { title: 'Add Expense', icon: 'wallet', color: '#ff9800' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Ionicons name={stat.icon as any} size={24} color={stat.color} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statTitle}>{stat.title}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.actionCard}>
                <Ionicons name={action.icon as any} size={32} color={action.color} />
                <Text style={styles.actionTitle}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Crops</Text>
          {[1, 2, 3].map((item, index) => (
            <View key={index} style={styles.cropCard}>
              <View>
                <Text style={styles.cropName}>Wheat - Variety A</Text>
                <Text style={styles.cropDate}>Planted: Jan 15, 2024</Text>
              </View>
              <View style={styles.cropStatus}>
                <Text style={styles.statusText}>Growing</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Weather Widget */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Weather</Text>
          <View style={styles.weatherCard}>
            <View style={styles.weatherRow}>
              <View style={styles.weatherItem}>
                <Ionicons name="thermometer" size={20} color="#ff9800" />
                <Text style={styles.weatherLabel}>Temp</Text>
                <Text style={styles.weatherValue}>28°C</Text>
              </View>
              <View style={styles.weatherItem}>
                <Ionicons name="water" size={20} color="#2196f3" />
                <Text style={styles.weatherLabel}>Humidity</Text>
                <Text style={styles.weatherValue}>65%</Text>
              </View>
              <View style={styles.weatherItem}>
                <Ionicons name="speedometer" size={20} color="#9c27b0" />
                <Text style={styles.weatherLabel}>Wind</Text>
                <Text style={styles.weatherValue}>12 km/h</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  statTitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  actionTitle: {
    fontSize: 12,
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
  },
  cropCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cropName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  cropDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  cropStatus: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: '#4caf50',
    fontSize: 12,
    fontWeight: '600',
  },
  weatherCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  weatherRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  weatherItem: {
    alignItems: 'center',
  },
  weatherLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  weatherValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 2,
  },
});

export default HomeScreen;
