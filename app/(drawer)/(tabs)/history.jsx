import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SurveyContext } from '../../../context/SurveyContext';

export default function History() {
  const { surveyHistory, deleteSurvey } = useContext(SurveyContext);
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState('All');

  const confirmDelete = (id) => {
    Alert.alert(
      'Delete Survey',
      'Are you sure you want to delete this survey? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteSurvey(id) },
      ]
    );
  };

  const filteredSurveys = surveyHistory.filter((s) => {
    const matchesSearch = s.siteName.toLowerCase().includes(search.toLowerCase()) || 
                          s.clientName.toLowerCase().includes(search.toLowerCase());
    const matchesPriority = filterPriority === 'All' || s.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.siteName}>{item.siteName}</Text>
        <TouchableOpacity onPress={() => confirmDelete(item.id)}>
          <Ionicons name="trash-outline" size={20} color="#D32F2F" />
        </TouchableOpacity>
      </View>
      <Text style={styles.clientName}>{item.clientName}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.dateText}>{item.date}</Text>
        <View style={[styles.badge, { backgroundColor: item.priority === 'High' ? '#FFEBEE' : item.priority === 'Low' ? '#E8F5E9' : '#E3F2FD' }]}>
          <Text style={{ fontSize: 12, fontWeight: 'bold', color: item.priority === 'High' ? '#D32F2F' : item.priority === 'Low' ? '#2E7D32' : '#1976D2' }}>
            {item.priority}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Survey History</Text>
        
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#888" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search surveys..."
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.filterRow}>
          {['All', 'High', 'Medium', 'Low'].map((pri) => (
            <TouchableOpacity
              key={pri}
              style={[styles.filterChip, filterPriority === pri && styles.filterChipActive]}
              onPress={() => setFilterPriority(pri)}
            >
              <Text style={[styles.filterText, filterPriority === pri && styles.filterTextActive]}>{pri}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredSurveys}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="document-text-outline" size={64} color="#CCC" />
            <Text style={styles.emptyText}>No surveys found.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#111', marginBottom: 15 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F4F8', paddingHorizontal: 12, borderRadius: 12, height: 48, marginBottom: 15 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16, color: '#333' },
  filterRow: { flexDirection: 'row', justifyContent: 'space-between' },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F0F4F8' },
  filterChipActive: { backgroundColor: '#005BBB' },
  filterText: { fontSize: 14, color: '#666', fontWeight: '500' },
  filterTextActive: { color: '#fff' },
  listContent: { padding: 20, paddingBottom: 40 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  siteName: { fontSize: 16, fontWeight: 'bold', color: '#111' },
  clientName: { fontSize: 14, color: '#666', marginBottom: 12 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dateText: { fontSize: 12, color: '#999' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  emptyState: { alignItems: 'center', marginTop: 60 },
  emptyText: { fontSize: 16, color: '#999', marginTop: 10 },
});
