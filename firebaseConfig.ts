import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBrT29rzuQl7Yw6ylu8QuUYfkx_qwxPWJg",
  authDomain: "donald-s-portfolio.firebaseapp.com",
  projectId: "donald-s-portfolio",
  storageBucket: "donald-s-portfolio.firebasestorage.app",
  messagingSenderId: "911205781760",
  appId: "1:911205781760:web:530a439ccd9225959863e5",
  measurementId: "G-P00RWQMBSW"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);