import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from '../../firebaseConfig'; // Ensure this path is correct

const DATA = [
  { id: '1', title: 'Apple Store', amount: '-$129.00', icon: 'logo-apple' },
  { id: '2', title: 'Salary Deposit', amount: '+$4,200.00', icon: 'briefcase' },
];

export default function HomeScreen() {
  const [balance, setBalance] = useState('0.00');
  const [loading, setLoading] = useState(true);

  // 1. Firebase se data fetch karna
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Hum 'users' collection mein 'alex' ka doc check kar rahe hain
        const docRef = doc(db, "users", "alex");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setBalance(docSnap.data().totalBalance.toString());
        } else {
          // Agar doc nahi hai, toh pehli baar create kar rahe hain
          await setDoc(docRef, { totalBalance: 24580.00 });
          setBalance('24580.00');
        }
      } catch (error) {
        console.error("Error fetching balance: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Good Morning, Alex 👋</Text>

      {/* Balance Card - Dynamic Data */}
      <View style={styles.balanceCard}>
        <Text style={styles.label}>Total Balance</Text>
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.balance}>${balance}</Text>
        )}
        
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="paper-plane" size={18} color="white" />
            <Text style={styles.btnText}> Send</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Recent Transactions</Text>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.transactionItem}>
            <Text style={styles.transactionTitle}>{item.title}</Text>
            <Text style={styles.amount}>{item.amount}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a1020', padding: 20, paddingTop: 60 },
  greeting: { color: 'white', fontSize: 18, marginBottom: 20 },
  balanceCard: { backgroundColor: '#1a73e8', padding: 25, borderRadius: 20 },
  label: { color: '#e0e0e0' },
  balance: { color: 'white', fontSize: 32, fontWeight: 'bold', marginVertical: 10 },
  buttonRow: { flexDirection: 'row', marginTop: 10 },
  actionButton: { flexDirection: 'row', backgroundColor: '#0056b3', padding: 12, borderRadius: 10, alignItems: 'center', width: 100 },
  btnText: { color: 'white', fontWeight: '600', marginLeft: 5 },
  sectionTitle: { color: 'white', fontSize: 16, marginTop: 30, marginBottom: 15 },
  transactionItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  transactionTitle: { color: 'white' },
  amount: { color: 'white', fontWeight: 'bold' }
});