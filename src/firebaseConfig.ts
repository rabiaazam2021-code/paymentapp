import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Yahan apni woh keys paste karein jo Console se mili thi
const firebaseConfig = {
  apiKey: "AIzaSyDl8iEVL6-744jOyxR4a4wWg0DLFFqZA7c",
  authDomain: "paymentapp-55fd3.firebaseapp.com",
  projectId: "paymentapp-55fd3",
  storageBucket: "paymentapp-55fd3.firebasestorage.app",
  messagingSenderId: "620437664817",
  appId: "1:620437664817:web:b926c57d5feb0e8ca49110",
  measurementId: "G-JTB7FS3KN8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);