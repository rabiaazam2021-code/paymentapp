import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from '../../firebaseConfig';

export default function TransactionsScreen() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "transactions"), orderBy("timestamp", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTransactions(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Dynamic Calculation Logic
  const getSummary = () => {
    let income = 0;
    let expense = 0;
    transactions.forEach((t: any) => {
      const amount = parseFloat(t.amount.toString().replace(/[^0-9.-]+/g, ""));
      if (t.amount.toString().includes('+')) income += amount;
      else expense += Math.abs(amount);
    });
    return { income, expense };
  };

  const { income, expense } = getSummary();
  
  const filteredData = activeFilter === 'All' 
    ? transactions 
    : transactions.filter((t: any) => t.category === activeFilter);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Transactions</Text>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {['All', 'Income', 'Expense', 'Transfer'].map((filter) => (
          <TouchableOpacity 
            key={filter} 
            style={[styles.filterButton, activeFilter === filter && styles.activeFilter]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text style={styles.filterText}>{filter}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.label}>TOTAL INCOMES</Text>
          <Text style={[styles.amount, { color: '#4caf50' }]}>+${income.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.label}>TOTAL EXPENSE</Text>
          <Text style={[styles.amount, { color: '#ff5252' }]}>-${expense.toFixed(2)}</Text>
        </View>
      </View>

      {/* Dynamic Grouped Transactions List */}
      {loading ? (
        <ActivityIndicator size="large" color="#1a73e8" />
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item, index }) => (
            <>
              {(index === 0 || item.date !== filteredData[index - 1].date) && (
                <Text style={styles.dateHeader}>{item.date}</Text>
              )}
              <View style={styles.item}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={styles.iconBox}><Ionicons name={item.icon as any} size={20} color="white" /></View>
                  <View>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.category}>{item.category}</Text>
                  </View>
                </View>
                <Text style={[styles.amount, { color: item.amount.toString().includes('+') ? '#4caf50' : '#ff5252' }]}>
                  {item.amount}
                </Text>
              </View>
            </>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a1020', padding: 20, paddingTop: 60 },
  header: { color: 'white', fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  filterRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  filterButton: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, backgroundColor: '#162033' },
  activeFilter: { backgroundColor: '#1a73e8' },
  filterText: { color: 'white', fontSize: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  summaryCard: { backgroundColor: '#162033', padding: 20, borderRadius: 15, width: '47%' },
  label: { color: '#888', fontSize: 10, marginBottom: 5 },
  amount: { fontSize: 16, fontWeight: 'bold' },
  dateHeader: { color: '#888', fontSize: 12, marginBottom: 10, marginTop: 10 },
  item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  iconBox: { backgroundColor: '#162033', padding: 12, borderRadius: 12, marginRight: 15 },
  title: { color: 'white', fontWeight: 'bold' },
  category: { color: '#888', fontSize: 12 }
});