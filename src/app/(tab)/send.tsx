import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from '../../firebaseConfig';

// Updated Contacts Mapping with your new files
const CONTACTS = [
  { name: 'Rabia', img: require('../../../assets/images/Rabia (2).jpeg') },
  { name: 'Sajid', img: require('../../../assets/images/Sajid.jpeg') },
  { name: 'Wajid', img: require('../../../assets/images/wajid use.jpeg') },
  { name: 'Ali', img: require('../../../assets/images/Ali.jpeg') },
  { name: 'Rubi', img: require('../../../assets/images/Rubi.jpeg') },
];

export default function SendMoneyScreen() {
  const [amount, setAmount] = useState('0.00');

  const handlePress = (num: string | number) => {
    setAmount((prev) => {
      if (num === '⌫') {
        return prev.length <= 1 ? '0.00' : prev.slice(0, -1);
      }
      if (prev === '0.00') return String(num);
      return prev + num;
    });
  };

  const handleSendMoney = async () => {
    try {
      const userRef = doc(db, "users", "alex");
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        const currentBalance = userSnap.data().totalBalance;
        const amountToSend = parseFloat(amount);
        
        if (amountToSend <= 0) {
          Alert.alert("Error", "Please enter a valid amount");
          return;
        }

        if (currentBalance >= amountToSend) {
          await updateDoc(userRef, { totalBalance: currentBalance - amountToSend });
          Alert.alert("Success", `Transaction Successful! Sent $${amount}`);
          setAmount('0.00');
        } else {
          Alert.alert("Error", "Insufficient Balance!");
        }
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong. Try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Send Money</Text>
      
      <Text style={styles.label}>Recent Contacts</Text>
      {/* Contact Images List */}
      <View style={styles.contactsRow}>
        {CONTACTS.map((contact, index) => (
          <View key={index} style={styles.avatarContainer}>
            <Image source={contact.img} style={styles.avatar} />
            <Text style={styles.contactName}>{contact.name}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.amountText}>${amount}</Text>

      <View style={styles.numpad}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0, '⌫'].map((num, i) => (
          <TouchableOpacity key={i} style={styles.numButton} onPress={() => handlePress(num)}>
            <Text style={styles.numText}>{num}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.sendButton} onPress={handleSendMoney}>
        <Text style={styles.sendButtonText}>Send Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a1020', padding: 20, paddingTop: 60 },
  header: { color: 'white', fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  label: { color: '#a0a0a0', marginBottom: 15 },
  contactsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 40 },
  avatarContainer: { alignItems: 'center' },
  avatar: { width: 55, height: 55, borderRadius: 27.5, backgroundColor: '#162033' },
  contactName: { color: 'white', marginTop: 8, fontSize: 12 },
  amountText: { color: 'white', fontSize: 48, fontWeight: 'bold', textAlign: 'center', marginVertical: 30 },
  numpad: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', width: '100%' },
  numButton: { width: '33%', paddingVertical: 20, alignItems: 'center' },
  numText: { color: 'white', fontSize: 24 },
  sendButton: { position: 'absolute', bottom: 30, left: 20, right: 20, backgroundColor: '#1a73e8', padding: 20, borderRadius: 15, alignItems: 'center' },
  sendButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});