import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

function Navbar(){
    const [visibility, setVisibility] = useState(false)
    
    const [width, setWidth] = useState(window.innerWidth)
    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <>
            <div className="w-full sticky top-0 z-50 flex items-center p-5 bg-[#11001C] text-slate-100 border-b border-b-violet-950">
                <img className='w-8 h-full' src="/logo.png" />
                <h1 className="font-bold me-auto text-xl">Resumo</h1>
                {width > 768 ? (
                    <ul className="w-1/2 flex justify-evenly text-sm">
                        <li className="hover:shadow-[0px_5px_8px_-5px_rgba(59,130,246,0.9)] border-b border-transparent hover:border-b-violet-800 transition-all"><Link to="/">Inicio</Link></li>
                        <li className="hover:shadow-[0px_5px_8px_-5px_rgba(59,130,246,0.9)] border-b border-transparent hover:border-b-violet-800 transition-all"><Link to="/catalogo">Resumenes</Link></li>
                        <li className="hover:shadow-[0px_5px_8px_-5px_rgba(59,130,246,0.9)] border-b border-transparent hover:border-b-violet-800 transition-all"><a href="https://wa.me/5493517545976">Hacemos tu resumen</a></li>
                        <li className="hover:shadow-[0px_5px_8px_-5px_rgba(59,130,246,0.9)] border-b border-transparent hover:border-b-violet-800 transition-all"><a href="https://wa.me/5493517545976">Contacto</a></li>
                    </ul>
                ):(<>
                    <button onClick={()=>{setVisibility(!visibility)}}>☰</button>
                    <div id='menu' className={visibility ? 'fixed flex flex-col inset-0 p-10 z-30 w-full h-dvh bg-indigo-950 translate-x-0' : 'hidden'}>
                        <button className='ms-auto' onClick={()=>{setVisibility(!visibility)}}>X</button>
                        <ul className="w-full h-1/2 flex flex-col items-center justify-center gap-5 text-2xl">
                            <li onClick={()=>{setVisibility(!visibility)}} className="hover:shadow-[0px_5px_8px_-5px_rgba(59,130,246,0.9)] border-b border-transparent hover:border-b-violet-800 transition-all"><Link to="/">Inicio</Link></li>
                            <li onClick={()=>{setVisibility(!visibility)}} className="hover:shadow-[0px_5px_8px_-5px_rgba(59,130,246,0.9)] border-b border-transparent hover:border-b-violet-800 transition-all"><Link to="/catalogo">Resumenes</Link></li>
                            <li onClick={()=>{setVisibility(!visibility)}} className="hover:shadow-[0px_5px_8px_-5px_rgba(59,130,246,0.9)] border-b border-transparent hover:border-b-violet-800 transition-all"><a href="https://wa.me/5493517545976">Hacemos tu resumen</a></li>
                            <li onClick={()=>{setVisibility(!visibility)}} className="hover:shadow-[0px_5px_8px_-5px_rgba(59,130,246,0.9)] border-b border-transparent hover:border-b-violet-800 transition-all"><a href="https://wa.me/5493517545976">Contacto</a></li>
                        </ul>
                    </div>
                </>)}

            </div>
        </>
    )
}

export default Navbar