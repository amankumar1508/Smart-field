import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { SurveyContext } from '../../context/SurveyContext';
import { useRouter } from 'expo-router';

export default function ClipboardScreen() {
  const [clipboardData, setClipboardData] = useState('');
  const { currentDraft, updateDraft } = useContext(SurveyContext);
  const router = useRouter();

  const pasteFromClipboard = async () => {
    const text = await Clipboard.getStringAsync();
    setClipboardData(text);
  };

  const copySurveyID = async () => {
    // Generate a temporary ID for the draft if it doesn't have one
    const id = currentDraft.id || 'DRAFT-' + Math.floor(Math.random() * 10000);
    await Clipboard.setStringAsync(id);
    Alert.alert('Copied', `Survey ID ${id} copied to clipboard`);
  };

  const copyContact = async () => {
    if (currentDraft.contact && currentDraft.contact.number) {
      await Clipboard.setStringAsync(currentDraft.contact.number);
      Alert.alert('Copied', 'Contact number copied to clipboard');
    } else {
      Alert.alert('No Contact', 'Attach a contact in the survey first.');
    }
  };

  const copyLocation = async () => {
    if (currentDraft.location) {
      const text = `Lat: ${currentDraft.location.latitude}, Lng: ${currentDraft.location.longitude}`;
      await Clipboard.setStringAsync(text);
      Alert.alert('Copied', 'Location copied to clipboard');
    } else {
      Alert.alert('No Location', 'Attach a location in the survey first.');
    }
  };

  const clearClipboardData = () => {
    setClipboardData('');
  };

  const saveNotesToDraft = () => {
    const combinedNotes = currentDraft.notes ? currentDraft.notes + '\n' + clipboardData : clipboardData;
    updateDraft('notes', combinedNotes);
    Alert.alert('Saved', 'Notes have been appended to your survey draft.', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Clipboard Manager</Text>
      
      <View style={styles.actionGrid}>
        <TouchableOpacity style={styles.actionBtn} onPress={copySurveyID}>
          <Ionicons name="barcode-outline" size={24} color="#005BBB" />
          <Text style={styles.actionText}>Copy ID</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionBtn} onPress={copyContact}>
          <Ionicons name="call-outline" size={24} color="#005BBB" />
          <Text style={styles.actionText}>Copy Contact</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={copyLocation}>
          <Ionicons name="map-outline" size={24} color="#005BBB" />
          <Text style={styles.actionText}>Copy Location</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.pasteSection}>
        <View style={styles.pasteHeader}>
          <Text style={styles.subtitle}>Notes / Clipboard Text</Text>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity onPress={pasteFromClipboard} style={styles.smallBtn}>
              <Ionicons name="clipboard-outline" size={16} color="#005BBB" />
              <Text style={styles.smallBtnText}>Paste</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={clearClipboardData} style={[styles.smallBtn, { backgroundColor: '#FFEBEE', marginLeft: 8 }]}>
              <Ionicons name="trash-outline" size={16} color="#D32F2F" />
              <Text style={[styles.smallBtnText, { color: '#D32F2F' }]}>Clear</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TextInput
          style={styles.textArea}
          multiline
          numberOfLines={8}
          placeholder="Paste or type notes here..."
          value={clipboardData}
          onChangeText={setClipboardData}
        />
      </View>

      <TouchableOpacity 
        style={[styles.saveBtn, !clipboardData.trim() && styles.saveBtnDisabled]} 
        onPress={saveNotesToDraft}
        disabled={!clipboardData.trim()}
      >
        <Ionicons name="save-outline" size={20} color="#fff" />
        <Text style={styles.saveBtnText}>Save Notes to Survey</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111', marginBottom: 20 },
  actionGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  actionBtn: { flex: 1, backgroundColor: '#fff', marginHorizontal: 4, paddingVertical: 15, borderRadius: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  actionText: { fontSize: 12, fontWeight: 'bold', color: '#333', marginTop: 8 },
  pasteSection: { backgroundColor: '#fff', borderRadius: 16, padding: 15, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  pasteHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  subtitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  smallBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E6F0FA', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  smallBtnText: { marginLeft: 4, fontSize: 12, fontWeight: 'bold', color: '#005BBB' },
  textArea: { backgroundColor: '#F8F9FA', borderRadius: 8, padding: 15, height: 150, textAlignVertical: 'top', fontSize: 16, color: '#333', borderWidth: 1, borderColor: '#E0E0E0' },
  saveBtn: { flexDirection: 'row', backgroundColor: '#005BBB', padding: 16, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 30 },
  saveBtnDisabled: { backgroundColor: '#A0BCE0' },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
});
