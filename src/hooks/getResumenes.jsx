import { useState, useEffect } from 'react' 
import { obtenerResumenes, obtenerResumenesLimitados } from "../firebase.js";

export function useObtenerResumenes(){
    const [listaResumenes, setListaResumenes] = useState([]);

    useEffect(()=>{
        const cargarDatos = async ()=>{
            const datos = await obtenerResumenes();
            setListaResumenes(datos)
        }
        cargarDatos();
    }, [listaResumenes])

    // Para eliminar de la lista
    const eliminarDeLaLista = (id) => {
        setListaResumenes((prev) => prev.filter((item) => item.id !== id))
    }

    return { listaResumenes, eliminarDeLaLista }
}

export function useObtenerResumenesLimitados(){
    const [listaResumenes, setListaResumenes] = useState([]);
    
    useEffect(() => {
        const cargarDatos = async () => {
            const datos = await obtenerResumenesLimitados();
            setListaResumenes(datos);
        };

        cargarDatos();
    }, []);

    return { listaResumenes }
}