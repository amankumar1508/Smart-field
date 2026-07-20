import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SurveyContext } from '../context/SurveyContext';

export default function SurveyPreview() {
  const router = useRouter();
  const { currentDraft, submitSurvey } = useContext(SurveyContext);

  const handleSubmit = () => {
    Alert.alert(
      'Submit Survey',
      'Are you sure you want to finalize and submit this survey?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Submit', 
          onPress: () => {
            submitSurvey();
            Alert.alert('Success', 'Survey submitted successfully!', [
              { text: 'OK', onPress: () => router.replace('/(drawer)/(tabs)') }
            ]);
          }
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Preview Survey</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="business" size={20} color="#005BBB" />
            <Text style={styles.sectionTitle}>Basic Info</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Site Name:</Text>
            <Text style={styles.value}>{currentDraft.siteName || 'N/A'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Client Name:</Text>
            <Text style={styles.value}>{currentDraft.clientName || 'N/A'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Priority:</Text>
            <Text style={[styles.value, currentDraft.priority === 'High' ? {color: '#D32F2F'} : {}]}>{currentDraft.priority}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date:</Text>
            <Text style={styles.value}>{currentDraft.date}</Text>
          </View>
          {currentDraft.description ? (
            <View style={{ marginTop: 10 }}>
              <Text style={styles.label}>Description:</Text>
              <Text style={[styles.value, { marginTop: 4 }]}>{currentDraft.description}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="camera" size={20} color="#005BBB" />
            <Text style={styles.sectionTitle}>Captured Photo</Text>
          </View>
          {currentDraft.photoUri ? (
            <Image source={{ uri: currentDraft.photoUri }} style={styles.photo} />
          ) : (
            <Text style={styles.emptyText}>No photo captured.</Text>
          )}
        </View>


        
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="location" size={20} color="#005BBB" />
            <Text style={styles.sectionTitle}>Location Data</Text>
          </View>
          {currentDraft.location ? (
            <View>
              <View style={styles.row}>
                <Text style={styles.label}>Latitude:</Text>
                <Text style={styles.value}>{currentDraft.location.latitude.toFixed(6)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Longitude:</Text>
                <Text style={styles.value}>{currentDraft.location.longitude.toFixed(6)}</Text>
              </View>
            </View>
          ) : (
            <Text style={styles.emptyText}>No location data attached.</Text>
          )}
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="people" size={20} color="#005BBB" />
            <Text style={styles.sectionTitle}>Contact Person</Text>
          </View>
          {currentDraft.contact ? (
            <View>
              <View style={styles.row}>
                <Text style={styles.label}>Name:</Text>
                <Text style={styles.value}>{currentDraft.contact.name}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Number:</Text>
                <Text style={styles.value}>{currentDraft.contact.number}</Text>
              </View>
            </View>
          ) : (
            <Text style={styles.emptyText}>No contact attached.</Text>
          )}
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="document-text" size={20} color="#005BBB" />
            <Text style={styles.sectionTitle}>Notes (Clipboard)</Text>
          </View>
          {currentDraft.notes ? (
            <Text style={[styles.value, { lineHeight: 22 }]}>{currentDraft.notes}</Text>
          ) : (
            <Text style={styles.emptyText}>No extra notes added.</Text>
          )}
        </View>

      </ScrollView>

      <View style={styles.footerActions}>
        <TouchableOpacity style={styles.editBtn} onPress={() => router.back()}>
          <Text style={styles.editBtnText}>Edit Info</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>Submit Survey</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 15, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0', paddingTop: 50 },
  backBtn: { padding: 5 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#111' },
  content: { padding: 15 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 15, marginBottom: 15, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', paddingBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#005BBB', marginLeft: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { fontSize: 14, color: '#666', fontWeight: '500' },
  value: { fontSize: 14, color: '#111', fontWeight: '600' },
  emptyText: { color: '#999', fontStyle: 'italic', fontSize: 14 },
  photo: { width: '100%', height: 200, borderRadius: 8, resizeMode: 'cover' },
  footerActions: { flexDirection: 'row', padding: 15, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  editBtn: { flex: 1, paddingVertical: 15, borderRadius: 8, borderWidth: 1, borderColor: '#005BBB', alignItems: 'center', marginRight: 10 },
  editBtnText: { color: '#005BBB', fontWeight: 'bold', fontSize: 16 },
  submitBtn: { flex: 1, paddingVertical: 15, borderRadius: 8, backgroundColor: '#005BBB', alignItems: 'center', marginLeft: 10 },
  submitBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
