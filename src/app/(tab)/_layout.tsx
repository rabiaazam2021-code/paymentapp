import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons'; // Expo mein pehle se hota hai

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false, // Kyunki design mein header nahi hai
      tabBarStyle: {
        backgroundColor: '#0a1020', // Dark background color
        borderTopWidth: 0,
        height: 60,
      },
      tabBarActiveTintColor: '#ffffff', // Active tab ka color
      tabBarInactiveTintColor: '#4a5568', // Inactive tab ka color
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="send"
        options={{
          title: 'Send',
          tabBarIcon: ({ color }) => <Ionicons name="send" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="cards"
        options={{
          title: 'Cards',
          tabBarIcon: ({ color }) => <Ionicons name="card" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}