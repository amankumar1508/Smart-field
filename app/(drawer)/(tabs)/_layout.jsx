import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ navigation }) => ({
        headerShown: true,
        headerStyle: { backgroundColor: '#005BBB' },
        headerTintColor: '#fff',
        headerLeft: () => (
          <Ionicons
            name="menu"
            size={28}
            color="#fff"
            style={{ marginLeft: 15 }}
            onPress={() => navigation.toggleDrawer()}
          />
        ),
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          height: 70,
          paddingBottom: 10,
          paddingTop: 5,
        },
        tabBarActiveTintColor: '#005BBB',
        tabBarInactiveTintColor: '#888',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600', paddingBottom: 5 },
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? { transform: [{ scale: 1.1 }] } : {}}>
              <Ionicons name={focused ? 'home' : 'home-outline'} color={color} size={size} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="new-survey"
        options={{
          title: 'New Survey',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? { transform: [{ scale: 1.1 }] } : {}}>
              <Ionicons name={focused ? 'add-circle' : 'add-circle-outline'} color={color} size={size + 4} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? { transform: [{ scale: 1.1 }] } : {}}>
              <Ionicons name={focused ? 'list' : 'list-outline'} color={color} size={size} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? { transform: [{ scale: 1.1 }] } : {}}>
              <Ionicons name={focused ? 'person' : 'person-outline'} color={color} size={size} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
