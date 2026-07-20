import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SurveyContext } from '../../context/SurveyContext';

export default function LocationScreen() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(true);
  const { updateDraft } = useContext(SurveyContext);
  const router = useRouter();

  useEffect(() => {
    fetchLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchLocation = async () => {
    setLoading(true);
    setErrorMsg(null);
    let { status } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      setErrorMsg('Permission to access location was denied');
      setLoading(false);
      return;
    }

    try {
      // Step 1: Try to get the last known location (instant, works indoors, doesn't need fresh GPS lock)
      let loc = await Location.getLastKnownPositionAsync({
        maxAge: 60000 // Accept location if it's within the last 60 seconds
      });
      
      // Step 2: If no recent location, try to get a fresh one but with Balanced accuracy so it doesn't timeout
      if (!loc) {
        loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      }
      
      if (loc) {
        setLocation(loc);
        updateDraft('location', {
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          accuracy: loc.coords.accuracy,
        });
      } else {
        throw new Error('Location is null');
      }
    } catch (_e) {
      Alert.alert(
        'GPS Signal Lost',
        'Could not fetch your real location. Please ensure Location Services (GPS) are turned ON in your phone settings and try again outside.'
      );
      setErrorMsg('Make sure your phone GPS is turned ON.');
    }
    setLoading(false);
  };

  const copyToClipboard = async () => {
    if (location) {
      const text = `Lat: ${location.coords.latitude}, Lng: ${location.coords.longitude}`;
      await Clipboard.setStringAsync(text);
      Alert.alert('Success', 'Location copied to clipboard');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="location" size={60} color="#005BBB" style={styles.icon} />
        
        {loading && <ActivityIndicator size="large" color="#005BBB" style={{ marginVertical: 20 }} />}
        
        {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}
        
        {!loading && location && (
          <View style={styles.dataContainer}>
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Latitude:</Text>
              <Text style={styles.dataValue}>{location.coords.latitude.toFixed(6)}</Text>
            </View>
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Longitude:</Text>
              <Text style={styles.dataValue}>{location.coords.longitude.toFixed(6)}</Text>
            </View>
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Accuracy:</Text>
              <Text style={styles.dataValue}>± {location.coords.accuracy.toFixed(2)} meters</Text>
            </View>
          </View>
        )}

        <View style={styles.actions}>
          <TouchableOpacity style={styles.btnOutline} onPress={fetchLocation} disabled={loading}>
            <Ionicons name="refresh" size={20} color="#005BBB" />
            <Text style={styles.btnOutlineText}>Refresh</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnPrimary} onPress={copyToClipboard} disabled={!location}>
            <Ionicons name="copy-outline" size={20} color="#fff" />
            <Text style={styles.btnPrimaryText}>Copy</Text>
          </TouchableOpacity>
        </View>
      </View>

      {location && (
        <TouchableOpacity style={styles.saveBtn} onPress={() => router.back()}>
          <Text style={styles.saveBtnText}>Attach to Survey & Go Back</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 20, justifyContent: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 30, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  icon: { marginBottom: 20 },
  errorText: { color: '#D32F2F', fontSize: 16, textAlign: 'center', marginVertical: 20 },
  dataContainer: { width: '100%', marginBottom: 30 },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  dataLabel: { fontSize: 16, color: '#666', fontWeight: '500' },
  dataValue: { fontSize: 16, color: '#111', fontWeight: 'bold' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  btnOutline: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 12, borderWidth: 1, borderColor: '#005BBB', borderRadius: 8, marginRight: 10 },
  btnOutlineText: { color: '#005BBB', fontWeight: 'bold', marginLeft: 8 },
  btnPrimary: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 12, backgroundColor: '#005BBB', borderRadius: 8, marginLeft: 10 },
  btnPrimaryText: { color: '#fff', fontWeight: 'bold', marginLeft: 8 },
  saveBtn: { marginTop: 30, backgroundColor: '#2E7D32', padding: 16, borderRadius: 12, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
