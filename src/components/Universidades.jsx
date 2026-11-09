function Facultad(prop){
    return (
        <div className="flex flex-col justify-center items-center p-5 border rounded-2xl border-slate-400 hover:border-indigo-800 hover:bg-indigo-100 hover:-translate-y-2 transition-transform">
            <img className="w-auto h-25 mb-5" src={prop.url} alt={prop.text} />
            <p className="text-sm text-center">{prop.text}</p>
        </div>
    )
}

function ContainerFacultad(){
    const universidades = [
        {id: 1, text: "Universidad Nacional de Cordoba", url: "src/assets/unc.png"},
        {id: 2, text: "Universidad Tecnologica Nacional", url: "src/assets/utn.png"},
        {id: 3, text: "Universidad Siglo 21", url: "src/assets/siglo.png"},
        {id: 4, text: "Universidad Catolica Nacional", url: "src/assets/ucc.png"},
        {id: 5, text: "Otro", url: "src/assets/unc.png"},
    ]

    return (
        <div className='grid grid-cols-2 md:grid-cols-5 gap-5 my-8'>
            {universidades.map((universidad) => (
                <Facultad key={universidad.id} text={universidad.text} url={universidad.url}></Facultad>
            ))}
        </div>
    )
}

export default ContainerFacultad