import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [darkTheme, setDarkTheme] = React.useState(false);
  const [notifications, setNotifications] = React.useState(true);
  const [locationTracking, setLocationTracking] = React.useState(true);

  const containerBg = darkTheme ? '#121212' : '#F8F9FA';
  const cardBg = darkTheme ? '#1E1E1E' : '#fff';
  const textColor = darkTheme ? '#FFF' : '#333';
  const subTextColor = darkTheme ? '#AAA' : '#555';
  const borderColor = darkTheme ? '#333' : '#E0E0E0';

  return (
    <View style={[styles.container, { backgroundColor: containerBg }]}>
      <Text style={styles.headerTitle}>App Preferences</Text>
      
      <View style={[styles.section, { backgroundColor: cardBg, borderColor }]}>
        <View style={[styles.settingRow, { borderBottomColor: borderColor }]}>
          <View style={styles.settingLeft}>
            <Ionicons name="moon-outline" size={24} color={subTextColor} />
            <Text style={[styles.settingText, { color: textColor }]}>Dark Theme</Text>
          </View>
          <Switch
            value={darkTheme}
            onValueChange={setDarkTheme}
            trackColor={{ false: '#767577', true: '#005BBB' }}
          />
        </View>

        <View style={[styles.settingRow, { borderBottomColor: borderColor }]}>
          <View style={styles.settingLeft}>
            <Ionicons name="notifications-outline" size={24} color={subTextColor} />
            <Text style={[styles.settingText, { color: textColor }]}>Push Notifications</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#767577', true: '#005BBB' }}
          />
        </View>

        <View style={[styles.settingRow, { borderBottomWidth: 0 }]}>
          <View style={styles.settingLeft}>
            <Ionicons name="location-outline" size={24} color={subTextColor} />
            <Text style={[styles.settingText, { color: textColor }]}>Location Tracking</Text>
          </View>
          <Switch
            value={locationTracking}
            onValueChange={setLocationTracking}
            trackColor={{ false: '#767577', true: '#005BBB' }}
          />
        </View>
      </View>

      <Text style={styles.headerTitle}>Support</Text>

      <View style={[styles.section, { backgroundColor: cardBg, borderColor }]}>
        <TouchableOpacity style={[styles.linkRow, { borderBottomColor: borderColor }]}>
          <Text style={[styles.linkText, { color: textColor }]}>Help Center</Text>
          <Ionicons name="open-outline" size={20} color={subTextColor} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.linkRow, { borderBottomWidth: 0 }]}>
          <Text style={[styles.linkText, { color: textColor }]}>Privacy Policy</Text>
          <Ionicons name="open-outline" size={20} color={subTextColor} />
        </TouchableOpacity>
      </View>
      
      <Text style={styles.version}>App Version 1.0.0 (Build 54)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 20 },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#888', marginTop: 20, marginBottom: 10, textTransform: 'uppercase' },
  section: { backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#E0E0E0' },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  settingLeft: { flexDirection: 'row', alignItems: 'center' },
  settingText: { fontSize: 16, color: '#333', marginLeft: 15 },
  linkRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  linkText: { fontSize: 16, color: '#333' },
  version: { textAlign: 'center', marginTop: 40, color: '#AAA', fontSize: 12 },
});
