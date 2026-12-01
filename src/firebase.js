// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { collection, addDoc, setDoc, getFirestore, getDocs, query, limit, doc, deleteDoc } from "firebase/firestore";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAjPR2qlBqzHfIbZWMN64wEf9XCxI51VRQ",
  authDomain: "resumo-15caf.firebaseapp.com",
  projectId: "resumo-15caf",
  storageBucket: "resumo-15caf.firebasestorage.app",
  messagingSenderId: "501908314310",
  appId: "1:501908314310:web:8db7224dc847ee32c21fc7",
  measurementId: "G-QK1P9CCYZD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// INICIO DE SESION
export const auth = getAuth(app);
export const login = (email, pass) => signInWithEmailAndPassword(auth, email, pass);
export const logout = () => signOut(auth);
export { onAuthStateChanged };

export async function subirDatosIniciales(listaResumenes) {
  try {
    await addDoc(collection(db, "resumenes"), listaResumenes);
    console.log("¡Todos los datos se subieron a Firebase con éxito!");
    alert("¡Datos subidos correctamente a Firestore!");
  } catch (error) {
    console.error("Error al subir los datos: ", error);
    alert("Hubo un error al subir los datos. Revisa la consola.");
  }
}

export const obtenerResumenes = async () => {
 try {
     const querySnapshot = await getDocs(collection(db, "resumenes"));
     return querySnapshot.docs.map(doc => ({
        id: doc.id,
         ...doc.data()
     }));
  } catch (error) {
      console.error("Error al obtener los resúmenes: ", error);
      return []
  }
};

export const obtenerResumenesLimitados = async () => {
  try {
      const q = query(collection(db, "resumenes"), limit(4))
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
      }));
  } catch (error) {
      console.error("Error al obtener los resúmenes: ", error);
      return []
  }
};

export const eliminarResumen = async (id)=>{
  try{
    await deleteDoc(doc(db, "resumenes", String(id)));
    alert("Se elimino correctamente")
    return true
  }catch (err){
    alert("No se elimino correctamente")
    console.log(err)
    return false
  }
}