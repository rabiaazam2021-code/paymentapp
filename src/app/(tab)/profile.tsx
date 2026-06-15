import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const menuItems = [
    { icon: 'person', title: 'Personal Information' },
    { icon: 'card', title: 'Linked Cards' },
    { icon: 'notifications', title: 'Notifications' },
    { icon: 'shield-checkmark', title: 'Security & Privacy' },
    { icon: 'help-circle', title: 'Help & Support' },
    { icon: 'log-out', title: 'Logout', color: '#ff5252' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Profile Avatar */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>
        <Text style={styles.name}>Alex Johnson</Text>
        <Text style={styles.premium}>Premium Member ⭐</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsRow}>
        {[{t:'128', l:'Transactions'}, {t:'$12.4K', l:'Sent'}, {t:'$9.8K', l:'Received'}].map((item, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={styles.statTitle}>{item.t}</Text>
            <Text style={styles.statLabel}>{item.l}</Text>
          </View>
        ))}
      </View>

      {/* Menu Options */}
      {menuItems.map((item, index) => (
        <TouchableOpacity key={index} style={styles.menuItem}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Ionicons name={item.icon as any} size={20} color={item.color || '#fff'} />
            <Text style={[styles.menuText, { color: item.color || '#fff' }]}>{item.title}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a1020', padding: 20, paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 30 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#1a73e8', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: 'white', fontSize: 32, fontWeight: 'bold' },
  name: { color: 'white', fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  premium: { color: '#fbbf24', fontSize: 12, marginTop: 5 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  statCard: { backgroundColor: '#162033', padding: 15, borderRadius: 15, width: '30%', alignItems: 'center' },
  statTitle: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  statLabel: { color: '#888', fontSize: 10, marginTop: 5 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#162033' },
  menuText: { marginLeft: 15, fontSize: 16 }
});