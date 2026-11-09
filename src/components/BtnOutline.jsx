function BtnOutline(prop){
    return(
        <a href={prop.url} target="_blank" className="border border-indigo-300 px-5 py-3 block w-fit rounded-3xl font-semibold text-indigo-300 hover:border-indigo-500 hover:text-indigo-500">{prop.text}</a>
    )
}

export default BtnOutline