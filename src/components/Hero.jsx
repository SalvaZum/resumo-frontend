import { Link } from 'react-router-dom';
import BtnOutline from "./BtnOutline.jsx";
import Icon from "./Icon.jsx";
import Detalle from "./Detalle.jsx";
import { IconCheck, IconDocumento, IconRayo } from './SVG.jsx';

function Hero(){
    return(
        <section className="relative overflow-hidden w-full h-fit md:h-dvh bg-[#0C0014] p-5 flex">
            {/* { LUCES } */}
            <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-blue-600/30 blur-[120px] pointer-events-none" />
            <div className="absolute -bottom-32 -right-10 w-96 h-96 rounded-full bg-indigo-500/40 blur-[140px] pointer-events-none" />

            {/* { CONTENIDO DEL HERO } */}
            <div className="w-full md:w-1/2 md:ms-10 mt-10">
                <Detalle text="✦ Apuntes que te hacen avanzar"></Detalle>
                <h2 className="font-bold text-5xl text-white mt-3">Resumenes que te acercan a tus <span className="text-indigo-600">objetivos</span></h2>
                <p className="text-slate-300 my-2">Encontra resumenes completos, claros y actualizados de distintas universidades y topicos. Estudia mejor, ahorra tiempo y enfocate en lo que importa</p>

                <div className="flex gap-4 my-10">
                    <Link to="/catalogo" className="shadow-[0px_0px_10px_0px_rgba(59,130,246,0.9)] bg-indigo-500 hover:bg-indigo-400 px-5 py-3 block w-fit rounded-3xl font-semibold text-white">Ver resumenes</Link>
                    <BtnOutline text="Pedir resumen" url="https://wa.me/5493517545976"></BtnOutline>
                </div>
                
                <div className="flex flex-col md:flex-row gap-7 mt-6">
                    <Icon text="Resumenes" subText="Actualizados" icon={<IconRayo tam={30} color="#fff"/>}></Icon>
                    <Icon text="Formato PDF" subText="listo para imprimir" icon={<IconDocumento tam={30} color="#fff"/>}></Icon>
                    <Icon text="Material confiable" subText="y de calidad" icon={<IconCheck tam={30} color="#fff"/>}></Icon>
                </div>
            </div>
            <div className="w-1/2 hidden md:block">
                <img className="w-full h-auto" src="/hero.png" alt="foto de un resumen" />
            </div>
        </section>
    )
}

export default Hero;