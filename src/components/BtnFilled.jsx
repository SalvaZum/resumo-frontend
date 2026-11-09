function BtnFilled(prop){
    return(
        <a href={prop.url} target="_blank" className="shadow-[0px_0px_10px_0px_rgba(59,130,246,0.9)] bg-indigo-500 hover:bg-indigo-400 px-5 py-3 block w-fit rounded-3xl font-semibold text-white">{prop.text}</a>
    )
}

export default BtnFilled