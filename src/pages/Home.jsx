import Hero from '../components/Hero';
import ContainerFacultad from "../components/Universidades"
import ContainerResumen from "../components/Resumen"
import BtnFilled from '../components/BtnFilled';
import IconCircle from '../components/IconCircle'
import { Link } from'react-router-dom';
import { useState } from "react"

function Home(){
    const [resumenSeleccionado, setResumenSeleccionado] = useState(null);
    const listaResumenes = [
        { 
            id: 1, 
            title: "Algebra Lineal", 
            uni: "UTN", 
            price: 2500, 
            año: "Primer año", 
            url: "/materia/algebra.png", 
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
            url: "/materia/algebra.png", 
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
            url: "/materia/algebra.png", 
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
            url: "/materia/algebra.png", 
            contenido: {
                "Gestión de Procesos": ["Estados del proceso", "Planificación de CPU", "Hilos y concurrencia"], 
                "Gestión de Memoria": ["Paginación y segmentación", "Memoria virtual", "Algoritmos de reemplazo"]
            } 
        },
    ];

    return (
        <>
            {/* HERO */}
            <Hero></Hero>
            {/* CONTENIDO PRINCIPAK */}
            <section className='bg-linear-to-tr from-indigo-100 to-white p-10'>
                {/* { EXPLORAR POR UNIVERSIDAD } */}
                <p className='text-indigo-600 font-bold uppercase'>Explora por universidad</p>
                <h2 className='font-bold text-4xl'>Encontra resumenes de <span className='text-indigo-600'>tu facultad</span></h2>
                <ContainerFacultad></ContainerFacultad>

                {/* { RESUMENES DESTACADOS } */}
                <p className='text-indigo-600 font-bold uppercase'>Resumenes destacados</p>
                <div className='flex flex-col md:flex-row items-center'>
                    <h2 className='font-bold text-4xl my-4 md:my-0'>Lo <span className='text-indigo-600'>mas buscado</span> por estudiantes</h2>
                    <Link to="/catalogo" className='text-indigo-600 font-bold me-auto md:me-0 md:ms-auto'>Ver todos →</Link>
                </div>

                <ContainerResumen 
                    resumenes={listaResumenes}
                    resumenSeleccionado={resumenSeleccionado}
                    setResumenSeleccionado={setResumenSeleccionado}
                ></ContainerResumen>

                {/* { SOLITICAR RESUMEN } */}
                <div className='bg-[#0C0014] flex flex-col md:flex-row rounded-2xl relative overflow-hidden'>
                    {/* {LUCES} */}
                    <div className="absolute -bottom-50 -left-20 w-80 h-80 rounded-full bg-blue-600/30 blur-[120px] pointer-events-none" />
                    <div className="absolute -top-50 -right-20 w-80 h-80 rounded-full bg-blue-600/30 blur-[120px] pointer-events-none" />

                    <div className='w-full md:w-1/2 px-6 py-8'>
                        <p className='text-indigo-500 text-sm font-semibold uppercase'>Hacemos resumenes a medida</p>
                        <h2 className='text-white text-3xl font-bold'>¿No encontras el tema que <span className='text-indigo-400'>necesitas ?</span></h2>
                        <p className='text-white my-5'>Nosotros lo hacemos por vos. Envianos el material de tu catedra y te entregamos un resumen claro, completo y listo para estuidar</p>
                        <BtnFilled text="Solicitar resumen →" url="https://wa.me/5493517545976"></BtnFilled>
                    </div>

                    <div className='w-full md:w-1/2 mb-5 gap-10 flex flex-col md:flex-row justify-evenly'>
                        <IconCircle icon="⌯⌲" text="1. Enviar el material" subtext="Apuntes, guias, PDF o fotos."></IconCircle>
                        <IconCircle icon="🗎" text="2. Lo resumimos por vos" subtext="Claro, ordenado y completo."></IconCircle>
                        <IconCircle icon="✉︎" text="3. Lo recibis en PDF" subtext="Listo para estudiar y rendir."></IconCircle>
                    </div> 
                </div>
            </section>
        </>
    )
}

export default Home