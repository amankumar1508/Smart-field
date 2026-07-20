import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Alert, ActivityIndicator, RefreshControl } from 'react-native';
import * as Contacts from 'expo-contacts';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SurveyContext } from '../../context/SurveyContext';

export default function ContactsScreen() {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [permission, setPermission] = useState(null);
  
  const { updateDraft } = useContext(SurveyContext);
  const router = useRouter();

  const fetchContacts = useCallback(async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    setPermission(status === 'granted');
    
    if (status === 'granted') {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });

      if (data.length > 0) {
        setContacts(data);
        setFilteredContacts(data);
      }
    }
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchContacts();
  };

  const handleSearch = (text) => {
    setSearch(text);
    if (text) {
      const filtered = contacts.filter((c) => 
        (c.name && c.name.toLowerCase().includes(text.toLowerCase())) ||
        (c.phoneNumbers && c.phoneNumbers.some(p => p.number.includes(text)))
      );
      setFilteredContacts(filtered);
    } else {
      setFilteredContacts(contacts);
    }
  };

  const copyNumber = async (number) => {
    await Clipboard.setStringAsync(number);
    Alert.alert('Copied', 'Phone number copied to clipboard');
  };

  const attachToSurvey = (contact) => {
    const number = contact.phoneNumbers && contact.phoneNumbers.length > 0 ? contact.phoneNumbers[0].number : 'No Number';
    updateDraft('contact', { name: contact.name, number });
    router.back();
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase();
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#005BBB" /></View>;
  }

  if (!permission) {
    return (
      <View style={styles.center}>
        <Ionicons name="people-outline" size={64} color="#CCC" style={{ marginBottom: 20 }} />
        <Text style={styles.message}>We need your permission to access contacts</Text>
        <TouchableOpacity style={styles.btn} onPress={fetchContacts}>
          <Text style={styles.btnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#888" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search contacts..."
            value={search}
            onChangeText={handleSearch}
          />
        </View>
        <Text style={styles.counter}>{filteredContacts.length} Contacts</Text>
      </View>

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id || Math.random().toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#005BBB']} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={64} color="#CCC" />
            <Text style={styles.emptyText}>No contacts found</Text>
          </View>
        }
        renderItem={({ item }) => {
          const hasNumber = item.phoneNumbers && item.phoneNumbers.length > 0;
          const displayNumber = hasNumber ? item.phoneNumbers[0].number : 'No Number';
          
          return (
            <TouchableOpacity style={styles.contactItem} onPress={() => attachToSurvey(item)}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{item.name || 'Unknown'}</Text>
                <Text style={[styles.contactNumber, !hasNumber && { color: '#D32F2F', fontStyle: 'italic' }]}>
                  {displayNumber}
                </Text>
              </View>
              {hasNumber && (
                <TouchableOpacity style={styles.copyBtn} onPress={() => copyNumber(displayNumber)}>
                  <Ionicons name="copy-outline" size={20} color="#005BBB" />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8F9FA', padding: 20 },
  message: { textAlign: 'center', fontSize: 16, marginBottom: 20, color: '#333' },
  btn: { backgroundColor: '#005BBB', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  header: { padding: 15, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F4F8', paddingHorizontal: 12, borderRadius: 12, height: 48 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16, color: '#333' },
  counter: { marginTop: 10, fontSize: 12, color: '#888', fontWeight: 'bold' },
  contactItem: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#005BBB', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  contactNumber: { fontSize: 14, color: '#666' },
  copyBtn: { padding: 10, backgroundColor: '#E6F0FA', borderRadius: 8 },
  emptyState: { alignItems: 'center', marginTop: 80 },
  emptyText: { fontSize: 16, color: '#999', marginTop: 15 },
});
