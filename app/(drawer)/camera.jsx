import React, { useState, useRef, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SurveyContext } from '../../context/SurveyContext';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const cameraRef = useRef(null);
  const router = useRouter();
  const { updateDraft, currentDraft } = useContext(SurveyContext);

  useEffect(() => {
    if (currentDraft.photoUri && !photo) {
      setPhoto({ uri: currentDraft.photoUri });
    }
  }, [currentDraft.photoUri, photo]);

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#005BBB" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Ionicons name="camera-outline" size={64} color="#CCC" style={{ marginBottom: 20 }} />
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <TouchableOpacity style={styles.btn} onPress={requestPermission}>
          <Text style={styles.btnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      setLoading(true);
      try {
        const photoData = await cameraRef.current.takePictureAsync({ quality: 0.7 });
        const time = new Date().toLocaleString();
        setPhoto({ ...photoData, captureTime: time });
        updateDraft('photoUri', photoData.uri);
      } catch (_error) {
        Alert.alert('Error', 'Failed to take picture.');
      }
      setLoading(false);
    }
  };

  const confirmDelete = () => {
    Alert.alert('Delete Photo', 'Are you sure you want to delete this photo?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => {
          setPhoto(null);
          updateDraft('photoUri', null);
        }
      },
    ]);
  };

  const saveAndGoBack = () => {
    router.back();
  };

  if (photo) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photo.uri }} style={styles.preview} />
        {photo.captureTime && (
          <View style={styles.timestampOverlay}>
            <Text style={styles.timestampText}>{photo.captureTime}</Text>
          </View>
        )}
        <View style={styles.previewActions}>
          <TouchableOpacity style={styles.actionBtn} onPress={confirmDelete}>
            <Ionicons name="trash" size={28} color="#FFF" />
            <Text style={styles.actionText}>Delete</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#005BBB' }]} onPress={saveAndGoBack}>
            <Ionicons name="checkmark-circle" size={28} color="#FFF" />
            <Text style={styles.actionText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView 
        style={styles.camera} 
        ref={cameraRef}
        onCameraReady={() => setCameraReady(true)}
      >
        {!cameraReady && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#fff" />
            <Text style={{color: '#fff', marginTop: 10}}>Initializing Camera...</Text>
          </View>
        )}
        <View style={styles.cameraControls}>
          <TouchableOpacity 
            style={[styles.captureBtn, loading && styles.captureBtnDisabled]} 
            onPress={takePicture}
            disabled={loading || !cameraReady}
          >
            {loading ? <ActivityIndicator color="#005BBB" /> : <View style={styles.captureInner} />}
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8F9FA', padding: 20 },
  message: { textAlign: 'center', fontSize: 16, marginBottom: 20, color: '#333' },
  btn: { backgroundColor: '#005BBB', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  camera: { flex: 1 },
  loadingOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  cameraControls: { flex: 1, backgroundColor: 'transparent', flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: 40 },
  captureBtn: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
  captureBtnDisabled: { opacity: 0.5 },
  captureInner: { width: 60, height: 60, borderRadius: 30, borderWidth: 2, borderColor: '#000' },
  preview: { flex: 1, resizeMode: 'contain' },
  timestampOverlay: { position: 'absolute', bottom: 120, alignSelf: 'center', backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },
  timestampText: { color: '#fff', fontSize: 14 },
  previewActions: { position: 'absolute', bottom: 40, flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' },
  actionBtn: { alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 30 },
  actionText: { color: '#fff', marginTop: 5, fontSize: 12, fontWeight: 'bold' },
});
