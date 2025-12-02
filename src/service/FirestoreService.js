import { db } from "/firebaseConfig";
import {
  collection, getDocs, getDoc, doc, query, where, addDoc, writeBatch
} from "firebase/firestore";



const productsCollection = collection(db, "products");

export async function fetchAllProducts() {
  const snap = await getDocs(productsCollection);
  return snap.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function fetchProductById(id) {
  const docRef = doc(db, "products", id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) throw new Error("Producto no encontrado");
  return { id: docSnap.id, ...docSnap.data() };
}

export async function fetchProductsByCategory(category) {
  const q = query(productsCollection, where("category", "==", category));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}


export async function createOrder(order) {

  const ordersCol = collection(db, "orders");
  const batch = writeBatch(db);

  const orderRef = await addDoc(ordersCol, {
    ...order,
    createdAt: new Date()
  });
  return orderRef.id;
}
