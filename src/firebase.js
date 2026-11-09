// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { doc, setDoc, getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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

const listaResumenes = [
    { 
        id: 1, 
        title: "Algebra Lineal", 
        uni: "UTN", 
        price: 2500, 
        año: "Primer año", 
        url: "/src/assets/materia/algebra.png", 
        contenido: {
            "Matrices y Determinantes": ["Operaciones básicas", "Propiedades de determinantes", "Matriz inversa"], 
            "Sistemas de Ecuaciones Lineales": ["Método de Gauss-Jordan", "Teorema de Rouché-Frobenius", "Sistemas homogéneos"],
            "Espacios Vectoriales": ["Subespacios", "Independencia lineal", "Base y dimensión"]
        } 
    },
    { 
        id: 2, 
        title: "Analisis Matematico II", 
        uni: "UNC", 
        price: 3200, 
        año: "Segundo año", 
        url: "/src/assets/materia/algebra.png", 
        contenido: {
            "Funciones de Varias Variables": ["Límites y continuidad", "Derivadas parciales", "Vector gradiente"], 
            "Integrales Múltiples": ["Integrales dobles", "Cambio de variables (Polares)", "Integrales triples"]
        } 
    },
    { 
        id: 3, 
        title: "Fisica I", 
        uni: "UCC", 
        price: 2800, 
        año: "Primer año", 
        url: "/src/assets/materia/algebra.png", 
        contenido: {
            "Cinemática": ["Movimiento rectilíneo uniforme", "Tiro parabólico", "Movimiento circular"], 
            "Dinámica y Energía": ["Leyes de Newton", "Trabajo y potencia", "Conservación de la energía mecánica"]
        } 
    },
    { 
        id: 4, 
        title: "Sistemas Operativos", 
        uni: "UTN", 
        price: 3500, 
        año: "Tercer año", 
        url: "/src/assets/materia/algebra.png", 
        contenido: {
            "Gestión de Procesos": ["Estados del proceso", "Planificación de CPU", "Hilos y concurrencia"], 
            "Gestión de Memoria": ["Paginación y segmentación", "Memoria virtual", "Algoritmos de reemplazo"]
        } 
    },
    { 
        id: 5, 
        title: "Bases de Datos I", 
        uni: "Siglo 21", 
        price: 3000, 
        año: "Segundo año", 
        url: "/src/assets/materia/algebra.png", 
        contenido: {
            "Modelo Entidad-Relación": ["Entidades y atributos", "Relaciones y cardinalidad", "Diagramas DER"], 
            "Lenguaje SQL": ["Consultas SELECT", "Joins y agrupamientos", "DDL y DML"]
        } 
    },
    { 
        id: 6, 
        title: "Química General", 
        uni: "UNC", 
        price: 2200, 
        año: "Primer año", 
        url: "/src/assets/materia/algebra.png", 
        contenido: {
            "Estructura Atómica": ["Tabla periódica", "Enlaces químicos", "Geometría molecular"], 
            "Estequiometría": ["Reactivo limitante", "Rendimiento de reacción", "Soluciones y concentración"]
        } 
    }
];

export async function subirDatosIniciales() {
  try {
    for (const item of listaResumenes) {
      // Creamos/actualizamos cada documento en la colección "resumenes" usando su id como identificador
      await setDoc(doc(db, "resumenes", String(item.id)), item);
    }
    console.log("¡Todos los datos se subieron a Firebase con éxito!");
    alert("¡Datos subidos correctamente a Firestore!");
  } catch (error) {
    console.error("Error al subir los datos: ", error);
    alert("Hubo un error al subir los datos. Revisa la consola.");
  }
}