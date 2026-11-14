import ContainerResumen from "../components/Resumen.jsx"
import Detalle from '../components/Detalle.jsx'
import { useState, useEffect } from 'react'
import Pagination from "../components/Pagination.jsx"
import { db } from "../firebase.js"
import { getDocs, collection } from "firebase/firestore"

function Catalogo(){
    // LISTA DE RESUMENES
    const [resumenSeleccionado, setResumenSeleccionado] = useState(null);
    const [listaResumenes, setListaResumenes] = useState([]);

    useEffect(() => {
        const obtenerResumenes = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "resumenes"));
                const arrayResumenes = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                
                setListaResumenes(arrayResumenes);
            } catch (error) {
                console.error("Error al obtener los resúmenes: ", error);
            }
        };

        obtenerResumenes();
    }, []);
    
    // SISTEMA DE FILTRADO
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

    // PAGINATION
    const [current, setCurrentPage] = useState(1)
    const RESULTS_PER_PAGE = 8
    const totalPages = Math.ceil(resuemenesFiltrados.length / RESULTS_PER_PAGE)

    function onPageChange(page){
        setCurrentPage(page)
    }

    const pagesResults = resuemenesFiltrados.slice(
        (current - 1) * RESULTS_PER_PAGE,
        current * RESULTS_PER_PAGE
    )

    return(
        <>
            <main className="bg-linear-to-r from-violet-100 to-white">
                {/* { BARRA DE BUSQUEDA } */}
                <div className="flex flex-col md:flex-row bg-[#11001C] py-6 px-8 relative overflow-hidden">
                    <div className="absolute -top-20 right-0 h-64 w-64 bg-violet-500/70 blur-3xl"></div>
                    <div className="absolute -bottom-20 left-0 h-32 w-32 bg-violet-500/70 blur-3xl"></div>
                    <div className="w-full md:w-1/2 z-10">
                        <Detalle text="✦ Catalogo de resumenes"></Detalle>
                        <h1 className="text-white font-bold text-3xl mt-3">Encontra el resumende <span className="text-indigo-500">tu materia</span></h1>
                        <p className="text-violet-100">Filtra por universidad o busca directamente lo que necesitas estudiar</p>
                    </div>
                    <div className="w-full md:w-1/2 flex items-center z-10">
                        <input onChange={(e)=>{setBusqueda(e.target.value)}} placeholder="🔍 Busca por materia, universidad o tema..." type="text" className="w-full p-5 text-slate-950 bg-white rounded-full" />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row">
                    {/* {FILTROS EXTRA} */}
                    <div className="w-full md:w-1/4 flex flex-col">
                        <div className="w-full md:w-auto bg-white mx-2 my-2 md:me-10 md:ms-10 md:mt-10 p-5 rounded-2xl">
                            <p className="font-bold text-xl text-indigo-950 mb-4">▽ Filtros</p>
                            <p className="text-slate-600 text-xs font-bold mb-2 uppercase">Universidades</p>
                            <div>
                                <input type="checkbox" name="UTN" value="UTN" id="UTN" onChange={handleCheckbox} />
                                <label className="ms-2" htmlFor="UTN">UTN</label>
                            </div>
                            <div>
                                <input type="checkbox" name="UNC" value="UNC" id="UNC" onChange={handleCheckbox} />
                                <label className="ms-2" htmlFor="UNC">UNC</label>
                            </div>
                            <div>
                                <input type="checkbox" name="Siglo 21" value="Siglo 21" id="Siglo 21" onChange={handleCheckbox} />
                                <label className="ms-2" htmlFor="Siglo 21">Siglo 21</label>
                            </div>
                            <div>
                                <input type="checkbox" name="UCC" value="UCC" id="UCC" onChange={handleCheckbox} />
                                <label className="ms-2" htmlFor="UCC">UCC</label>
                            </div>
                        </div>

                        <div className="w-full md:w-auto relative overflow-hidden bg-[#11001C] mx-2 my-2 md:me-10 md:ms-10 md:mt-10 p-5 rounded-2xl">
                            <div className="absolute -top-10 -right-10 w-20 h-20 bg-violet-600 blur-2xl"></div>
                            <p className="text-white font-bold text-xl">¿No encontras tu materia?</p>
                            <p className="text-violet-200 text-sm my-3">Mandanos tu material y te armamos el resumen</p>        
                            <a href="#" className="text-white font-bold bg-violet-600 rounded-full px-4 py-1">Pedir resumen →</a>
                        </div>
                    </div>

                    {/* RESUMENES */}
                    <div className="w-full md:w-3/4 md:mx-5 md:me-10">
                        <ContainerResumen 
                            resumenes={pagesResults}
                            resumenSeleccionado={resumenSeleccionado}
                            setResumenSeleccionado={setResumenSeleccionado}
                        ></ContainerResumen>
                        <Pagination 
                            current={current}
                            totalPages={totalPages}
                            onPageChange={onPageChange}
                        ></Pagination>
                    </div>
                </div>
            </main>
        </>
    )
}
export default Catalogo