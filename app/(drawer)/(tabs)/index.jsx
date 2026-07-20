import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SurveyContext } from '../../../context/SurveyContext';

export default function Dashboard() {
  const router = useRouter();
  const { surveyHistory } = useContext(SurveyContext);

  const todaysSurveys = surveyHistory.filter((s) => {
    const today = new Date().toISOString().split('T')[0];
    return s.date === today;
  }).length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.name}>Surveyor</Text>
        </View>
        <Image
          source={{ uri: 'https://api.dicebear.com/9.x/notionists/svg?seed=Felix' }}
          style={styles.avatar}
        />
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statsContent}>
          <Text style={styles.statsTitle}>Today&apos;s Surveys</Text>
          <Text style={styles.statsNumber}>{todaysSurveys}</Text>
        </View>
        <Ionicons name="stats-chart" size={40} color="#005BBB" style={{ opacity: 0.8 }} />
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionGrid}>
        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/(drawer)/(tabs)/new-survey')}>
          <View style={[styles.iconBox, { backgroundColor: '#E6F0FA' }]}>
            <Ionicons name="add" size={24} color="#005BBB" />
          </View>
          <Text style={styles.actionText}>New Survey</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/(drawer)/(tabs)/history')}>
          <View style={[styles.iconBox, { backgroundColor: '#F3E5F5' }]}>
            <Ionicons name="time" size={24} color="#8E24AA" />
          </View>
          <Text style={styles.actionText}>History</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/(drawer)/camera')}>
          <View style={[styles.iconBox, { backgroundColor: '#E8F5E9' }]}>
            <Ionicons name="camera" size={24} color="#2E7D32" />
          </View>
          <Text style={styles.actionText}>Quick Snap</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/(drawer)/location')}>
          <View style={[styles.iconBox, { backgroundColor: '#FFF3E0' }]}>
            <Ionicons name="map" size={24} color="#E65100" />
          </View>
          <Text style={styles.actionText}>Location</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Recent Surveys</Text>
      {surveyHistory.slice(0, 3).map((survey) => (
        <View key={survey.id} style={styles.recentCard}>
          <View>
            <Text style={styles.recentTitle}>{survey.siteName || 'Unnamed Site'}</Text>
            <Text style={styles.recentSubtitle}>{survey.clientName || 'No client'}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: survey.priority === 'High' ? '#FFEBEE' : '#E3F2FD' }]}>
            <Text style={{ color: survey.priority === 'High' ? '#D32F2F' : '#1976D2', fontSize: 12, fontWeight: 'bold' }}>
              {survey.priority}
            </Text>
          </View>
        </View>
      ))}
      {surveyHistory.length === 0 && (
        <Text style={styles.emptyText}>No recent surveys found.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  greeting: { fontSize: 16, color: '#666', marginBottom: 4 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#111' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#E0E0E0' },
  statsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 3,
  },
  statsTitle: { fontSize: 14, color: '#666', fontWeight: '500', marginBottom: 8 },
  statsNumber: { fontSize: 36, fontWeight: '800', color: '#111' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#111', marginBottom: 15 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 25 },
  actionCard: {
    width: '48%', backgroundColor: '#fff', borderRadius: 16, padding: 15, alignItems: 'center', marginBottom: 15,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  iconBox: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  actionText: { fontSize: 14, fontWeight: '600', color: '#333' },
  recentCard: {
    backgroundColor: '#fff', padding: 16, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 6, elevation: 1,
  },
  recentTitle: { fontSize: 16, fontWeight: 'bold', color: '#111', marginBottom: 4 },
  recentSubtitle: { fontSize: 14, color: '#666' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 10, fontStyle: 'italic' },
});
