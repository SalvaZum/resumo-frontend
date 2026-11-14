import Detalle from "./Detalle.jsx"
import { useState, useEffect } from "react"
import { IconDocumento, IconCheck, IconRayo } from "./SVG.jsx";

function Resumen(prop){
    return(
        <div 
            id="resumen" 
            className="flex flex-col py-3 px-2 border rounded-2xl border-slate-400 hover:border-indigo-800 bg-white hover:bg-indigo-100 hover:-translate-y-2 transition-transform"
            onClick={prop.onClick}
        >
            <div className='bg-slate-100 w-full flex justify-center items-center py-2 mb-3 rounded-2xl'>
                <img className="h-auto w-1/2" src={prop.url}/>
            </div>    
            <div className='mx-3'>
                <p className="text-xs font-bold text-violet-600 bg-violet-300 w-fit px-2 py-0.5 mb-2 rounded-full">{prop.uni}</p>
                <p className="font-bold mb-7">{prop.title}</p>
                <p className='font-bold text-lg mt-auto flex flex-col md:flex-row md:items-center'><span>${prop.price}</span><span className="text-white text-sm me-auto md:me-0 md:ms-auto font-thin bg-indigo-700 rounded-full px-3 py-0.5 mt-2">Ver →</span></p>
            </div>
        </div>
    )
}  

