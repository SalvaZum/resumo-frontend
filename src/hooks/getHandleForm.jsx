import { useState } from "react";
import { subirDatosIniciales } from "../firebase";

export function useHandleForm(){
    const [title, setTitle] = useState("");
    const [uni, setUni] = useState("");
    const [price, setPrice] = useState(""); 
    const [año, setAño] = useState("");
    const [url, setUrl] = useState("");
    const [urlPDF, setUrlPDF] = useState("");

    // Estado para los módulos y sus listas de temas
    const [nombreModulo, setNombreModulo] = useState("");
    const [temasTexto, setTemasTexto] = useState("");
    const [contenido, setContenido] = useState({});

    const agregarModulo = (e) => {
      e.preventDefault();
      const clave = nombreModulo.trim();
      if (!clave) return;

      const listaTemas = temasTexto
        .split(",")
        .map((tema) => tema.trim())
        .filter(Boolean);

      setContenido((prev) => ({
        ...prev,
        [clave]: listaTemas,
      }));

      setNombreModulo("");
      setTemasTexto("");
    };

    const eliminarModulo = (clave) => {
      setContenido((prev) => {
        const copia = { ...prev };
        delete copia[clave];
        return copia;
      });
    };

    const handleSubmit = (e) => {
      e.preventDefault();

      const nuevoResumen = {
        title: title.trim(),
        uni: uni.trim(),
        price: Number(price) || 0,
        año: año.trim(),
        url: url.trim(),
        urlPDF: urlPDF.trim(),
        contenido,
      };

      subirDatosIniciales(nuevoResumen);
    };

   return {
    fields: {
      title,
      setTitle,
      uni,
      setUni,
      price,
      setPrice,
      año,
      setAño,
      url,
      setUrl,
      urlPDF,
      setUrlPDF,
    },
    modulos: {
      nombreModulo,
      setNombreModulo,
      temasTexto,
      setTemasTexto,
      contenido,
      agregarModulo,
      eliminarModulo,
    },
    handleSubmit,
  };
}