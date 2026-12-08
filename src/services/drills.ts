// Lectura de la colección `drills` de Firestore.
// En el P3 la app solo lee: el alta y la edición se hacen en la web del P2.
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Drill } from '../models/drill';

const COLLECTION = 'drills';

/** Lee todos los drills una vez, sin los retirados (retired: true), ordenados por nombre. */
export async function getDrills(): Promise<Drill[]> {
  const snapshot = await getDocs(collection(db, COLLECTION));
  const drills = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Drill).filter((drill) => !drill.retired);
  // Si a un documento le falta el nombre, se ordena como texto vacío en vez de romper la lista.
  return drills.sort((a, b) => (a.name ?? '').localeCompare(b.name ?? ''));
}
