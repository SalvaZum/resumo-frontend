import { useState } from "react";

export function useSearchFilters({ listaResumenes }){
    const [busqueda, setBusqueda] = useState("")
    const [checkbox, setCheckbox] = useState([])

    function handleCheckbox(e){
        const valor = e.target.value;
        if (e.target.checked){
            setCheckbox([...checkbox, valor]);
        }else{
            setCheckbox(checkbox.filter(box =>box !== valor))
        }
    }

    const resuemenesFiltrados = listaResumenes.filter((item)=>{
        const buscador = item.title.toLowerCase().includes(busqueda.toLowerCase()) || item.uni.toLowerCase().includes(busqueda.toLowerCase());
        const checkBox = checkbox.length === 0 || checkbox.some(box => item.uni.toLowerCase() === box.toLowerCase());

        return buscador && checkBox
    });

    return { setBusqueda, handleCheckbox, resuemenesFiltrados }
}