import React, { useContext, useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SurveyContext } from '../../../context/SurveyContext';

export default function NewSurvey() {
  const router = useRouter();
  const { currentDraft, updateDraft } = useContext(SurveyContext);
  const [errors, setErrors] = useState({});

  const validateAndProceed = () => {
    let newErrors = {};
    if (!currentDraft.siteName.trim()) newErrors.siteName = 'Site Name is required';
    if (!currentDraft.clientName.trim()) newErrors.clientName = 'Client Name is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Alert.alert('Validation Error', 'Please fill in all required fields.');
      return;
    }
    
    setErrors({});
    router.push('/survey-preview');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>Create Survey</Text>
      <Text style={styles.pageSubtitle}>Fill in the basic details below.</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Site Name *</Text>
        <TextInput
          style={[styles.input, errors.siteName && styles.inputError]}
          placeholder="enter the site name"
          value={currentDraft.siteName}
          onChangeText={(text) => {
            updateDraft('siteName', text);
            if (errors.siteName) setErrors({ ...errors, siteName: null });
          }}
        />
        {errors.siteName && <Text style={styles.errorText}>{errors.siteName}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Client Name *</Text>
        <TextInput
          style={[styles.input, errors.clientName && styles.inputError]}
          placeholder="enter the client name"
          value={currentDraft.clientName}
          onChangeText={(text) => {
            updateDraft('clientName', text);
            if (errors.clientName) setErrors({ ...errors, clientName: null });
          }}
        />
        {errors.clientName && <Text style={styles.errorText}>{errors.clientName}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Brief description of the survey..."
          multiline
          numberOfLines={4}
          value={currentDraft.description}
          onChangeText={(text) => updateDraft('description', text)}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Priority</Text>
        <View style={styles.priorityContainer}>
          {['Low', 'Medium', 'High'].map((level) => (
            <TouchableOpacity
              key={level}
              style={[
                styles.priorityBtn,
                currentDraft.priority === level && styles.priorityBtnActive,
                currentDraft.priority === level && level === 'High' && { backgroundColor: '#FFEBEE', borderColor: '#D32F2F' },
                currentDraft.priority === level && level === 'Low' && { backgroundColor: '#E8F5E9', borderColor: '#2E7D32' },
              ]}
              onPress={() => updateDraft('priority', level)}
            >
              <Text style={[
                styles.priorityText,
                currentDraft.priority === level && styles.priorityTextActive,
                currentDraft.priority === level && level === 'High' && { color: '#D32F2F' },
                currentDraft.priority === level && level === 'Low' && { color: '#2E7D32' },
              ]}>
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Date</Text>
        <TextInput
          style={[styles.input, { backgroundColor: '#f0f0f0', color: '#666' }]}
          value={currentDraft.date}
          editable={false}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Attachments</Text>
        <View style={styles.attachmentsContainer}>
          <TouchableOpacity style={styles.attachmentBtn} onPress={() => router.push('/camera')}>
            <Ionicons name="camera" size={28} color={currentDraft.photoUri ? '#2E7D32' : '#005BBB'} />
            <Text style={[styles.attachmentText, currentDraft.photoUri && { color: '#2E7D32' }]}>Photo</Text>
            {currentDraft.photoUri && <Ionicons name="checkmark-circle" size={18} color="#2E7D32" style={styles.checkIcon} />}
          </TouchableOpacity>

          <TouchableOpacity style={styles.attachmentBtn} onPress={() => router.push('/location')}>
            <Ionicons name="location" size={28} color={currentDraft.location ? '#2E7D32' : '#005BBB'} />
            <Text style={[styles.attachmentText, currentDraft.location && { color: '#2E7D32' }]}>Location</Text>
            {currentDraft.location && <Ionicons name="checkmark-circle" size={18} color="#2E7D32" style={styles.checkIcon} />}
          </TouchableOpacity>

          <TouchableOpacity style={styles.attachmentBtn} onPress={() => router.push('/contacts')}>
            <Ionicons name="people" size={28} color={currentDraft.contact ? '#2E7D32' : '#005BBB'} />
            <Text style={[styles.attachmentText, currentDraft.contact && { color: '#2E7D32' }]}>Contact</Text>
            {currentDraft.contact && <Ionicons name="checkmark-circle" size={18} color="#2E7D32" style={styles.checkIcon} />}
          </TouchableOpacity>
        </View>

        {/* Display the actual attached data values so the user can see them */}
        {(currentDraft.location || currentDraft.contact || currentDraft.photoUri) && (
          <View style={styles.attachedDataBox}>
            {currentDraft.location && (
              <Text style={styles.attachedDataText}>📍 Lat: {currentDraft.location.latitude.toFixed(4)}, Lng: {currentDraft.location.longitude.toFixed(4)}</Text>
            )}
            {currentDraft.contact && (
              <Text style={styles.attachedDataText}>👥 {currentDraft.contact.name || 'Contact'} ({currentDraft.contact.number})</Text>
            )}
            {currentDraft.photoUri && (
              <Text style={styles.attachedDataText}>📷 Photo Attached</Text>
            )}
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.submitBtn} onPress={validateAndProceed}>
        <Text style={styles.submitBtnText}>Preview & Submit</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 20, paddingBottom: 40 },
  pageTitle: { fontSize: 28, fontWeight: 'bold', color: '#111', marginBottom: 5 },
  pageSubtitle: { fontSize: 14, color: '#666', marginBottom: 25 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 8 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#333',
  },
  inputError: { borderColor: '#D32F2F', borderWidth: 2 },
  errorText: { color: '#D32F2F', fontSize: 12, marginTop: 4 },
  textArea: { height: 100, textAlignVertical: 'top' },
  priorityContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  priorityBtn: {
    flex: 1, paddingVertical: 12, borderWidth: 1, borderColor: '#E0E0E0',
    borderRadius: 8, marginHorizontal: 4, alignItems: 'center', backgroundColor: '#fff',
  },
  priorityBtnActive: { borderColor: '#005BBB', backgroundColor: '#E6F0FA' },
  priorityText: { fontSize: 14, fontWeight: '600', color: '#666' },
  priorityTextActive: { color: '#005BBB' },
  submitBtn: {
    backgroundColor: '#005BBB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#005BBB', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  attachmentsContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  attachmentBtn: {
    flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E0E0E0', 
    borderRadius: 12, paddingVertical: 15, marginHorizontal: 4, 
    alignItems: 'center', justifyContent: 'center'
  },
  attachmentText: { marginTop: 8, fontSize: 12, fontWeight: '600', color: '#005BBB' },
  checkIcon: { position: 'absolute', top: 5, right: 5 },
  attachedDataBox: { marginTop: 15, padding: 12, backgroundColor: '#E8F5E9', borderRadius: 8, borderWidth: 1, borderColor: '#C8E6C9' },
  attachedDataText: { fontSize: 13, color: '#2E7D32', marginBottom: 4, fontWeight: '500' },
});
