// Conexión con Firebase (el mismo proyecto fp451 del P2).
// Uso el SDK de JavaScript de Firebase: funciona en Expo Go, en la web
// y en CodeSandbox sin compilar nada nativo. La app solo lee, así que basta
// con Firestore Lite: lecturas sueltas (getDocs, getDoc), sin escuchas en tiempo real
// ni caché sin conexión, y mucho más ligera que el Firestore completo.
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore/lite';

// Estos datos son públicos: van en cualquier app web de Firebase.
// Lo que protege los datos son las reglas de Firestore.
const firebaseConfig = {
  apiKey: 'AIzaSyCSdDusyGXa5uLM08nuYZ3wfVGc52SgzgI',
  authDomain: 'fp451-9b6d0.firebaseapp.com',
  projectId: 'fp451-9b6d0',
  storageBucket: 'fp451-9b6d0.firebasestorage.app',
  messagingSenderId: '1085320779545',
  appId: '1:1085320779545:web:cf07130c566b7d503f5788',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