function Modal({resumenSeleccionado, setResumenSeleccionado}){
    async function handlePay() {
        const modalPagando = document.getElementById("pagando");
        modalPagando.classList.remove("hidden")
        modalPagando.classList.add("flex")

        try{
            const backendUrl = import.meta.env.VITE_BACKEND_URL
            const response = await fetch(`${backendUrl}/create_preference`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: resumenSeleccionado.title,
                    price: resumenSeleccionado.price,
                    id: resumenSeleccionado.id,
                    pdfUrl: resumenSeleccionado.urlPDF
                })
            })

            const data = await response.json()
            
            if (data.init_point){
                window.location.href= data.init_point
            }
            
            modalPagando.classList.add("hidden")
            modalPagando.classList.remove("flex")

        } catch(err){
            console.log("Error al pagar: ", err)
        }
    }

    const [width, setWidth] = useState(window.innerWidth)
    useEffect(()=>{
        const handleResize = ()=>{setWidth(window.innerWidth)};
        window.addEventListener("resize", handleResize)
        return ()=> window.removeEventListener('resize', handleResize);
    })

    return(
        <>
            {resumenSeleccionado && (
                <div className='fixed top-0 z-50 inset-0 px-4 h-full w-full bg-indigo-950/50 flex flex-col justify-center items-center backdrop-blur-sm'>
                    <div className='flex flex-col md:flex-row w-full h-full justify-center items-center md:h-full md:my-5'>
                        <div className='w-full h-fit md:h-full md:w-1/2 p-4 bg-linear-to-tr from-violet-200 to-white md:rounded-s-2xl'>
                            <span className='uppercase text-violet-500 text-xs md:text-sm font-semibold'>+ Contenido del resumen</span>
                            <p className='text-black text-xl md:text-3xl font-bold'>Lo que vas a <span className='text-indigo-600'>aprender</span></p>
                            <ul className='mt-8'>
                                {
                                    Object.entries(resumenSeleccionado.contenido).map(([unidad, temas], index)=>{
                                        return (
                                        <li key={index} className='text-black flex items-start my-4 has-[details[open]]:[&>span]:bg-violet-600 has-[details[open]]:[&>span]:text-white has-[details[open]]:[&>span]:border-violet-600'>
                                            <span className='flex justify-center items-center w-9 h-9 me-3 text-violet-500 font-bold text-center rounded-full border-2 border-violet-500'>{index + 1}</span>
                                            <details className='w-full shadow-lg bg-white border border-slate-400/80 ps-3 py-2 rounded-2xl group'>
                                                <summary className='w-full flex justify-center items-center list-none font-semibold'>
                                                    <div>
                                                        <span className='block text-xs text-slate-400 uppercase'>Unidad {index + 1}</span>
                                                        <p className="text-sm md:text-md">{unidad}</p>
                                                    </div>
                                                    <span className='group-open:text-white text-lg group-open:bg-violet-600 group-open:rotate-180 ms-auto me-4 text-violet-600 flex justify-center items-center w-8 h-8 bg-slate-300 rounded-full'>↓</span>
                                                </summary>
                                                <div class="w-full h-fit mt-4 pt-2 border-t border-slate-200 flex flex-col gap-2">
                                                    {temas.map((tema, i)=>{
                                                        return (
                                                            <div key={i} className='bg-violet-100 text-violet-600 text-sm md:text-md mx-2 rounded-xl p-3'>✓ {tema}</div>
                                                        )
                                                    })}
                                                </div>
                                            </details>
                                        </li>
                                    )})
                                }
                            </ul>
                        </div>
                        <div className='w-full h-full md:w-1/2 p-4 relative overflow-hidden flex flex-col items-center bg-indigo-950 md:rounded-e-2xl'>
                            <div className='absolute w-64 h-64 right-0 bg-violet-600/50 blur-2xl rounded-full'></div>
                            <div className='absolute w-64 h-64 -bottom-10 -left-10 bg-violet-600/50 blur-2xl rounded-full'></div>
                            <button className='text-white absolute right-8 bg-violet-400/30 border-violet-300 border rounded-full w-10 h-10' onClick={()=>{setResumenSeleccionado(null)}}>X</button>
                            {width > 768 ? (<img src={resumenSeleccionado.url} className='w-1/3 h-auto z-10 rounded-2xl' />) : ''}

                            <div className='w-full flex flex-col'>
                                <Detalle text={resumenSeleccionado.uni}></Detalle>
                                <p className='text-xl md:text-3xl font-bold text-white'>{resumenSeleccionado.title}</p>
                            </div>
                            
                            <div className='grid grid-cols-3 z-5 gap-4 mt-5 text-xs md:text-sm'>
                                <div className='bg-slate-600/30 border border-slate-500/70 px-3 py-2 rounded-2xl'>
                                    <p className='text-violet-200'>
                                        <span className='block text-indigo-100 text-2xl mb-1'>
                                            <IconDocumento tam={20} ></IconDocumento>
                                        </span> Formato PDF para imprimir
                                    </p>
                                </div>
                                <div className='bg-slate-600/30 border border-slate-500/70 px-3 py-2 rounded-2xl'>
                                    <p className='text-violet-200'>
                                        <span className='block text-indigo-100 text-2xl mb-1'>
                                            <IconRayo tam={20} ></IconRayo>
                                        </span> 
                                        Contenido actualizado
                                    </p>
                                </div>
                                <div className='bg-slate-600/30 border border-slate-500/70 px-3 py-2 rounded-2xl'>
                                    <p className='text-violet-200'>
                                        <span className='block text-indigo-100 text-2xl mb-1'>
                                            <IconCheck tam={20} ></IconCheck>
                                        </span> 
                                        Material confiable
                                    </p>
                                </div>
                            </div>

                            <div className='bg-slate-600/30 w-full z-10 flex flex-col border border-slate-500/70 px-5 py-5 mt-8 rounded-2xl'>
                                <span className='text-violet-300 text-sm uppercase -mb-2'>Precio</span>
                                <span className='text-3xl text-white font-bold flex items-end'>${resumenSeleccionado.price} <span className='ms-auto font-thin text-xs text-violet-300'>Pago unico</span></span>
                                <button onClick={handlePay} className='mt-3 text-white font-bold py-5 shadow-[0px_0px_15px_0px_rgba(139,92,246,1)] rounded-full bg-linear-to-r from-violet-600 to-violet-500'>Comprar Resumen</button>
                            </div>
                        </div>
                    </div>
                    <div id="pagando" className="absolute hidden justify-center items-center w-full h-full z-10 bg-black/50">
                        <h2 className="text-white font-bold text-3xl">Espera mientras preparamos tu pedido...</h2>
                    </div>
                </div>
                )}
        </>
    )
}

function ContainerResumen({resumenes, resumenSeleccionado, setResumenSeleccionado}){
    

    return (
        <>
            {resumenes.length > 0 ? 
                (<div className='grid grid-cols-2 md:grid-cols-4 gap-5 my-8'>
                    {resumenes.map((item) => (
                        <Resumen key={item.id} url={item.url} title={item.title} uni={item.uni} price={item.price} onClick={() => setResumenSeleccionado(item)} />
                    ))}
                </div>) : 
                (<p>No se han encontrado coincidencias con la busqueda</p>)
            }
            
            {/* {MODAL} */}
            <Modal resumenSeleccionado={resumenSeleccionado} setResumenSeleccionado={setResumenSeleccionado}></Modal>
        </>
    )
}

export default ContainerResumen